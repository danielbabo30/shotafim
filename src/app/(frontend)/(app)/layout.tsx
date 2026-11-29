import type { ReactNode } from "react";
import { AppShell } from "@/components/app/app-shell";
import { requireActiveUser } from "@/lib/app-user";
import { getShellData } from "@/lib/cms";
import { getPendingReviewPrompt } from "@/lib/reviews";

/**
 * Layout של האזור האישי המוגן.
 * requireActiveUser מאמת מול ה-DB ומפנה חזרה לשלבי ההרשמה כל עוד ההרשמה לא הושלמה
 * (ה-proxy עושה רק בדיקת-עוגייה אופטימית).
 */
export default async function AppLayout({ children }: { children: ReactNode }) {
  const [user, shell, reviewPrompt] = await Promise.all([
    requireActiveUser(),
    getShellData(),
    getPendingReviewPrompt(),
  ]);

  const logo = shell.logo?.url
    ? {
        url: shell.logo.url,
        alt: shell.logo.alt ?? null,
        width: shell.logo.width ?? null,
        height: shell.logo.height ?? null,
      }
    : null;

  return (
    <AppShell siteName={shell.siteName} logo={logo} user={user} reviewPrompt={reviewPrompt}>
      {children}
    </AppShell>
  );
}
