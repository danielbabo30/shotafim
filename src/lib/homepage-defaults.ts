import type { Homepage } from "@/payload-types";

/**
 * תוכן עמוד הבית — משמש גם כ-seed הראשוני ל-global `homepage`,
 * וגם כ-fallback אם ה-CMS עדיין ריק או לא זמין.
 * לאחר seed, העריכה נעשית מ-/admin.
 */

export const DEFAULT_HOMEPAGE_HERO: Homepage["hero"] = {
  badge: "עסקים. יוצרים. שטחי פרסום.",
  headingLead: "פרסום שאפשר למדוד.",
  headingHighlight: "שותפים שאפשר לסמוך עליהם.",
  headingTail: "",
  body: "מקום אחד שבו עסקים מוצאים יוצרים ושטחי פרסום, סוגרים הסכם ברור ורואים מה הקמפיין באמת הביא. בלי ניחושים ובלי מרדף.",
  primaryCta: { label: "אני רוצה לפרסם", href: "/solutions/brands" },
  secondaryCta: { label: "יש לי קהל או שטח", href: "/solutions/creators" },
};

export const DEFAULT_HOMEPAGE_STATS: NonNullable<Homepage["stats"]> = [
  { value: "15,000+", label: "יוצרים מאומתים" },
  { value: "120K", label: "קמפיינים שהושלמו" },
  { value: "₪50M+", label: "נפח מאובטח בארנק נאמנות" },
];

export const DEFAULT_HOMEPAGE_ROLES_HEADING = "שלושה צדדים. מערכת אחת.";
export const DEFAULT_HOMEPAGE_ROLES_SUBHEADING =
  "לכל תפקיד יש מסלול משלו, וכולם עובדים על אותם נתונים.";

export const DEFAULT_HOMEPAGE_BRAND_CARD: Homepage["brandCard"] = {
  title: "למותגים",
  body: "מצאו יוצרים ושטחי פרסום לפי נתוני קהל אמיתיים, נהלו את כל הקמפיינים במקום אחד, וראו כמה מכירות כל אחד הביא.",
  features: [
    { text: "סינון מתקדם מבוסס AI" },
    { text: "ניהול קמפיינים בכמות גדולה" },
    { text: "מעקב מכירות והחזר השקעה" },
    { text: "דוחות מותאמים אישית" },
  ],
  cta: { label: "גלו כלי מותג", href: "/solutions/brands" },
};

export const DEFAULT_HOMEPAGE_INFLUENCER_CARD: Homepage["influencerCard"] = {
  badge: "פופולרי",
  title: "למשפיענים",
  body: "הקהל שלכם שווה כסף. קבלו הצעות ממותגים אמיתיים, סגרו תנאים בכתב, ותעבדו בלי לרדוף אחרי תשלום.",
  features: [
    { text: "הצעות מותג מאומתות" },
    { text: "תשלומים מובטחים" },
    { text: "כרטיס ביקור דיגיטלי עם הנתונים שלכם" },
  ],
  cta: { label: "קליטת יוצרים", href: "/solutions/creators" },
};

export const DEFAULT_HOMEPAGE_SPACE_CARD: Homepage["spaceCard"] = {
  title: "לבעלי שטחים",
  body: "שלט, מסך, ניוזלטר או חלל פיזי? הוסיפו אותו פעם אחת, קבעו מחיר, וקבלו הזמנות בלי כפילויות ובלי טלפונים.",
  tags: [{ text: "ניהול מלאי" }, { text: "תמחור דינמי" }],
  cta: { label: "רשמו שטח", href: "/solutions/ad-spaces" },
};

export const DEFAULT_HOMEPAGE_ESCROW: Homepage["escrow"] = {
  headingLead: "הכסף נשאר מוגן",
  headingHighlight: "עד שהעבודה נמסרה",
  body: "ארנק הנאמנות משחרר תשלום רק כשהתוצר המוסכם התקבל ואושר. כל שלב גלוי לשני הצדדים.",
  steps: [
    {
      title: "הסכם והפקדה",
      body: "המותג מפקיד כספים לארנק נאמנות מאובטח עם ההסכמה על הקמפיין. הכספים נשמרים בנאמנות.",
    },
    {
      title: "מסירת תוכן",
      body: "היוצר מגיש תוצרי ביצוע לבדיקה מול הקמפיין. המערכת מודיעה למותג אוטומטית.",
    },
    {
      title: "אישור ושחרור",
      body: "המותג מאשר את התוכן, וכספי ארנק הנאמנות משוחררים מיידית ליוצר דרך חוזה חכם.",
    },
  ],
};

export const DEFAULT_HOMEPAGE_ARTICLES: Homepage["articles"] = {
  enabled: true,
  heading: "מהבלוג שלנו",
  subheading: "מדריכים קצרים על שיווק מבוסס תוצאות, עבודה עם יוצרים וניהול קמפיינים.",
  ctaLabel: "לכל המאמרים",
  ctaHref: "/resources/blog",
};

export const DEFAULT_HOMEPAGE: Omit<Homepage, "id" | "updatedAt" | "createdAt"> = {
  hero: DEFAULT_HOMEPAGE_HERO,
  stats: DEFAULT_HOMEPAGE_STATS,
  rolesHeading: DEFAULT_HOMEPAGE_ROLES_HEADING,
  rolesSubheading: DEFAULT_HOMEPAGE_ROLES_SUBHEADING,
  brandCard: DEFAULT_HOMEPAGE_BRAND_CARD,
  influencerCard: DEFAULT_HOMEPAGE_INFLUENCER_CARD,
  spaceCard: DEFAULT_HOMEPAGE_SPACE_CARD,
  escrow: DEFAULT_HOMEPAGE_ESCROW,
  articles: DEFAULT_HOMEPAGE_ARTICLES,
};
