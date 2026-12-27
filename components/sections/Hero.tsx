"use client";

import ContactButton from "@/components/ui/ContactButton";
import { useTranslation } from "react-i18next";
import { ContactItem } from "@/types/portfolio";
import { useLocalizedContacts } from "@/hooks/useLocalizedContacts";
import { formatCodeSpans } from "@/lib/formatText";

interface HeroProps {
  contacts?: ContactItem[];
}

export default function Hero({ contacts }: HeroProps) {
  const { t } = useTranslation();
  const localizedContacts = useLocalizedContacts(contacts);

  return (
    <section className="grid grid-cols-1 gap-8 pb-12 md:grid-cols-12 md:items-end md:gap-10 md:pb-16">
      <div className="md:col-span-8">
        <p className="mb-3 font-mono text-xs text-[var(--ink-muted)]">
          {t("hero.role")}
        </p>
        <h1 className="mb-5 font-serif text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[var(--ink)]">
          {t("hero.name")}
        </h1>
        <p className="mb-8 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)]">
          {formatCodeSpans(t("hero.description"))}
        </p>

        <div className="flex flex-wrap gap-3">
          {localizedContacts.map((contact) => (
            <ContactButton
              key={contact.id}
              id={contact.id}
              label={t(contact.labelKey)}
              url={contact.url}
              isPrimary={contact.isPrimary}
            />
          ))}
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[var(--rule)] pt-5 text-sm md:col-span-4 md:grid-cols-1 md:border-l md:border-t-0 md:pl-7 md:pt-1">
        <div>
          <dt className="font-mono text-xs text-[var(--ink-muted)]">
            {t("hero.meta.location_label", "Location")}
          </dt>
          <dd className="mt-0.5 text-[var(--ink)]">
            {t("hero.meta.location_value", "Turin, Italy")}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-xs text-[var(--ink-muted)]">
            {t("hero.meta.education_label", "Degree")}
          </dt>
          <dd className="mt-0.5 text-[var(--ink)]">
            {t("hero.meta.education_value", "B.Sc. Computer Science, UniTO (2023-2026)")}
          </dd>
        </div>
        <div className="col-span-2 md:col-span-1">
          <dt className="font-mono text-xs text-[var(--ink-muted)]">
            {t("hero.meta.focus_label", "Focus")}
          </dt>
          <dd className="mt-0.5 text-[var(--ink)]">
            {t("hero.meta.focus_value", "Linux systems, telemetry, IPC, compilers")}
          </dd>
        </div>
      </dl>
    </section>
  );
}
