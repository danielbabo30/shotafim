import type { Metadata } from "next";
import {
  LandingHero,
  LandingBenefits,
  LandingSteps,
  LandingChecklist,
} from "@/components/marketing/landing-sections";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { CtaBanner } from "@/components/marketing/cta-banner";
import {
  UserIcon,
  MegaphoneIcon,
  PriceTagIcon,
  DocumentIcon,
  VerifiedIcon,
} from "@/components/marketing/icons";

export const metadata: Metadata = {
  title: "משפיענית בתחילת הדרך? כאן מתחילים",
  description:
    "פרופיל יוצרת חינם, כרטיס ביקור דיגיטלי עם הנתונים שלך והצעות מעסקים אמיתיים. לא צריך להיות גדולה כדי להתחיל.",
};

const SIGN_UP = "/sign-in";

export default function NewCreatorsLandingPage() {
  return (
    <>
      <LandingHero
        badge="למשפיענית בתחילת הדרך"
        headingLead="התחלת ליצור?"
        headingHighlight="הגיע הזמן שעסקים ימצאו אותך."
        body="פרופיל יוצרת חינם, כרטיס ביקור דיגיטלי עם הנתונים שלך והצעות מעסקים אמיתיים. הכול במקום אחד, בלי הודעות קרות ובלי לנחש כמה לבקש."
        cta={{ label: "פתחי פרופיל יוצרת", href: SIGN_UP }}
        note="חינם, ולוקח כמה דקות. אין מינימום עוקבים."
      >
        <ProfileCardVisual />
      </LandingHero>

      <LandingBenefits
        heading="הפלטפורמה והמקום שחיפשת"
        subheading="כל מה שמשפיענית צעירה צריכה כדי להיראות מקצועית ולהתחיל לעבוד עם עסקים."
        items={[
          {
            icon: UserIcon,
            title: "פרופיל שמדבר בשבילך",
            body: "מחברת את הרשתות, והעסקים רואים עוקבים ונתוני קהל אמיתיים. את לא צריכה להסביר, הנתונים מסבירים.",
          },
          {
            icon: MegaphoneIcon,
            title: "הצעות מגיעות אלייך",
            body: "עסקים מחפשים יוצרות לפי תחום, קהל ומיקום. את מגישה מועמדות לקמפיינים שמתאימים לך.",
          },
          {
            icon: PriceTagIcon,
            title: "מחיר שלא צריך לנחש",
            body: "מגדירה חבילות ומחירים בעצמך, ועסקים רואים מראש מה מקבלים ובכמה.",
          },
          {
            icon: DocumentIcon,
            title: "הכול בכתב ובמקום אחד",
            body: "הסכם, הודעות, תוצרים ואישורים נשמרים במערכת. לא הולכים לאיבוד בוואטסאפ.",
          },
        ]}
      />

      <LandingSteps
        heading="שלושה צעדים, ואת בפנים"
        steps={[
          { title: "פותחת פרופיל", body: "נרשמת עם גוגל ובוחרת שאת יוצרת. זה לוקח כמה דקות." },
          {
            title: "מחברת רשתות ומגדירה חבילות",
            body: "מחברת אינסטגרם או יוטיוב, מוסיפה תחומי עניין ומחיר לכל סוג תוכן.",
          },
          {
            title: "מגישה מועמדות לקמפיינים",
            body: "בוחרת קמפיינים שמתאימים לך, מסכמת תנאים בכתב ומתחילה לעבוד.",
          },
        ]}
      />

      <LandingChecklist
        heading="מה את מקבלת"
        items={[
          "פרופיל יוצרת וכרטיס ביקור דיגיטלי שאפשר לשלוח לכל עסק",
          "חיבור לרשתות החברתיות, בהסכמתך ובלי למסור סיסמה",
          "גישה לקמפיינים של עסקים והגשת מועמדות בלחיצה",
          "הסכם בכתב ותקשורת מסודרת מול כל עסק",
        ]}
      />

      <FaqAccordion
        faq={{
          heading: "שאלות שכל יוצרת מתחילה שואלת",
          items: [
            {
              question: "אין לי הרבה עוקבים. זה בכלל בשבילי?",
              answer:
                "פותחים פרופיל בלי קשר למספר העוקבים. כל עסק מחליט לבד עם מי הוא רוצה לעבוד, ויש עסקים שמחפשים דווקא יוצרות קטנות עם קהל מעורב.",
            },
            {
              question: "כמה זה עולה?",
              answer: "פתיחת פרופיל יוצרת היא בחינם.",
            },
            {
              question: "אילו רשתות אפשר לחבר?",
              answer:
                "כרגע אינסטגרם, יוטיוב ופייסבוק. עוד רשתות בדרך. החיבור נעשה רק בהסכמתך, ואנחנו לא מבקשים סיסמה.",
            },
            {
              question: "איך מסכמים תנאים ותשלום?",
              answer:
                "התנאים, כולל התשלום, מסוכמים מראש בהסכם בכתב בינך לבין העסק, לפני שמתחילים לעבוד.",
            },
          ],
        }}
      />

      <CtaBanner
        headingLead="מוכנה להתחיל?"
        headingTail="הפרופיל הראשון שלך כבר מחכה."
        body="פותחת פרופיל, מחברת רשתות ומתחילה לקבל הצעות."
        action={{ label: "פתחי פרופיל יוצרת", href: SIGN_UP }}
      />
    </>
  );
}

/** ויזואל דקורטיבי: כרטיס ביקור דיגיטלי לדוגמה (ללא נתונים אמיתיים). */
function ProfileCardVisual() {
  return (
    <div className="border-outline-variant/40 bg-surface-lowest shadow-ambient-lg w-full max-w-sm rounded-xl border p-6">
      <div className="flex items-center gap-4">
        <span className="from-primary to-primary-container text-on-primary font-display flex size-16 items-center justify-center rounded-full bg-gradient-to-br text-2xl font-bold">
          ש
        </span>
        <div>
          <p className="flex items-center gap-1.5 text-lg font-bold">
            השם שלך
            <VerifiedIcon className="text-primary size-4" />
          </p>
          <p className="text-on-surface-variant text-sm">יוצרת תוכן · אופנה ולייפסטייל</p>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3 text-center">
        {["עוקבים", "מעורבות", "צפיות"].map((l) => (
          <div key={l} className="bg-surface-low rounded-lg p-3">
            <p className="text-primary text-lg font-bold">—</p>
            <p className="text-on-surface-variant text-xs">{l}</p>
          </div>
        ))}
      </div>
      <ul className="mt-5 space-y-2 text-sm">
        {["סטורי · מחיר לפי בחירתך", "ריל · מחיר לפי בחירתך"].map((t) => (
          <li
            key={t}
            className="border-outline-variant/40 bg-surface-low flex items-center justify-between rounded-lg border px-3 py-2"
          >
            <span className="text-on-surface-variant">{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
