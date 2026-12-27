"use client";

import { useTheme } from "next-themes";
import { Sun, Moon, Monitor } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useIsMounted } from "@/hooks/useIsMounted";

export default function ThemeSwitcher() {
  const mounted = useIsMounted();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { t } = useTranslation();

  if (!mounted) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--rule)] bg-[var(--surface)] text-[var(--ink-muted)]"
      >
        <Monitor className="h-4 w-4" aria-hidden="true" />
      </span>
    );
  }

  const cycleTheme = () => {
    if (theme === "system") {
      // Toggle away from the currently resolved OS theme on first click.
      setTheme(resolvedTheme === "dark" ? "light" : "dark");
    } else if (theme === "dark") {
      setTheme("light");
    } else {
      setTheme("system");
    }
  };

  const renderIcon = () => {
    if (theme === "light") return <Sun className="h-4 w-4" aria-hidden="true" />;
    if (theme === "dark") return <Moon className="h-4 w-4" aria-hidden="true" />;
    return <Monitor className="h-4 w-4" aria-hidden="true" />;
  };

  const getAriaLabel = () => {
    if (theme === "light") return t("theme.light", "Light mode");
    if (theme === "dark") return t("theme.dark", "Dark mode");
    const resolved = resolvedTheme === "dark" ? t("theme.dark", "Dark") : t("theme.light", "Light");
    return `${t("theme.system", "System theme")} (${resolved})`;
  };

  return (
    <button
      type="button"
      onClick={cycleTheme}
      className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)]"
      aria-label={getAriaLabel()}
      title={getAriaLabel()}
    >
      {renderIcon()}
    </button>
  );
}
