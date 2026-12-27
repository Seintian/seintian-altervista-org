"use client";

import { useTranslation } from "react-i18next";
import { formatCodeSpans } from "@/lib/formatText";
import { ProjectType } from "@/types/portfolio";

interface ProjectFeaturesProps {
  project: ProjectType;
}

export default function ProjectFeatures({ project }: ProjectFeaturesProps) {
  const { t } = useTranslation();

  const rawFeatures = t(`projects.${project.id}.features`, {
    returnObjects: true,
    defaultValue: [],
  });

  const features = Array.isArray(rawFeatures) ? (rawFeatures as string[]) : [];

  if (features.length === 0) return null;

  return (
    <section className="py-8 first:pt-0">
      <h2 className="mb-4 font-serif text-2xl font-bold tracking-tight text-[var(--ink)]">
        {t("projects.details.features", "Key features")}
      </h2>
      <ul className="max-w-2xl list-disc space-y-3 pl-5 text-[15px] leading-relaxed text-[var(--ink)] marker:text-[var(--ink-muted)]">
        {features.map((feature, idx) => (
          <li key={idx}>{formatCodeSpans(feature)}</li>
        ))}
      </ul>
    </section>
  );
}
