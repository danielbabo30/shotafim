import { ShieldCheckIcon, ReceiptIcon, GavelIcon } from "@/components/marketing/icons";

/** שלוש נקודות אמון קצרות — צ'יפים עם אייקון (פוטר). */
export function TrustChips() {
  const items = [
    { icon: ShieldCheckIcon, label: "נאמנות מאובטחת" },
    { icon: ReceiptIcon, label: "חשבוניות אוטומטיות" },
    { icon: GavelIcon, label: "פתרון מחלוקות" },
  ];
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {items.map(({ icon: Icon, label }) => (
        <li
          key={label}
          className="border-outline-variant/60 bg-surface-lowest text-on-surface-variant inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium"
        >
          <Icon className="text-success size-3.5" />
          {label}
        </li>
      ))}
    </ul>
  );
}

/** אמצעי תשלום — תגיות מונוכרומטיות. כרגע עדיין לא נתמכים בפועל, ולכן מסומנים "בקרוב". */
export function PaymentMethods() {
  return (
    <div className="mt-5">
      <p className="text-on-surface-variant mb-2 text-xs font-semibold">אמצעי תשלום (בקרוב)</p>
      <ul className="flex flex-wrap items-center gap-2" aria-label="אמצעי תשלום עתידיים">
        <li className="border-outline-variant/60 bg-surface-lowest text-on-surface-variant flex h-8 items-center rounded-md border px-3 text-sm font-extrabold tracking-tight lowercase">
          bit
        </li>
        <li className="border-outline-variant/60 bg-surface-lowest text-on-surface-variant flex h-8 items-center rounded-md border px-3 text-sm font-extrabold tracking-wide italic">
          VISA
        </li>
        <li
          className="border-outline-variant/60 bg-surface-lowest text-on-surface-variant flex h-8 items-center gap-1.5 rounded-md border px-3 text-xs font-semibold"
          title="כרטיס אשראי"
        >
          <svg viewBox="0 0 24 24" fill="none" className="size-4" aria-hidden>
            <rect
              x="3"
              y="6"
              width="18"
              height="12"
              rx="2.5"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path d="M3 10.5h18" stroke="currentColor" strokeWidth="2" />
          </svg>
          כרטיס אשראי
        </li>
      </ul>
    </div>
  );
}
