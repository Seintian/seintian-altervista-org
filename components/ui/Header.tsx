"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeSwitcher from "./ThemeSwitcher";

const NAV_ITEMS = [
  { href: "/#projects", key: "nav.projects", fallback: "Projects" },
  { href: "/#experience", key: "nav.experience", fallback: "Experience" },
  { href: "/#skills", key: "nav.skills", fallback: "Skills" },
  { href: "/#education", key: "nav.education", fallback: "Education" },
];

export default function Header() {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--chrome-rule)] bg-[var(--chrome-bg)] text-[var(--chrome-ink)]">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-6">
        <Link
          href="/"
          className="flex min-h-[44px] min-w-0 items-center gap-2.5 text-[var(--chrome-ink)] transition-colors hover:text-[var(--chrome-muted)]"
          onClick={() => setMenuOpen(false)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 256 256"
            className="h-7 w-7 shrink-0 rounded-sm border border-[var(--chrome-border)]"
            aria-hidden="true"
          >
            <rect width="256" height="256" fill="#f4f6fb" />
            <text
              x="28"
              y="194"
              fontFamily="system-ui, sans-serif"
              fontWeight="700"
              fontSize="164"
              fill="#2454cf"
            >
              S
            </text>
            <path d="M 142 208 L 188 48 L 222 48 L 176 208 Z" fill="#161a2b" />
          </svg>
          <span className="font-serif text-base font-bold tracking-tight sm:text-lg">
            <span className="sm:hidden">Seintian</span>
            <span className="hidden sm:inline">Christian Santarelli</span>
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-2 sm:gap-5">
          <nav
            aria-label={t("common.primary_nav_label", "Primary navigation")}
            className="hidden md:block"
          >
            <ul className="flex items-center gap-5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--chrome-muted)] underline-offset-4 transition-colors hover:text-[var(--chrome-ink)] hover:underline"
                  >
                    {t(item.key, item.fallback)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeSwitcher />
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? t("common.close_menu", "Close menu") : t("common.open_menu", "Open menu")}
              className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-sm border border-[var(--chrome-border)] bg-[var(--chrome-surface)] px-2.5 text-sm font-medium text-[var(--chrome-ink)] transition-colors hover:bg-[var(--chrome-surface-hover)] md:hidden"
            >
              {menuOpen ? (
                <X className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{t("common.menu", "Menu")}</span>
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label={t("common.primary_nav_label", "Primary navigation")}
          className="border-t border-[var(--chrome-rule)] bg-[var(--chrome-surface)] md:hidden"
        >
          <ul className="mx-auto flex max-w-5xl flex-col px-5 py-2 sm:px-6">
            {NAV_ITEMS.map((item) => (
              <li key={item.href} className="border-b border-[var(--chrome-rule)] last:border-b-0">
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center text-sm font-medium text-[var(--chrome-ink)] transition-colors hover:text-[var(--chrome-muted)]"
                >
                  {t(item.key, item.fallback)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
