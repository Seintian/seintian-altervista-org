"use client";

import { ReactNode, useEffect } from "react";
import { ThemeProvider } from "next-themes";
import i18n, { languageDetector } from "@/lib/i18n";
import { ResonanceProvider } from "@/lib/context/ResonanceContext";
import { useLateralMouseNavigation } from "@/hooks/useLateralMouseNavigation";

export default function Providers({ children }: { children: ReactNode }) {
  useLateralMouseNavigation();

  useEffect(() => {
    const updateDocumentLang = (lng: string) => {
      if (typeof document !== "undefined") {
        document.documentElement.lang = lng.startsWith("it") ? "it" : "en";
      }
    };

    updateDocumentLang(i18n.language || "en");
    i18n.on("languageChanged", updateDocumentLang);

    // Detect language after hydration to prevent SSG/client markup mismatch.
    // Do not persist automatically; only explicit toggle clicks write localStorage.
    try {
      const detected = languageDetector.detect();
      const rawLang = Array.isArray(detected) ? detected[0] : detected;
      if (rawLang) {
        const target = rawLang.toLowerCase().startsWith("it") ? "it" : "en";
        if (target !== i18n.language) {
          i18n.changeLanguage(target);
        }
      }
    } catch {
      // Safe fallback when browser storage is restricted.
    }

    return () => {
      i18n.off("languageChanged", updateDocumentLang);
    };
  }, []);

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <ResonanceProvider>{children}</ResonanceProvider>
    </ThemeProvider>
  );
}
