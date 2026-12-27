"use client";

import { useTranslation } from "react-i18next";
import { formatCodeSpans } from "@/lib/formatText";
import { ProjectType } from "@/types/portfolio";

interface ProjectOverviewProps {
  project: ProjectType;
}

export default function ProjectOverview({ project }: ProjectOverviewProps) {
  const { t } = useTranslation();

  const overviewText = t(`projects.${project.id}.longDescription`, {
    defaultValue: t(project.descriptionKey),
  });

  return (
    <section className="py-8 first:pt-0">
      <h2 className="mb-3 font-serif text-2xl font-bold tracking-tight text-[var(--ink)]">
        {t("projects.details.overview", "Overview")}
      </h2>
      <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--ink)]">
        {formatCodeSpans(overviewText)}
      </p>
    </section>
  );
}
