import "server-only";
import type { SocialPlatform } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { AppUser } from "@/lib/app-user";
import { signOAuthPayload, verifyOAuthPayload } from "@/lib/oauth-crypto";

/**
 * יעד חיבור ה-OAuth: יוצר (CreatorChannel) או מפרסם/עסק (BusinessChannel).
 * משותף ל-4 ה-routes של /api/connect/{youtube,facebook}[/callback].
 *
 * היעד נקבע ב-start לפי `?as=` / התפקיד הפעיל, ונחתם בתוך עוגיית ה-state (HMAC, קשור ל-userId) —
 * ה-callback קורא את היעד מהעוגייה החתומה בלבד, לעולם לא מפרמטר שהלקוח שולט בו.
 */
export type ConnectMode = "creator" | "brand";

export type ConnectOwner = { mode: ConnectMode; ownerId: string };

/** בוחר יעד: `?as=` מפורש (חייב להיות תפקיד שיש למשתמש), אחרת לפי activeRole, אחרת התפקיד היחיד. */
export function pickConnectMode(user: AppUser, asParam: string | null): ConnectMode | null {
  const has = (m: ConnectMode) => user.roleKeys.includes(m);
  if (asParam === "brand" || asParam === "creator") return has(asParam) ? asParam : null;
  if (asParam) return null;
  if (user.activeRole === "brand" && has("brand")) return "brand";
  if (user.activeRole === "creator" && has("creator")) return "creator";
  if (has("creator")) return "creator";
  if (has("brand")) return "brand";
  return null;
}

/** מזהה הבעלים (creatorId / businessId) של המשתמש המחובר עבור היעד, או null אם אין פרופיל. */
export async function resolveConnectOwner(
  user: AppUser,
  mode: ConnectMode,
): Promise<ConnectOwner | null> {
  if (!user.roleKeys.includes(mode)) return null;
  if (mode === "brand") {
    const b = await prisma.businessProfile.findFirst({
      where: { userId: user.id, deletedAt: null },
      select: { id: true },
    });
    return b ? { mode, ownerId: b.id } : null;
  }
  const c = await prisma.creatorProfile.findUnique({
    where: { userId: user.id },
    select: { id: true },
  });
  return c ? { mode, ownerId: c.id } : null;
}

/** האם נרשמה הסכמה להעברת נתונים לאחת מהפלטפורמות — בטבלה התואמת ליעד. */
export async function hasConnectConsent(
  owner: ConnectOwner,
  platforms: SocialPlatform[],
): Promise<boolean> {
  const row =
    owner.mode === "brand"
      ? await prisma.businessSocialConsent.findFirst({
          where: { businessId: owner.ownerId, platform: { in: platforms } },
          select: { id: true },
        })
      : await prisma.creatorSocialConsent.findFirst({
          where: { creatorId: owner.ownerId, platform: { in: platforms } },
          select: { id: true },
        });
  return row != null;
}

/** טוקן ה-refresh המוצפן הקיים של הערוץ (לשימור כשהספק לא מחזיר חדש). */
export async function findExistingRefreshToken(
  owner: ConnectOwner,
  platform: SocialPlatform,
): Promise<string | null> {
  const row =
    owner.mode === "brand"
      ? await prisma.businessChannel.findUnique({
          where: { businessId_platform: { businessId: owner.ownerId, platform } },
          select: { oauthRefreshTokenEnc: true },
        })
      : await prisma.creatorChannel.findUnique({
          where: { creatorId_platform: { creatorId: owner.ownerId, platform } },
          select: { oauthRefreshTokenEnc: true },
        });
  return row?.oauthRefreshTokenEnc ?? null;
}

export type ConnectedChannelData = {
  handle: string;
  channelUrl: string;
  followersCount: number;
  externalAccountId: string;
  oauthRefreshTokenEnc: string;
  oauthScope: string | null;
};

/**
 * upsert של הערוץ המחובר בטבלה התואמת ליעד. ב-BusinessChannel: isPublic=false ביצירה,
 * ובעדכון (חיבור מחדש) נשאר כפי שהוא.
 */
export async function upsertConnectedChannel(
  owner: ConnectOwner,
  platform: SocialPlatform,
  data: ConnectedChannelData,
): Promise<void> {
  const now = new Date();
  const fields = {
    ...data,
    oauthTokenUpdatedAt: now,
    isChannelVerified: true,
    lastSyncedAt: now,
  };
  if (owner.mode === "brand") {
    await prisma.businessChannel.upsert({
      where: { businessId_platform: { businessId: owner.ownerId, platform } },
      create: { businessId: owner.ownerId, platform, ...fields },
      update: fields,
    });
  } else {
    await prisma.creatorChannel.upsert({
      where: { creatorId_platform: { creatorId: owner.ownerId, platform } },
      create: { creatorId: owner.ownerId, platform, ...fields },
      update: fields,
    });
  }
}

/* ───────── עוגיית state חתומה: "<state>.<mode>.<hmac(state.mode.userId)>" ───────── */

export function encodeStateCookie(state: string, mode: ConnectMode, userId: string): string {
  return `${state}.${mode}.${signOAuthPayload(`${state}.${mode}.${userId}`)}`;
}

/** מפענח ומאמת; מחזיר null אם הפורמט/חתימה/משתמש לא תואמים. */
export function decodeStateCookie(
  value: string | undefined,
  userId: string,
): { state: string; mode: ConnectMode } | null {
  if (!value) return null;
  const [state, mode, sig] = value.split(".");
  if (!state || !sig || (mode !== "creator" && mode !== "brand")) return null;
  try {
    return verifyOAuthPayload(`${state}.${mode}.${userId}`, sig) ? { state, mode } : null;
  } catch {
    return null;
  }
}
