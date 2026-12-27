"use client";

import { useTranslation } from "react-i18next";
import { useIsMounted } from "@/hooks/useIsMounted";

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const mounted = useIsMounted();

  if (!mounted) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-11 min-w-[44px] items-center justify-center rounded-sm border border-[var(--chrome-rule)] bg-[var(--chrome-surface)] px-2.5 font-mono text-xs font-medium text-[var(--chrome-muted)]"
      >
        EN
      </span>
    );
  }

  const currentLang = i18n.language || "en";
  const isIt = currentLang.startsWith("it");

  const toggleLanguage = () => {
    const nextLang = isIt ? "en" : "it";
    i18n.changeLanguage(nextLang);
    try {
      // Persist only in localStorage after an explicit user click (no cookies).
      localStorage.setItem("i18nextLng", nextLang);
    } catch {
      // Storage may be blocked in strict browsing contexts.
    }
  };

  const labelText = isIt
    ? t("common.switch_to_en", "Switch to English")
    : t("common.switch_to_it", "Passa all'italiano");

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="inline-flex h-11 min-w-[44px] items-center justify-center rounded-sm border border-[var(--chrome-border)] bg-[var(--chrome-surface)] px-2.5 font-mono text-xs font-semibold text-[var(--chrome-ink)] transition-colors hover:bg-[var(--chrome-surface-hover)]"
      aria-label={labelText}
      title={labelText}
    >
      {isIt ? "IT" : "EN"}
    </button>
  );
}
