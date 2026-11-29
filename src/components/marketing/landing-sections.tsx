import type { ComponentType } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { CheckIcon, VerifiedIcon } from "@/components/marketing/icons";

type Cta = { label: string; href: string };
type IconType = ComponentType<{ className?: string }>;

/** Hero לעמוד נחיתה: טקסט + CTA + ויזואל בצד (children). */
export function LandingHero({
  badge,
  headingLead,
  headingHighlight,
  body,
  cta,
  note,
  children,
}: {
  badge?: string;
  headingLead: string;
  headingHighlight: string;
  body: string;
  cta: Cta;
  /** שורת הרגעה מתחת לכפתור */
  note?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="from-surface-low via-background to-surface-lowest absolute inset-0 -z-10 bg-gradient-to-bl" />
      <div className="bg-primary/10 absolute -end-40 -top-40 -z-10 size-96 rounded-full blur-3xl" />
      <Container className="grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div className="flex flex-col items-start gap-6">
          {badge && (
            <span className="bg-surface-container text-primary border-primary-fixed shadow-ambient-sm inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold">
              <VerifiedIcon className="size-4" />
              {badge}
            </span>
          )}
          <h1 className="text-4xl leading-tight font-bold text-balance sm:text-5xl">
            {headingLead}{" "}
            <span className="from-primary to-primary-container bg-gradient-to-l bg-clip-text text-transparent">
              {headingHighlight}
            </span>
          </h1>
          <p className="text-on-surface-variant max-w-xl text-lg leading-relaxed">{body}</p>
          <div className="flex flex-col gap-3">
            <Button href={cta.href} size="lg">
              {cta.label}
            </Button>
            {note && <p className="text-on-surface-variant text-sm">{note}</p>}
          </div>
        </div>
        {children && <div className="flex justify-center">{children}</div>}
      </Container>
    </section>
  );
}

/** רשת יתרונות — כרטיסים עם אייקון, כותרת וגוף. */
export function LandingBenefits({
  heading,
  subheading,
  items,
}: {
  heading: string;
  subheading?: string;
  items: { icon: IconType; title: string; body: string }[];
}) {
  return (
    <section className="bg-surface">
      <Container className="py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-balance">{heading}</h2>
          {subheading && (
            <p className="text-on-surface-variant mt-3 text-lg leading-relaxed">{subheading}</p>
          )}
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {items.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="border-outline-variant/40 bg-surface-lowest shadow-ambient-sm rounded-xl border p-6"
            >
              <span className="bg-primary-fixed/50 text-primary mb-4 flex size-11 items-center justify-center rounded-lg">
                <Icon className="size-6" />
              </span>
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="text-on-surface-variant mt-2 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** שלבים ממוספרים. */
export function LandingSteps({
  heading,
  steps,
}: {
  heading: string;
  steps: { title: string; body: string }[];
}) {
  return (
    <section className="bg-surface-low">
      <Container className="py-20">
        <h2 className="mb-12 text-center text-3xl font-bold text-balance">{heading}</h2>
        <ol className="mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="flex flex-col items-center text-center">
              <span className="bg-primary text-on-primary font-display mb-4 flex size-12 items-center justify-center rounded-full text-xl font-bold">
                {i + 1}
              </span>
              <h3 className="text-lg font-bold">{s.title}</h3>
              <p className="text-on-surface-variant mt-2 leading-relaxed">{s.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/** רשימת "מה מקבלים" עם וי. */
export function LandingChecklist({ heading, items }: { heading: string; items: string[] }) {
  return (
    <section className="bg-surface">
      <Container className="py-20">
        <div className="border-outline-variant/40 bg-surface-lowest shadow-ambient-sm mx-auto max-w-3xl rounded-xl border p-8">
          <h2 className="mb-6 text-2xl font-bold">{heading}</h2>
          <ul className="space-y-3">
            {items.map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="bg-success-container text-success mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full">
                  <CheckIcon className="size-4" />
                </span>
                <span className="leading-relaxed">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
