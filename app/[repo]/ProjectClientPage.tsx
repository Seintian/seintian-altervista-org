"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ProjectType } from "@/types/portfolio";
import ProjectHeader from "@/components/project/ProjectHeader";
import ProjectOverview from "@/components/project/ProjectOverview";
import ProjectGallery from "@/components/project/ProjectGallery";
import ProjectSubprojects from "@/components/project/ProjectSubprojects";
import ProjectFeatures from "@/components/project/ProjectFeatures";
import ProjectTheory from "@/components/project/ProjectTheory";
import ProjectImplementation from "@/components/project/ProjectImplementation";
import ProjectSidebar from "@/components/project/ProjectSidebar";

interface NavRef {
  slug: string;
  titleKey: string;
}

export default function ProjectClientPage({
  project,
  prev,
  next,
}: {
  project: ProjectType;
  prev?: NavRef;
  next?: NavRef;
}) {
  const { t } = useTranslation();

  return (
    <main id="main-content" className="mx-auto max-w-5xl px-5 py-10 sm:px-6 md:py-16">
      <ProjectHeader project={project} />

      <div className="grid grid-cols-1 gap-10 border-t border-[var(--rule)] pt-10 lg:grid-cols-12 lg:gap-12">
        <div className="divide-y divide-[var(--rule)] lg:col-span-8">
          <ProjectOverview project={project} />
          <ProjectGallery screenshots={project.screenshots} />
          <ProjectSubprojects project={project} />
          <ProjectFeatures project={project} />
          <ProjectTheory project={project} />
          <ProjectImplementation project={project} />
        </div>

        <div className="lg:col-span-4">
          <ProjectSidebar project={project} />
        </div>
      </div>

      {(prev || next) && (
        <nav
          aria-label={t("projects.details.adjacent_nav", "Adjacent projects")}
          className="mt-14 grid grid-cols-1 gap-6 border-t border-[var(--rule)] pt-8 sm:grid-cols-2"
        >
          <div>
            {prev && (
              <Link
                href={`/${prev.slug}`}
                className="group inline-flex min-h-[44px] flex-col justify-center"
              >
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  {t("projects.details.previous", "Previous project")}
                </span>
                <span className="mt-1 font-serif text-lg font-bold text-[var(--ink)] underline-offset-4 transition-colors group-hover:text-[var(--accent)] group-hover:underline">
                  {t(prev.titleKey)}
                </span>
              </Link>
            )}
          </div>
          <div className="sm:text-right">
            {next && (
              <Link
                href={`/${next.slug}`}
                className="group inline-flex min-h-[44px] flex-col justify-center sm:items-end"
              >
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  {t("projects.details.next", "Next project")}
                </span>
                <span className="mt-1 font-serif text-lg font-bold text-[var(--ink)] underline-offset-4 transition-colors group-hover:text-[var(--accent)] group-hover:underline">
                  {t(next.titleKey)}
                </span>
              </Link>
            )}
          </div>
        </nav>
      )}
    </main>
  );
}
