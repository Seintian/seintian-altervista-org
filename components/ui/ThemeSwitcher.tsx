"use client";

import { useTheme } from "next-themes";
import { Sun, Moon, Monitor } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useIsMounted } from "@/hooks/useIsMounted";

type ThemeMode = "system" | "light" | "dark";

// Always flip visibly away from system on the first click while keeping all
// three modes reachable regardless of whether the OS prefers light or dark.
function getNextTheme(
  current: string | undefined,
  systemTheme: "light" | "dark" | undefined
): ThemeMode {
  const osIsDark = systemTheme === "dark";
  if (current === "system") {
    return osIsDark ? "light" : "dark";
  }
  if (current === "light") {
    return osIsDark ? "dark" : "system";
  }
  return osIsDark ? "system" : "light";
}

export default function ThemeSwitcher() {
  const mounted = useIsMounted();
  const { theme, setTheme, systemTheme } = useTheme();
  const { t } = useTranslation();

  if (!mounted) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--chrome-rule)] bg-[var(--chrome-surface)] text-[var(--chrome-muted)]"
      >
        <Monitor className="h-4 w-4" aria-hidden="true" />
      </span>
    );
  }

  const nextTheme = getNextTheme(theme, systemTheme);

  const cycleTheme = () => {
    setTheme(nextTheme);
  };

  const renderIcon = () => {
    if (theme === "light") return <Sun className="h-4 w-4" aria-hidden="true" />;
    if (theme === "dark") return <Moon className="h-4 w-4" aria-hidden="true" />;
    return <Monitor className="h-4 w-4" aria-hidden="true" />;
  };

  const modeLabel = (mode: string | undefined) => {
    if (mode === "light") return t("theme.light", "Light mode");
    if (mode === "dark") return t("theme.dark", "Dark mode");
    const resolved =
      systemTheme === "dark" ? t("theme.dark", "Dark mode") : t("theme.light", "Light mode");
    return `${t("theme.system", "System theme")} (${resolved})`;
  };

  const ariaLabel = `${modeLabel(theme)}. ${t("theme.switch_to", "Switch to")}: ${modeLabel(nextTheme)}`;

  return (
    <button
      type="button"
      onClick={cycleTheme}
      data-theme-mode={theme ?? "system"}
      className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--chrome-border)] bg-[var(--chrome-surface)] text-[var(--chrome-ink)] transition-colors hover:bg-[var(--chrome-surface-hover)]"
      aria-label={ariaLabel}
      title={ariaLabel}
    >
      {renderIcon()}
    </button>
  );
}
