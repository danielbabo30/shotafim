import { Field, SectionCard, fieldClass } from "@/components/app/settings/form-ui";
import { SocialConnectGrid } from "@/components/app/social-connect-grid";
import type { SocialConnectionVM } from "@/lib/social-connections";
import type { BrandSettings } from "@/lib/settings";

/**
 * נוכחות דיגיטלית של העסק (מפרסם): קישורים ידניים + חיבור OAuth אמיתי לאימות.
 * שדות הקישורים שייכים לטופס פרופיל המפרסם (`form="brand-form"`) ונשמרים איתו —
 * הם מחוץ לאלמנט ה-<form> כי הכרטיס מכיל טפסים משלו (חיבור/הסכמה).
 * ערוץ מחובר מוסתר כברירת מחדל; רק מתג ההצגה חושף לאחרים שם ערוץ ומספר עוקבים.
 */
export function BrandChannels({
  connections,
  socialLinks,
}: {
  connections: SocialConnectionVM[];
  socialLinks: BrandSettings["socialLinks"];
}) {
  const links: { name: "instagram" | "tiktok" | "facebook"; label: string; ph: string }[] = [
    { name: "instagram", label: "אינסטגרם", ph: "brand_ig" },
    { name: "tiktok", label: "טיקטוק", ph: "brand_tt" },
    { name: "facebook", label: "פייסבוק", ph: "brand.page" },
  ];
  return (
    <SectionCard
      title="נוכחות דיגיטלית ורשתות חברתיות"
      description="קישורי הרשתות שתזין כאן יופיעו בפרופיל העסק שלך באזור האישי. אפשר גם לחבר את הרשתות ולאמת אותן מול הפלטפורמה — ערוץ מחובר מוסתר כברירת מחדל, ורק אם תפעיל את המתג יוצגו לאחרים שם הערוץ ומספר העוקבים (לעולם לא פרטי התחברות)."
    >
      <div className="grid gap-5 sm:grid-cols-3">
        {links.map((l) => (
          <Field key={l.name} label={l.label}>
            <input
              form="brand-form"
              name={l.name}
              type="text"
              dir="ltr"
              defaultValue={socialLinks[l.name]}
              placeholder={l.ph}
              className={`${fieldClass} text-start`}
            />
          </Field>
        ))}
      </div>
      <div className="mt-4 flex justify-end">
        <button
          type="submit"
          form="brand-form"
          className="bg-primary text-on-primary hover:bg-primary-hover inline-flex h-11 items-center justify-center rounded-lg px-6 text-sm font-semibold transition-colors"
        >
          שמירת קישורים
        </button>
      </div>

      <div className="mt-6">
        <SocialConnectGrid connections={connections} mode="brand" />
      </div>
    </SectionCard>
  );
}
