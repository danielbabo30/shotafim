import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/marketing/logo";
import { ShieldCheckIcon } from "@/components/marketing/icons";
import { NewsletterForm } from "@/components/marketing/newsletter-form";
import { CookieSettingsLink } from "@/components/consent/cookie-settings-link";
import { getShellData } from "@/lib/cms";

export async function SiteFooter() {
  const { siteName, logo, footer } = await getShellData();

  return (
    <footer className="border-outline-variant bg-surface-low mt-auto border-t">
      <Container className="py-16">
        <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* מיתוג */}
          <div>
            <Logo siteName={siteName} logo={logo} size="xl" className="mb-5" />
            <p className="text-on-surface-variant text-sm leading-relaxed">{footer.tagline}</p>
            <div className="border-outline-variant/60 bg-surface-lowest mt-5 flex items-start gap-3 rounded-lg border p-3">
              <span className="bg-success-container text-success flex size-8 shrink-0 items-center justify-center rounded-full">
                <ShieldCheckIcon className="size-4" />
              </span>
              <p className="text-on-surface-variant text-xs leading-relaxed">
                התקציבים מוגנים בחשבון נאמנות ומשוחררים רק לאחר אישור התוצר.
              </p>
            </div>
          </div>

          {/* עמודות קישורים */}
          {footer.columns.map((col, i) => (
            <div key={i}>
              <h4 className="font-display text-on-surface mb-5 text-xs font-bold tracking-wider uppercase">
                {col.heading}
              </h4>
              <ul className="space-y-3">
                {col.links?.map((link, j) => (
                  <li key={j}>
                    <Link
                      href={link.href}
                      className="text-on-surface-variant hover:text-primary -my-1.5 inline-flex min-h-11 items-center text-sm transition-colors md:min-h-0 md:py-0"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* ניוזלטר */}
          <NewsletterForm newsletter={footer.newsletter} />
        </div>

        {/* שורה תחתונה */}
        <div className="border-outline-variant flex flex-col items-center justify-between gap-4 border-t pt-8 md:flex-row">
          <p className="text-on-surface-variant text-xs">
            © {new Date().getFullYear()} {footer.copyrightHolder}. כל הזכויות שמורות.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {footer.legalLinks.map((link, i) => (
              <Link
                key={i}
                href={link.href}
                className="text-on-surface-variant hover:text-primary inline-flex min-h-11 items-center text-xs transition-colors md:min-h-0"
              >
                {link.label}
              </Link>
            ))}
            <CookieSettingsLink className="text-on-surface-variant hover:text-primary inline-flex min-h-11 items-center text-xs transition-colors md:min-h-0" />
          </div>
        </div>
      </Container>
    </footer>
  );
}
