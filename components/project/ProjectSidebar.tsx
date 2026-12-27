"use client";

import { useTranslation } from "react-i18next";
import { ProjectType } from "@/types/portfolio";

interface ProjectSidebarProps {
  project: ProjectType;
}

export default function ProjectSidebar({ project }: ProjectSidebarProps) {
  const { t } = useTranslation();

  return (
    <aside className="lg:sticky lg:top-24 lg:border-l lg:border-[var(--rule)] lg:pl-8">
      <dl className="divide-y divide-[var(--rule)] border-y border-[var(--rule)] text-sm">
        <div className="py-4">
          <dt className="font-mono text-xs text-[var(--ink-muted)]">
            {t("projects.details.type", "Category")}
          </dt>
          <dd className="mt-1 font-medium text-[var(--ink)]">
            {t(`projects.categories.${project.category}`, project.category.replace("-", " "))}
          </dd>
        </div>

        {project.collaboration && (
          <div className="py-4">
            <dt className="font-mono text-xs text-[var(--ink-muted)]">
              {t("projects.details.collaboration", "Team")}
            </dt>
            <dd className="mt-1 font-medium text-[var(--ink)]">
              {t(`projects.collaboration.${project.collaboration}`, project.collaboration)}
            </dd>
          </div>
        )}

        {project.roleKey && (
          <div className="py-4">
            <dt className="font-mono text-xs text-[var(--ink-muted)]">
              {t("projects.details.role", "Role")}
            </dt>
            <dd className="mt-1 font-medium text-[var(--ink)]">{t(project.roleKey)}</dd>
          </div>
        )}

        {project.durationKey && (
          <div className="py-4">
            <dt className="font-mono text-xs text-[var(--ink-muted)]">
              {t("projects.details.duration", "Timeline")}
            </dt>
            <dd className="mt-1 font-mono text-xs tabular-nums text-[var(--ink)]">
              {t(project.durationKey)}
            </dd>
          </div>
        )}

        <div className="py-4">
          <dt className="mb-2.5 font-mono text-xs text-[var(--ink-muted)]">
            {t("projects.details.technologies", "Technologies")}
          </dt>
          <dd>
            <ul className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-sm border border-[var(--rule)] bg-[var(--surface-muted)] px-2 py-1 font-mono text-xs text-[var(--ink)]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
    </aside>
  );
}
