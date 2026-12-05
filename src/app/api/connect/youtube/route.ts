import { randomBytes } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { requireActiveUser } from "@/lib/app-user";
import {
  encodeStateCookie,
  hasConnectConsent,
  pickConnectMode,
  resolveConnectOwner,
} from "@/lib/connect-target";
import { env } from "@/env";
import { site } from "@/lib/site";

/**
 * GET /api/connect/youtube — התחלת חיבור OAuth אמיתי ליוטיוב (WP-5).
 * שומר `state` אקראי בעוגייה httpOnly קצרת-טווח (הגנת CSRF), ומפנה ל-Google OAuth consent screen.
 * ה-redirect_uri קבוע מול Google Console — אסור לשנות את הנתיב.
 */
export const YOUTUBE_OAUTH_STATE_COOKIE = "youtube_oauth_state";
const REDIRECT_URI_PATH = "/api/connect/youtube/callback";

export async function GET(request: NextRequest) {
  const user = await requireActiveUser();
  // יעד החיבור: ?as=brand|creator (ברירת מחדל: לפי התפקיד הפעיל) — נחתם בעוגיית ה-state.
  const mode = pickConnectMode(user, request.nextUrl.searchParams.get("as"));
  if (!mode) {
    return NextResponse.redirect(new URL("/dashboard", site.url));
  }

  if (!env.YOUTUBE_OAUTH_CLIENT_ID) {
    return NextResponse.redirect(new URL("/dashboard/settings?youtube=error", site.url));
  }

  // חובה: הסכמה להעברת נתונים נרשמה לפני החיבור — בטבלה התואמת ליעד.
  const owner = await resolveConnectOwner(user, mode);
  if (!owner) {
    return NextResponse.redirect(new URL("/dashboard", site.url));
  }
  if (!(await hasConnectConsent(owner, ["YOUTUBE"]))) {
    return NextResponse.redirect(new URL("/dashboard/settings?youtube=consent-required", site.url));
  }

  const state = randomBytes(32).toString("hex");
  const cookieStore = await cookies();
  cookieStore.set(YOUTUBE_OAUTH_STATE_COOKIE, encodeStateCookie(state, mode, user.id), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 10, // 10 דקות
    path: "/",
  });

  const redirectUri = new URL(REDIRECT_URI_PATH, site.url).toString();

  const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  authUrl.searchParams.set("client_id", env.YOUTUBE_OAUTH_CLIENT_ID);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("scope", "https://www.googleapis.com/auth/youtube.readonly");
  authUrl.searchParams.set("access_type", "offline");
  authUrl.searchParams.set("prompt", "consent");
  authUrl.searchParams.set("state", state);

  return NextResponse.redirect(authUrl);
}
