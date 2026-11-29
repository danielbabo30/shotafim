import type { ReactNode } from "react";
import Link from "next/link";
import { SkipLink } from "@/components/ui/skip-link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/marketing/logo";
import { CookieConsent } from "@/components/consent/cookie-consent";
import { CookieSettingsLink } from "@/components/consent/cookie-settings-link";
import { getShellData } from "@/lib/cms";

// ISR — כמו שאר האתר השיווקי.
export const revalidate = 60;

/**
 * מעטפת עמודי נחיתה: לוגו + כפתור אחד בלבד (בלי ניווט מלא), כדי שהמבקרת
 * מקמפיין לא תברח לדפים אחרים. פוטר מינימלי עם קישורים משפטיים.
 */
export default async function LandingLayout({ children }: { children: ReactNode }) {
  const { siteName, logo } = await getShellData();
  return (
    <>
      <SkipLink />
      <header className="border-outline-variant bg-surface/80 sticky top-0 z-50 border-b backdrop-blur-md">
        <Container className="flex h-16 items-center justify-between gap-4">
          <Logo siteName={siteName} logo={logo} size="lg" />
          <Button href="/sign-in" size="md">
            פתיחת פרופיל
          </Button>
        </Container>
      </header>
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <footer className="border-outline-variant bg-surface-low border-t">
        <Container className="text-on-surface-variant flex flex-wrap items-center justify-between gap-3 py-6 text-sm">
          <span>
            © {new Date().getFullYear()} {siteName}
          </span>
          <nav className="flex flex-wrap items-center gap-4">
            <Link href="/legal/terms" className="hover:text-primary transition-colors">
              תנאי שימוש
            </Link>
            <Link href="/legal/privacy" className="hover:text-primary transition-colors">
              פרטיות
            </Link>
            <CookieSettingsLink />
          </nav>
        </Container>
      </footer>
      <CookieConsent />
    </>
  );
}
