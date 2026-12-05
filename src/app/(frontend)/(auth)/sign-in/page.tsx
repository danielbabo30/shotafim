import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { auth, signIn } from "@/auth";
import { hasEmail, hasGoogle } from "@/env";
import { AuthSplitScreen } from "@/components/auth/auth-split-screen";
import { ArrowGlyph, GoogleGlyph } from "@/components/auth/auth-glyphs";
import { safeRelativePath } from "@/lib/safe-redirect";
import { isRateLimited } from "@/lib/rate-limit";

export const metadata: Metadata = { title: "כניסה" };

type SearchParams = Promise<{ callbackUrl?: string; check?: string; error?: string }>;

export default async function SignInPage({ searchParams }: { searchParams: SearchParams }) {
  const { callbackUrl, check, error } = await searchParams;

  // רק נתיב יחסי באתר — מונע open redirect (SEC-A-02)
  const redirectTo = safeRelativePath(callbackUrl, "/dashboard");

  const session = await auth();
  if (session?.user) redirect(redirectTo);

  const noProviders = !hasGoogle && !hasEmail;

  return (
    <AuthSplitScreen>
      <h1 className="text-on-surface mb-2 text-3xl font-bold">ברוכים השבים</h1>
      <p className="text-on-surface-variant mb-8 text-base">כניסה לאזור האישי שלך ב-BridgeAd.</p>

      {check === "email" && (
        <p className="bg-success-container text-success mb-6 rounded-lg p-3 text-center text-sm font-medium">
          שלחנו לך קישור כניסה למייל. בדוק את תיבת הדואר.
        </p>
      )}
      {error && (
        <p className="bg-error-container text-on-error-container mb-6 rounded-lg p-3 text-center text-sm font-medium">
          הכניסה נכשלה. נסה שוב.
        </p>
      )}

      {noProviders && (
        <p className="border-warning/40 bg-warning-container text-warning mb-6 rounded-lg border p-3 text-sm">
          עדיין לא הוגדר אף ספק כניסה. הוסף <code>AUTH_GOOGLE_ID</code>/
          <code>AUTH_GOOGLE_SECRET</code> או <code>AUTH_RESEND_KEY</code> בקובץ <code>.env</code>.
        </p>
      )}

      {hasGoogle && (
        <form
          action={async () => {
            "use server";
            await signIn("google", { redirectTo });
          }}
        >
          <button
            type="submit"
            className="border-outline-variant hover:bg-surface-container bg-surface-lowest mb-6 flex h-11 w-full items-center justify-center gap-3 rounded border text-sm font-semibold transition-colors"
          >
            <GoogleGlyph />
            כניסה באמצעות Google
          </button>
        </form>
      )}

      {hasGoogle && hasEmail && (
        <div className="mb-6 flex items-center gap-4">
          <span className="border-outline-variant h-px flex-1 border-t" />
          <span className="text-on-surface-variant text-xs">או באמצעות דוא״ל</span>
          <span className="border-outline-variant h-px flex-1 border-t" />
        </div>
      )}

      {hasEmail && (
        <form
          action={async (formData: FormData) => {
            "use server";
            const email = String(formData.get("email") ?? "")
              .trim()
              .toLowerCase();
            // SEC-A-03: הגבלת קישורי כניסה — לפי IP ולפי כתובת היעד
            if (
              (await isRateLimited("signin:ip", 10, 3600)) ||
              (await isRateLimited("signin:email", 5, 3600, email))
            ) {
              redirect("/sign-in?error=rate");
            }
            try {
              await signIn("resend", {
                email,
                redirectTo,
              });
            } catch (err) {
              if (err instanceof AuthError) {
                redirect("/sign-in?error=email");
              }
              throw err;
            }
          }}
          className="space-y-5"
        >
          <div>
            <label htmlFor="email" className="text-on-surface mb-1 block text-sm font-semibold">
              כתובת דוא״ל
            </label>
            <input
              id="email"
              type="email"
              name="email"
              required
              dir="ltr"
              placeholder="name@company.com"
              className="bg-surface-low text-on-surface placeholder:text-on-surface-variant/60 focus:bg-surface-lowest focus:ring-primary h-11 w-full rounded border-0 px-4 transition-colors focus:ring-2 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="bg-primary text-on-primary shadow-ambient-lg hover:bg-primary-hover flex h-12 w-full items-center justify-center gap-2 rounded-lg text-base font-semibold transition-colors"
          >
            שלח לי קישור כניסה
            <ArrowGlyph />
          </button>
        </form>
      )}

      <p className="text-on-surface-variant mt-8 text-center text-sm">
        אין לך חשבון?{" "}
        <Link href="/register" className="text-primary font-bold hover:underline">
          הרשמה למערכת
        </Link>
      </p>
    </AuthSplitScreen>
  );
}
