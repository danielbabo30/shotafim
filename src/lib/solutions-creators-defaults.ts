import type { SolutionsCreators } from "@/payload-types";

/**
 * תוכן עמוד "פתרונות — ליוצרי תוכן" — משמש גם כ-seed הראשוני ל-global
 * `solutions-creators`, וגם כ-fallback אם ה-CMS עדיין ריק או לא זמין.
 * לאחר seed, העריכה נעשית מ-/admin.
 */

type SolutionsCreatorsData = Omit<SolutionsCreators, "id" | "updatedAt" | "createdAt">;

export const DEFAULT_SOLUTIONS_CREATORS_HERO: SolutionsCreators["hero"] = {
  badge: "מיוחד ליוצרי תוכן ומשפיענים",
  headingLead: "אתה יוצר.",
  headingHighlight: "אנחנו דואגים שיגיע התשלום.",
  body: "הצעות ממותגים אמיתיים, תנאים בכתב והכסף מופקד לפני שאתה מתחיל. בלי 'שוטף פלוס' ובלי לרדוף.",
  primaryCta: { label: "הצטרף כיוצר תוכן", href: "/sign-in" },
  secondaryCta: { label: "איך עובד התשלום?", href: "/how-it-works" },
};

export const DEFAULT_SOLUTIONS_CREATORS_STATS: NonNullable<SolutionsCreators["stats"]> = [
  { value: "₪850K+", label: "שולמו ליוצרים" },
  { value: "0", label: "עיכובים בתשלומים מאושרים" },
  { value: "100%", label: "הגנת נאמנות" },
];

export const DEFAULT_SOLUTIONS_CREATORS_SHOWCASE: SolutionsCreators["showcase"] = {
  heading: "כל העבודה מול המותג, במקום אחד",
  items: [
    {
      icon: "workspace",
      title: "סביבת עבודה מקצועית",
      body: "מעלים טיוטות, מקבלים הערות מסודרות ומאשרים. הכול נשמר במקום אחד, ולא הולך לאיבוד בוואטסאפ.",
    },
    {
      icon: "wallet",
      title: "משיכת כספים חלקה",
      body: "התשלום משתחרר עם אישור התוכן, והמערכת מנפיקה חשבונית למותג. אתה יוצר, והיא עושה את הניירת.",
    },
  ],
};

export const DEFAULT_SOLUTIONS_CREATORS_WORKFLOW: SolutionsCreators["workflow"] = {
  heading: "איך זה עובד?",
  subheading: "תהליך פשוט, שקוף ומאובטח. מהפרופיל ועד לתשלום.",
  steps: [
    {
      title: "חיבור רשתות וכרטיס ביקור דיגיטלי",
      body: "מחברים את הרשתות, והמותגים רואים עוקבים ונתוני קהל אמיתיים.",
    },
    {
      title: "קבלת קמפיינים והסכמה על תנאים",
      body: "מקבלים הצעות שמתאימות לך. מסכמים תקציב, והכסף מופקד לפני שמתחילים.",
    },
    {
      title: "העלאת תוכן ומשיכת הכסף",
      body: "מעלים את התוכן לאישור. כשהוא מאושר, הכסף משתחרר אליך.",
    },
  ],
};

export const DEFAULT_SOLUTIONS_CREATORS_CTA: SolutionsCreators["cta"] = {
  headingLead: "פחות רדיפה אחרי תשלומים.",
  headingTail: "יותר זמן ליצור.",
  body: "פותחים פרופיל, מחברים רשתות ומתחילים לקבל הצעות.",
  action: { label: "פתח פרופיל יוצר חינם", href: "/sign-in" },
};

export const DEFAULT_SOLUTIONS_CREATORS: SolutionsCreatorsData = {
  hero: DEFAULT_SOLUTIONS_CREATORS_HERO,
  stats: DEFAULT_SOLUTIONS_CREATORS_STATS,
  showcase: DEFAULT_SOLUTIONS_CREATORS_SHOWCASE,
  workflow: DEFAULT_SOLUTIONS_CREATORS_WORKFLOW,
  cta: DEFAULT_SOLUTIONS_CREATORS_CTA,
};
