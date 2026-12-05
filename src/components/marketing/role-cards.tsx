import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";
import {
  ArrowIcon,
  BillboardIcon,
  CheckIcon,
  InventoryIcon,
  MegaphoneIcon,
  PriceTagIcon,
  StorefrontIcon,
} from "@/components/marketing/icons";
import type { Homepage } from "@/payload-types";

type Props = {
  heading: string;
  subheading?: string | null;
  brand: Homepage["brandCard"];
  influencer: Homepage["influencerCard"];
  space: Homepage["spaceCard"];
};

/** מקטע "תוכנן לכל שותף" — bento grid עם שלושה כרטיסי תפקיד. */
export function RoleCards({ heading, subheading, brand, influencer, space }: Props) {
  return (
    <section>
      <Container className="py-20">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">{heading}</h2>
          {subheading && (
            <p className="text-on-surface-variant mt-3 text-base leading-relaxed">{subheading}</p>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-12">
          {/* מותגים — רחב */}
          <article className={cn(CARD, "md:col-span-8")}>
            <div className="bg-primary/5 absolute -end-24 -bottom-24 size-64 rounded-full blur-2xl" />
            <div className="relative flex flex-1 flex-col items-start text-start">
              <IconBadge>
                <StorefrontIcon className="size-6" />
              </IconBadge>
              <h3 className="mt-6 text-2xl font-bold">{brand.title}</h3>
              <p className="text-on-surface-variant mt-3 max-w-lg text-base leading-relaxed">
                {brand.body}
              </p>
              <FeatureList items={brand.features} columns />
              <CardCta cta={brand.cta} />
            </div>
          </article>

          {/* משפיענים — צר */}
          <article className={cn(CARD, "md:col-span-4")}>
            <div className="relative flex flex-1 flex-col items-start text-start">
              <IconBadge>
                <MegaphoneIcon className="size-6" />
              </IconBadge>
              <h3 className="mt-6 text-2xl font-bold">{influencer.title}</h3>
              <p className="text-on-surface-variant mt-3 text-base leading-relaxed">
                {influencer.body}
              </p>
              <FeatureList items={influencer.features} />
              <CardCta cta={influencer.cta} />
            </div>
          </article>

          {/* בעלי שטחים — רצועה מלאה */}
          <article className={cn(CARD, "md:col-span-12")}>
            <div className="relative flex flex-1 flex-col items-start gap-6 text-start md:flex-row md:items-center">
              <IconBadge>
                <BillboardIcon className="size-6" />
              </IconBadge>
              <div className="flex-1">
                <h3 className="text-2xl font-bold">{space.title}</h3>
                <p className="text-on-surface-variant mt-3 max-w-2xl text-base leading-relaxed">
                  {space.body}
                </p>
              </div>
              {space.tags?.length ? (
                <ul className="flex shrink-0 flex-wrap justify-start gap-3">
                  {space.tags.map((t, i) => (
                    <li
                      key={t.id ?? i}
                      className="border-outline-variant/40 bg-surface-low text-on-surface-variant flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium"
                    >
                      {i === 0 ? (
                        <InventoryIcon className="size-4" />
                      ) : (
                        <PriceTagIcon className="size-4" />
                      )}
                      {t.text}
                    </li>
                  ))}
                </ul>
              ) : null}
              {space.cta?.href && (
                <div className="shrink-0">
                  <CardLink href={space.cta.href}>{space.cta.label}</CardLink>
                </div>
              )}
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}

/** מעטפת כרטיס אחידה לשלושת התפקידים. */
const CARD =
  "border-outline-variant/40 bg-surface-lowest shadow-ambient-sm hover:shadow-ambient relative flex flex-col overflow-hidden rounded-xl border p-8 transition-shadow";

function IconBadge({ children }: { children: ReactNode }) {
  return (
    <span className="bg-primary-fixed text-primary flex size-14 shrink-0 items-center justify-center rounded-xl">
      {children}
    </span>
  );
}

function FeatureList({
  items,
  columns,
}: {
  items?: { id?: string | null; text: string }[] | null;
  columns?: boolean;
}) {
  if (!items?.length) return null;
  return (
    <ul className={cn("mt-6 grid gap-3", columns && "sm:grid-cols-2")}>
      {items.map((f, i) => (
        <li key={f.id ?? i} className="flex items-center gap-3 text-sm font-medium">
          <span className="bg-success-container text-success flex size-6 shrink-0 items-center justify-center rounded-full">
            <CheckIcon className="size-3.5" />
          </span>
          {f.text}
        </li>
      ))}
    </ul>
  );
}

function CardCta({ cta }: { cta?: { label: string; href: string } | null }) {
  if (!cta?.href) return null;
  return (
    <div className="mt-auto pt-6">
      <CardLink href={cta.href}>{cta.label}</CardLink>
    </div>
  );
}

function CardLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="border-outline-variant/60 bg-surface-lowest text-primary hover:bg-surface-container shadow-ambient-sm inline-flex items-center gap-2 rounded-md border px-5 py-3 text-sm font-semibold transition-colors"
    >
      {children}
      <ArrowIcon className="size-4" />
    </Link>
  );
}
