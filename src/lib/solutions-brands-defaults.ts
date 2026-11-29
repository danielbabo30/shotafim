import type { SolutionsBrands } from "@/payload-types";

/**
 * תוכן עמוד "פתרונות — לעסקים ומפרסמים" — משמש גם כ-seed הראשוני ל-global
 * `solutions-brands`, וגם כ-fallback אם ה-CMS עדיין ריק או לא זמין.
 * לאחר seed, העריכה נעשית מ-/admin.
 */

type SolutionsBrandsData = Omit<SolutionsBrands, "id" | "updatedAt" | "createdAt">;

export const DEFAULT_SOLUTIONS_BRANDS_HERO: SolutionsBrands["hero"] = {
  badge: "מיוחד לעסקים ומפרסמים",
  headingLead: "משלמים על קמפיין?",
  headingHighlight: "תראו מה הוא הביא.",
  body: "מוצאים יוצר מתאים, סוגרים הסכם ברור ועוקבים אחרי המכירות במקום אחד. התקציב מוגן, והתוצרים מגיעים בזמן.",
  primaryCta: { label: "הצטרפו כמותג", href: "/sign-in" },
  secondaryCta: { label: "איך זה עובד?", href: "/how-it-works" },
};

export const DEFAULT_SOLUTIONS_BRANDS_STATS: NonNullable<SolutionsBrands["stats"]> = [
  { value: "+1,200", label: "מותגים פעילים" },
  { value: "98%", label: "שביעות רצון" },
  { value: "100%", label: "הגנת תקציב בנאמנות" },
];

export const DEFAULT_SOLUTIONS_BRANDS_SHOWCASE: SolutionsBrands["showcase"] = {
  heading: "קמפיין מההגדרה ועד התוצאה, במקום אחד",
  items: [
    {
      icon: "chart",
      title: "ניהול קמפיינים חכם",
      body: "ביצועים, אישור תכנים ותשלומים באותו מסך. אתם שולטים בתקציב לאורך כל הדרך.",
      points: [
        { text: "דשבורד ביצועים בזמן אמת" },
        { text: "תהליך אישור תוכן מובנה עם ניהול גרסאות" },
      ],
    },
    {
      icon: "lock",
      title: "תשלומים מאובטחים (Escrow)",
      body: "הכסף נשאר בארנק הנאמנות ומשתחרר ליוצר רק אחרי שאישרתם את התוכן. שקט לשני הצדדים.",
      points: [
        { text: "הגנת תקציב מלאה עד לאישור הסופי" },
        { text: "שחרור תשלום אוטומטי והפקת חשבונית מס דיגיטלית" },
      ],
    },
  ],
};

export const DEFAULT_SOLUTIONS_BRANDS_WORKFLOW: SolutionsBrands["workflow"] = {
  heading: "איך זה עובד?",
  subheading: "שלושה צעדים — מהגדרת הקמפיין ועד לשחרור התשלום.",
  steps: [
    {
      title: "הגדרת קמפיין",
      body: "תקציב, יעד ודרישות תוכן. התקציב מופקד בארנק הנאמנות ונעול עד האישור.",
    },
    {
      title: "בחירת יוצרים",
      body: "סננו יוצרים לפי נתוני קהל אמיתיים ובחרו את המתאימים לקמפיין.",
    },
    {
      title: "אישור ושחרור תשלום",
      body: "מאשרים את התוכן הסופי, והתשלום משתחרר ליוצר.",
    },
  ],
};

export const DEFAULT_SOLUTIONS_BRANDS_CTA: SolutionsBrands["cta"] = {
  headingLead: "קמפיין הבא שלכם, עם מספרים ביד.",
  body: "פותחים חשבון, מגדירים קמפיין ומתחילים לקבל הצעות.",
  action: { label: "פתחו קמפיין", href: "/sign-in" },
};

export const DEFAULT_SOLUTIONS_BRANDS: SolutionsBrandsData = {
  hero: DEFAULT_SOLUTIONS_BRANDS_HERO,
  stats: DEFAULT_SOLUTIONS_BRANDS_STATS,
  showcase: DEFAULT_SOLUTIONS_BRANDS_SHOWCASE,
  workflow: DEFAULT_SOLUTIONS_BRANDS_WORKFLOW,
  cta: DEFAULT_SOLUTIONS_BRANDS_CTA,
};
