"use client";

import { useTranslation } from "react-i18next";
import { formatCodeSpans } from "@/lib/formatText";
import { ProjectType } from "@/types/portfolio";

interface ProjectTheoryProps {
  project: ProjectType;
}

export default function ProjectTheory({ project }: ProjectTheoryProps) {
  const { t } = useTranslation();

  const rawTheory = t(`projects.${project.id}.theory`, {
    returnObjects: true,
    defaultValue: [],
  });

  const theory = Array.isArray(rawTheory) ? (rawTheory as string[]) : [];

  if (theory.length === 0) return null;

  return (
    <section className="py-8 first:pt-0">
      <h2 className="mb-4 font-serif text-2xl font-bold tracking-tight text-[var(--ink)]">
        {t("projects.details.theory", "Theory and foundations")}
      </h2>
      <ul className="max-w-2xl list-disc space-y-3 pl-5 text-[15px] leading-relaxed text-[var(--ink)] marker:text-[var(--ink-muted)]">
        {theory.map((item, idx) => (
          <li key={idx}>{formatCodeSpans(item)}</li>
        ))}
      </ul>
    </section>
  );
}
