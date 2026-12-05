import type { ReactNode } from "react";
import { AuthSidePanel } from "@/components/marketing/auth-side-panel";
import { getAuthPanelData } from "@/lib/auth-panel";
import { Logo } from "@/components/marketing/logo";
import { getShellData } from "@/lib/cms";

/**
 * מסך מפוצל למסכי הרשמה/כניסה — הפאנל הכהה (נשלט מ-CMS) בצד, והתוכן בצד השני.
 * במובייל הפאנל מוסתר והתוכן לרוחב מלא.
 */
export async function AuthSplitScreen({ children }: { children: ReactNode }) {
  const [panel, shell] = await Promise.all([getAuthPanelData(), getShellData()]);

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <AuthSidePanel panel={panel} siteName={shell.siteName} logo={shell.logo} />
      <main className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-20">
        <div className="mx-auto w-full max-w-xl">
          {/* במובייל הפאנל הכהה מוסתר — הלוגו מוצג כאן */}
          <Logo siteName={shell.siteName} logo={shell.logo} size="lg" className="mb-8 lg:hidden" />
          {children}
        </div>
      </main>
    </div>
  );
}
