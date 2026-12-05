"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { isRateLimited } from "@/lib/rate-limit";
import type { NewsletterFormState } from "@/lib/actions/newsletter-form-state";

const emailSchema = z.string().trim().toLowerCase().email().max(254);

/**
 * הרשמה לניוזלטר מתחתית האתר — נשמר ב-DB (NewsletterSubscriber).
 * אידמפוטנטי ולא מדליף אם כתובת כבר רשומה: תמיד אותה הודעת הצלחה.
 */
export async function subscribeToNewsletter(
  _prev: NewsletterFormState,
  formData: FormData,
): Promise<NewsletterFormState> {
  // שדה "דבש" נגד בוטים — אנשים אמיתיים לא ממלאים אותו
  if (String(formData.get("website") ?? "") !== "") {
    return { status: "success", message: "תודה! נרשמת לרשימת התפוצה." };
  }

  const parsed = emailSchema.safeParse(formData.get("email"));
  if (!parsed.success) {
    return { status: "error", message: "כתובת האימייל אינה תקינה." };
  }
  if (formData.get("consent") !== "on") {
    return { status: "error", message: "יש לאשר קבלת דיוור כדי להירשם." };
  }

  if (
    (await isRateLimited("newsletter:ip", 10, 3600)) ||
    (await isRateLimited("newsletter:email", 3, 3600, parsed.data))
  ) {
    return { status: "error", message: "יותר מדי ניסיונות. נסה שוב מאוחר יותר." };
  }

  try {
    await prisma.newsletterSubscriber.upsert({
      where: { email: parsed.data },
      create: { email: parsed.data },
      // נרשם שוב אחרי הסרה — מחדשים את ההסכמה
      update: { unsubscribedAt: null, consentedAt: new Date() },
    });
  } catch {
    return { status: "error", message: "לא הצלחנו לשמור את ההרשמה. נסה שוב." };
  }

  return { status: "success", message: "תודה! נרשמת לרשימת התפוצה." };
}
