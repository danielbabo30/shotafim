import { SectionCard } from "@/components/app/settings/form-ui";
import { SocialConnectGrid } from "@/components/app/social-connect-grid";
import type { SocialConnectionVM } from "@/lib/social-connections";

/**
 * רשתות חברתיות של העסק (מפרסם) — חיבור OAuth אמיתי, כמו ליוצר, עם בחירה אם להציג
 * את הערוץ המחובר לאחרים בפרופיל העסק (ברירת מחדל: מוסתר). כל חיבור דורש הסכמה מראש.
 */
export function BrandChannels({ connections }: { connections: SocialConnectionVM[] }) {
  return (
    <SectionCard
      title="רשתות חברתיות"
      description="חבר את הרשתות של העסק כדי לאמת אותן מול הפלטפורמה. ערוץ מחובר מוסתר כברירת מחדל — רק אם תפעיל את המתג יוצגו לאחרים שם הערוץ ומספר העוקבים (לעולם לא פרטי התחברות). קישורי הרשתות שהוזנו ידנית למעלה אינם מושפעים."
    >
      <SocialConnectGrid connections={connections} mode="brand" />
    </SectionCard>
  );
}
