"use client";

import ExperienceTimeline from "@/components/ExperienceTimeline";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { X } from "lucide-react";
import { ExperienceItem } from "@/types/portfolio";

interface ExperienceSectionProps {
  experience?: ExperienceItem[];
}

export default function ExperienceSection({ experience }: ExperienceSectionProps) {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");

  const sanitizedQuery = searchQuery
    .slice(0, 100)
    .replace(/[\x00-\x1F\x7F]/g, "")
    .toLowerCase()
    .trim();

  const filteredExperience =
    experience?.filter((item) => {
      if (!sanitizedQuery) return true;

      const role = t(item.roleKey).toLowerCase();
      const company = t(item.companyKey).toLowerCase();
      const description = t(item.descriptionKey).toLowerCase();
      const technologies = item.technologies.map((tech) => tech.toLowerCase());

      return (
        role.includes(sanitizedQuery) ||
        company.includes(sanitizedQuery) ||
        description.includes(sanitizedQuery) ||
        technologies.some((tech) => tech.includes(sanitizedQuery))
      );
    }) ?? [];

  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t border-[var(--rule)] py-12 md:py-16"
    >
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="mb-2 font-mono text-xs text-[var(--ink-muted)] tabular-nums">
            02
          </p>
          <h2 className="mb-2 font-serif text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[var(--ink)]">
            {t("sections.experience.title")}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            {t("sections.experience.description")}
          </p>
        </div>

        <div className="w-full shrink-0 md:w-64 lg:w-72">
          <label
            htmlFor="experience-search"
            className="mb-1.5 block font-mono text-xs text-[var(--ink-muted)]"
          >
            {t("common.search_experience_label", "Filter experience")}
          </label>
          <div className="relative">
            <input
              id="experience-search"
              type="search"
              maxLength={100}
              className={`block min-h-[44px] w-full rounded-sm border border-[var(--border-strong)] bg-[var(--surface)] pl-3 text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)] ${
                searchQuery ? "pr-11" : "pr-3"
              }`}
              placeholder={t("common.search_placeholder")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 inline-flex h-full w-11 items-center justify-center text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
                aria-label={t("common.clear_search", "Clear search")}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {filteredExperience.length === 0 ? (
        <div className="rounded-sm border border-[var(--rule)] bg-[var(--surface)] px-5 py-8 text-sm">
          <p className="mb-4 text-[var(--ink)]">
            {t("experience.empty_state", "No experience entries match the current search query.")}
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="inline-flex min-h-[44px] items-center rounded-sm border border-[var(--border-strong)] bg-[var(--surface-muted)] px-4 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--bg)]"
          >
            {t("common.clear_search", "Clear search")}
          </button>
        </div>
      ) : (
        <ExperienceTimeline experience={filteredExperience} />
      )}
    </section>
  );
}
