"use client";

import { useTranslation } from "react-i18next";
import { formatCodeSpans } from "@/lib/formatText";
import { ProjectType } from "@/types/portfolio";
import ProjectGallery from "@/components/project/ProjectGallery";

interface ProjectSubprojectsProps {
  project: ProjectType;
}

export default function ProjectSubprojects({ project }: ProjectSubprojectsProps) {
  const { t } = useTranslation();
  const subprojects = project.subprojects;

  if (!subprojects || subprojects.length === 0) return null;

  return (
    <section className="py-8 first:pt-0">
      <h2 className="mb-4 font-serif text-2xl font-bold tracking-tight text-[var(--ink)]">
        {t("projects.details.subprojects", "Included sub-projects")}
      </h2>

      <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
        {subprojects.map((sub, idx) => {
          const metaParts: string[] = [];
          if (sub.collaboration) {
            metaParts.push(
              t(`projects.collaboration.${sub.collaboration}`, sub.collaboration)
            );
          }
          if (sub.durationKey) {
            metaParts.push(t(sub.durationKey));
          }

          return (
            <article key={sub.id} className="py-6">
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs text-[var(--ink-muted)]">
                <span className="tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                {metaParts.length > 0 && (
                  <span className="tabular-nums">{metaParts.join(" · ")}</span>
                )}
              </div>

              <h3 className="mb-2 font-serif text-xl font-bold leading-snug text-[var(--ink)]">
                {t(sub.titleKey)}
              </h3>

              <p className="mb-4 max-w-2xl text-[15px] leading-relaxed text-[var(--ink)]">
                {formatCodeSpans(t(sub.descriptionKey))}
              </p>

              <ul className="mb-4 flex flex-wrap gap-1.5">
                {sub.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-sm border border-[var(--rule)] bg-[var(--surface-muted)] px-2 py-1 font-mono text-xs text-[var(--ink)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <a
                  href={sub.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center font-semibold text-[var(--accent)] underline-offset-4 transition-colors hover:text-[var(--accent-hover)] hover:underline sm:min-h-[36px]"
                >
                  {t("common.github_repo", "GitHub repository")}
                </a>
                {sub.url && (
                  <a
                    href={sub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[var(--ink-muted)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:underline sm:min-h-[36px]"
                  >
                    {t("common.live_demo", "Live site")}
                  </a>
                )}
                {sub.customLinks?.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[var(--ink-muted)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:underline sm:min-h-[36px]"
                  >
                    {t(link.labelKey)}
                  </a>
                ))}
              </div>
              <ProjectGallery screenshots={sub.screenshots} compact />
            </article>
          );
        })}
      </div>
    </section>
  );
}
