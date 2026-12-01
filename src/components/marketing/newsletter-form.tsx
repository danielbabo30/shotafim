"use client";

import Link from "next/link";
import { useActionState } from "react";
import { subscribeToNewsletter } from "@/lib/actions/newsletter-actions";
import { NEWSLETTER_FORM_INITIAL } from "@/lib/actions/newsletter-form-state";
import type { SiteSetting } from "@/payload-types";

type Newsletter = NonNullable<SiteSetting["newsletter"]>;

/** מיני-טופס הצטרפות לעדכונים בפוטר — שומר ל-DB דרך server action. */
export function NewsletterForm({ newsletter }: { newsletter: Newsletter }) {
  const [state, formAction, pending] = useActionState(
    subscribeToNewsletter,
    NEWSLETTER_FORM_INITIAL,
  );

  if (newsletter.enabled === false) return null;

  return (
    <div>
      <h4 className="font-display text-on-surface mb-4 text-xs font-bold tracking-wider uppercase">
        {newsletter.heading}
      </h4>
      <p className="text-on-surface-variant mb-4 text-sm leading-relaxed">{newsletter.text}</p>

      {state?.status === "success" ? (
        <p className="text-success text-sm font-semibold" role="status">
          {state.message}
        </p>
      ) : (
        <form action={formAction} className="flex flex-col gap-3">
          <div className="flex gap-2">
            <input
              type="email"
              name="email"
              required
              dir="ltr"
              placeholder={newsletter.placeholder ?? ""}
              aria-label="כתובת אימייל להרשמה לניוזלטר"
              className="border-outline-variant bg-surface-lowest focus:border-primary focus:ring-primary/20 w-full rounded-lg border px-4 py-2 text-start text-sm transition-all focus:ring-2 focus:outline-none"
            />
            {/* שדה דבש — מוסתר ממשתמשים */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="hidden"
            />
            <button
              type="submit"
              disabled={pending}
              className="bg-primary text-on-primary hover:bg-primary-hover shrink-0 rounded-lg px-4 py-2 text-sm font-semibold transition-all disabled:opacity-60"
            >
              {pending ? "שולח…" : "הרשמה"}
            </button>
          </div>
          <label className="text-on-surface-variant flex items-start gap-2 text-xs leading-relaxed">
            <input
              type="checkbox"
              name="consent"
              required
              className="text-primary border-outline mt-0.5 size-3.5 shrink-0 rounded"
            />
            <span>
              אני מאשר קבלת דיוור. אפשר להסיר בכל עת.{" "}
              <Link href="/legal/privacy" className="text-primary hover:underline">
                מדיניות פרטיות
              </Link>
            </span>
          </label>
          {state?.status === "error" && (
            <p className="text-error text-xs font-medium" role="alert">
              {state.message}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
