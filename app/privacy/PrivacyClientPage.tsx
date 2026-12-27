"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";

export default function PrivacyClientPage() {
  const { t } = useTranslation();

  return (
    <main id="main-content" className="mx-auto max-w-5xl px-5 py-10 sm:px-6 md:py-16">
      <header className="mb-10 space-y-4">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center font-mono text-xs text-[var(--ink-muted)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline sm:min-h-0"
        >
          {t("common.back_home", "Back to home")}
        </Link>

        <p className="font-mono text-xs text-[var(--ink-muted)]">
          {t("privacy.updated", "Last updated: 2026-12-27")}
        </p>

        <h1 className="font-serif text-[clamp(2rem,4.5vw,3rem)] font-bold leading-[1.12] tracking-tight text-[var(--ink)]">
          {t("privacy.title", "Privacy Notice")}
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-[var(--ink-muted)]">
          {t("privacy.intro")}
        </p>
      </header>

      <div className="max-w-3xl divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
        <section className="py-8">
          <h2 className="mb-3 font-serif text-2xl font-bold tracking-tight text-[var(--ink)]">
            {t("privacy.controller.title")}
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--ink)]">
            {t("privacy.controller.body")}{" "}
            <a
              href="mailto:seintian@altervista.org"
              className="font-mono text-sm text-[var(--accent)] underline underline-offset-4 hover:text-[var(--accent-hover)]"
            >
              seintian@altervista.org
            </a>
            .
          </p>
        </section>

        <section className="py-8">
          <h2 className="mb-3 font-serif text-2xl font-bold tracking-tight text-[var(--ink)]">
            {t("privacy.external_resources.title")}
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--ink)]">
            {t("privacy.external_resources.body")}
          </p>
        </section>

        <section className="py-8">
          <h2 className="mb-3 font-serif text-2xl font-bold tracking-tight text-[var(--ink)]">
            {t("privacy.hosting_logs.title")}
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--ink)]">
            {t("privacy.hosting_logs.body")}
          </p>
        </section>

        <section className="py-8">
          <h2 className="mb-3 font-serif text-2xl font-bold tracking-tight text-[var(--ink)]">
            {t("privacy.storage.title")}
          </h2>
          <p className="mb-5 text-[15px] leading-relaxed text-[var(--ink)]">
            {t("privacy.storage.body")}
          </p>

          <div className="divide-y divide-[var(--rule)] rounded-sm border border-[var(--rule)] bg-[var(--surface)] text-sm sm:hidden">
            {[
              {
                key: "i18nextLng",
                type: "localStorage",
                purpose: t("privacy.storage.lang_purpose"),
                written: t("privacy.storage.lang_written"),
              },
              {
                key: "theme",
                type: "localStorage",
                purpose: t("privacy.storage.theme_purpose"),
                written: t("privacy.storage.theme_written"),
              },
            ].map((row) => (
              <dl key={row.key} className="space-y-2 p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <dt className="font-mono text-xs text-[var(--ink-muted)]">
                    {t("privacy.storage.col_key")}
                  </dt>
                  <dd className="font-mono text-xs font-semibold text-[var(--ink)]">
                    {row.key}
                  </dd>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <dt className="font-mono text-xs text-[var(--ink-muted)]">
                    {t("privacy.storage.col_type")}
                  </dt>
                  <dd className="font-mono text-xs text-[var(--ink-muted)]">
                    {row.type}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs text-[var(--ink-muted)]">
                    {t("privacy.storage.col_purpose")}
                  </dt>
                  <dd className="mt-0.5 text-[var(--ink)]">{row.purpose}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs text-[var(--ink-muted)]">
                    {t("privacy.storage.col_written")}
                  </dt>
                  <dd className="mt-0.5 text-[var(--ink-muted)]">{row.written}</dd>
                </div>
              </dl>
            ))}
          </div>

          <div className="hidden overflow-x-auto rounded-sm border border-[var(--rule)] bg-[var(--surface)] sm:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--rule)] bg-[var(--surface-muted)]">
                  <th className="px-4 py-2.5 font-mono text-xs font-medium text-[var(--ink-muted)]">
                    {t("privacy.storage.col_key")}
                  </th>
                  <th className="px-4 py-2.5 font-mono text-xs font-medium text-[var(--ink-muted)]">
                    {t("privacy.storage.col_type")}
                  </th>
                  <th className="px-4 py-2.5 font-mono text-xs font-medium text-[var(--ink-muted)]">
                    {t("privacy.storage.col_purpose")}
                  </th>
                  <th className="px-4 py-2.5 font-mono text-xs font-medium text-[var(--ink-muted)]">
                    {t("privacy.storage.col_written")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--rule)]">
                <tr>
                  <td className="px-4 py-3 font-mono text-xs text-[var(--ink)]">
                    i18nextLng
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-[var(--ink-muted)]">
                    localStorage
                  </td>
                  <td className="px-4 py-3 text-[var(--ink)]">
                    {t("privacy.storage.lang_purpose")}
                  </td>
                  <td className="px-4 py-3 text-[var(--ink-muted)]">
                    {t("privacy.storage.lang_written")}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-xs text-[var(--ink)]">
                    theme
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-[var(--ink-muted)]">
                    localStorage
                  </td>
                  <td className="px-4 py-3 text-[var(--ink)]">
                    {t("privacy.storage.theme_purpose")}
                  </td>
                  <td className="px-4 py-3 text-[var(--ink-muted)]">
                    {t("privacy.storage.theme_written")}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="py-8">
          <h2 className="mb-3 font-serif text-2xl font-bold tracking-tight text-[var(--ink)]">
            {t("privacy.email_and_links.title")}
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--ink)]">
            {t("privacy.email_and_links.body")}
          </p>
        </section>

        <section className="py-8">
          <h2 className="mb-3 font-serif text-2xl font-bold tracking-tight text-[var(--ink)]">
            {t("privacy.rights.title")}
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--ink)]">
            {t("privacy.rights.body")}{" "}
            <a
              href="https://www.garanteprivacy.it/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent)] underline underline-offset-4 hover:text-[var(--accent-hover)]"
            >
              garanteprivacy.it
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
