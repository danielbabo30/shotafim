import type { ReactNode } from "react";
import { SkipLink } from "@/components/ui/skip-link";
import { CookieConsent } from "@/components/consent/cookie-consent";

// ISR — כמו שאר האתר השיווקי.
export const revalidate = 60;

/**
 * מעטפת עמודי נחיתה: בלי הדר ובלי פוטר — העמוד עצמו הוא כל החוויה, וה-CTA בו
 * הוא היציאה היחידה. נשאר רק באנר העוגיות (חובה משפטית).
 */
export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SkipLink />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <CookieConsent />
    </>
  );
}
