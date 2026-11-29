import type { SolutionsAdSpaces } from "@/payload-types";

/**
 * תוכן עמוד "פתרונות — לבעלי שטחי פרסום" — משמש גם כ-seed הראשוני ל-global
 * `solutions-ad-spaces`, וגם כ-fallback אם ה-CMS עדיין ריק או לא זמין.
 * לאחר seed, העריכה נעשית מ-/admin.
 */

type SolutionsAdSpacesData = Omit<SolutionsAdSpaces, "id" | "updatedAt" | "createdAt">;

export const DEFAULT_SOLUTIONS_AD_SPACES_HERO: SolutionsAdSpaces["hero"] = {
  badge: "לבעלי שטחי מדיה ומסכים",
  headingLead: "שטח פנוי הוא",
  headingHighlight: "הכנסה שלא נוצרה.",
  body: "שלטי חוצות, מסכי LED, ניוזלטרים ופודקאסטים. מנהלים תפוסה, מקבלים הזמנות וסוגרים עסקאות מאותו מקום.",
  primaryCta: { label: "רשום שטח פרסום", href: "/sign-in" },
  secondaryCta: { label: "צפה במפת שטחים", href: "/explore" },
};

export const DEFAULT_SOLUTIONS_AD_SPACES_STATS: NonNullable<SolutionsAdSpaces["stats"]> = [
  { value: "87%", label: "שיעור תפוסה ממוצע" },
  { value: "אלפים", label: "חשיפות יומיות מאומתות" },
  { value: "30%+", label: "גידול ממוצע בהכנסות" },
];

export const DEFAULT_SOLUTIONS_AD_SPACES_SHOWCASE: SolutionsAdSpaces["showcase"] = {
  heading: "הכול כדי למכור שטח פרסום, במקום אחד",
  items: [
    {
      icon: "calendar",
      title: "ניהול תפוסה בזמן אמת",
      body: "לוח שיבוצים שמונע כפילויות ומראה איפה יש חלונות פנויים. מפרסמים מזמינים בעצמם, ואתה רואה הכול ביומן אחד.",
      points: [
        { text: "תצוגת יומן ויזואלית של כלל הנכסים" },
        { text: "מניעת כפילויות בהזמנות אוטומטית" },
      ],
    },
    {
      icon: "chart",
      title: "שקיפות ואימות חשיפה",
      body: "מפרסמים רוצים הוכחה. הצג להם מיקום, חשיפות והוכחות פרסום, וקבל מהם אמון (ובתשלום) מהר יותר.",
      points: [
        { text: "דוחות הוכחת פרסום בלחיצה" },
        { text: "אינטגרציה למצלמות ספירת קהל וחיישני תנועה" },
      ],
    },
  ],
};

export const DEFAULT_SOLUTIONS_AD_SPACES_WORKFLOW: SolutionsAdSpaces["workflow"] = {
  heading: "איך זה עובד?",
  subheading: "תהליך פשוט ומהיר להוספת הנכס שלך ולהתחלת מכירת שטחי פרסום.",
  steps: [
    {
      title: "הזנת פרטי שטח המדיה",
      body: "מיקום, מידות, קהל יעד, זמינות ומחיר: לפי חשיפות או לפי תקופה.",
    },
    {
      title: "קבלת הזמנות ואישור",
      body: "מקבלים התראה על הזמנה, בודקים את החומרים ומאשרים בקליק.",
    },
    {
      title: "שידור וקבלת תשלום",
      body: "המודעה עולה במועד שנקבע, והתשלום מועבר אליך.",
    },
  ],
};

export const DEFAULT_SOLUTIONS_AD_SPACES_CTA: SolutionsAdSpaces["cta"] = {
  headingLead: "יש לך שטח שעומד ריק?",
  body: "הוסף אותו, קבע מחיר ותתחיל לקבל הזמנות.",
  action: { label: "הוסף שטח מדיה למערכת", href: "/sign-in" },
};

export const DEFAULT_SOLUTIONS_AD_SPACES: SolutionsAdSpacesData = {
  hero: DEFAULT_SOLUTIONS_AD_SPACES_HERO,
  stats: DEFAULT_SOLUTIONS_AD_SPACES_STATS,
  showcase: DEFAULT_SOLUTIONS_AD_SPACES_SHOWCASE,
  workflow: DEFAULT_SOLUTIONS_AD_SPACES_WORKFLOW,
  cta: DEFAULT_SOLUTIONS_AD_SPACES_CTA,
};
