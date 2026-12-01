/** state של טופס הניוזלטר (useActionState) — בקובץ נפרד כי קובץ "use server" מייצא רק פונקציות. */
export type NewsletterFormState = {
  status: "idle" | "success" | "error";
  message?: string;
} | null;

export const NEWSLETTER_FORM_INITIAL: NewsletterFormState = { status: "idle" };
