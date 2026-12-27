"use client";

import { useTranslation } from "react-i18next";
import { formatCodeSpans } from "@/lib/formatText";
import { ProjectType } from "@/types/portfolio";

interface ProjectImplementationProps {
  project: ProjectType;
}

export default function ProjectImplementation({
  project,
}: ProjectImplementationProps) {
  const { t } = useTranslation();

  const rawImplementation = t(`projects.${project.id}.implementation`, {
    returnObjects: true,
    defaultValue: [],
  });

  const items = Array.isArray(rawImplementation) ? (rawImplementation as string[]) : [];

  if (items.length === 0) return null;

  return (
    <section className="py-8 first:pt-0">
      <h2 className="mb-4 font-serif text-2xl font-bold tracking-tight text-[var(--ink)]">
        {t("projects.details.implementation", "Implementation details")}
      </h2>
      <ul className="max-w-2xl list-disc space-y-3 pl-5 text-[15px] leading-relaxed text-[var(--ink)] marker:text-[var(--ink-muted)]">
        {items.map((item, idx) => (
          <li key={idx}>{formatCodeSpans(item)}</li>
        ))}
      </ul>
    </section>
  );
}
