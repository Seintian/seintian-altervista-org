"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <main
      id="main-content"
      className="mx-auto flex max-w-5xl flex-col items-start px-5 py-20 sm:px-6 md:py-28"
    >
      <p className="mb-3 font-mono text-xs tabular-nums text-[var(--ink-muted)]">
        404
      </p>
      <h1 className="mb-4 font-serif text-[clamp(2rem,4vw,2.75rem)] font-bold tracking-tight text-[var(--ink)]">
        {t("common.not_found_title", "Page not found")}
      </h1>
      <p className="mb-8 max-w-xl text-base leading-relaxed text-[var(--ink-muted)]">
        {t(
          "common.not_found_description",
          "The page you requested does not exist or may have moved."
        )}
      </p>
      <Link
        href="/"
        className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[var(--accent)] bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:border-[var(--accent-hover)] hover:bg-[var(--accent-hover)]"
      >
        {t("common.back_home", "Back to home")}
      </Link>
    </main>
  );
}
