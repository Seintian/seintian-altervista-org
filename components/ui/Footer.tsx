"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { contacts } from "@/lib/data/contacts";
import { useLocalizedContacts } from "@/hooks/useLocalizedContacts";

export default function Footer() {
  const { t } = useTranslation();
  const localizedContacts = useLocalizedContacts(contacts);

  return (
    <footer className="border-t border-[var(--chrome-rule)] bg-[var(--chrome-bg)] text-[var(--chrome-ink)]">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-9 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1">
          <p className="font-mono text-xs font-semibold text-[var(--chrome-ink)]">
            Christian Santarelli
          </p>
          <p className="text-xs text-[var(--chrome-muted)]">
            {t("common.footer_note", "Turin, Italy")}
          </p>
        </div>

        <nav aria-label={t("common.footer_nav_label", "Footer links")}>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {localizedContacts.map((contact) => (
              <li key={contact.id}>
                <a
                  href={contact.url}
                  target={contact.id === "email" ? undefined : "_blank"}
                  rel={contact.id === "email" ? undefined : "noopener noreferrer"}
                  className="inline-flex min-h-[44px] items-center text-sm text-[var(--chrome-muted)] underline-offset-4 transition-colors hover:text-[var(--chrome-ink)] hover:underline sm:min-h-0"
                >
                  {t(contact.labelKey)}
                </a>
              </li>
            ))}
            <li>
              <Link
                href="/privacy"
                className="inline-flex min-h-[44px] items-center text-sm text-[var(--chrome-muted)] underline-offset-4 transition-colors hover:text-[var(--chrome-ink)] hover:underline sm:min-h-0"
              >
                {t("common.privacy", "Privacy")}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
