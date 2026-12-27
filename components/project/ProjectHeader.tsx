"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { formatCodeSpans } from "@/lib/formatText";
import { ProjectType } from "@/types/portfolio";

interface ProjectHeaderProps {
  project: ProjectType;
}

export default function ProjectHeader({ project }: ProjectHeaderProps) {
  const { t } = useTranslation();

  const metaParts: string[] = [];
  if (project.origin) {
    metaParts.push(t(`projects.origins.${project.origin}`, project.origin));
  }
  if (project.collaboration) {
    metaParts.push(
      t(`projects.collaboration.${project.collaboration}`, project.collaboration)
    );
  }
  if (project.durationKey) {
    metaParts.push(t(project.durationKey));
  }

  return (
    <header className="mb-10 space-y-5">
      <Link
        href="/#projects"
        className="inline-flex min-h-[44px] items-center font-mono text-xs text-[var(--ink-muted)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline sm:min-h-0"
      >
        {t("common.back_to_portfolio", "All projects")}
      </Link>

      {project.coverImage && (
        <div className="overflow-hidden rounded-sm border border-[var(--rule)]">
          <Image
            src={project.coverImage}
            alt={t(project.titleKey)}
            width={1200}
            height={600}
            priority
            unoptimized
            className="h-auto w-full object-cover"
          />
        </div>
      )}

      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[var(--ink-muted)]">
        {metaParts.map((part, idx) => (
          <span key={idx} className="whitespace-nowrap">
            {idx > 0 && (
              <span aria-hidden="true" className="mr-2">
                ·
              </span>
            )}
            {part}
          </span>
        ))}
      </p>

      <h1 className="max-w-4xl text-balance font-serif text-[clamp(2rem,4.5vw,3rem)] font-bold leading-[1.12] tracking-tight text-[var(--ink)]">
        {t(project.titleKey)}
      </h1>

      <p className="max-w-3xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
        {formatCodeSpans(t(project.descriptionKey))}
      </p>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        {project.repo && !project.isPrivateRepo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[var(--accent)] bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:border-[var(--accent-hover)] hover:bg-[var(--accent-hover)]"
          >
            {t("common.github_repo", "GitHub repository")}
          </a>
        )}
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-[44px] items-center justify-center rounded-sm border px-5 py-2.5 text-sm font-semibold transition-colors ${
              project.repo && !project.isPrivateRepo
                ? "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-muted)]"
                : "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)] hover:border-[var(--accent-hover)] hover:bg-[var(--accent-hover)]"
            }`}
          >
            {t("common.live_demo", "Live site")}
          </a>
        )}
        {!project.isPrivateRepo &&
          project.customLinks?.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)]"
            >
              {t(link.labelKey)}
            </a>
          ))}
        {project.isPrivateRepo && (
          <span className="inline-flex min-h-[44px] items-center rounded-sm border border-[var(--rule)] bg-[var(--surface-muted)] px-4 font-mono text-xs text-[var(--ink-muted)]">
            {t("common.private_repo_detail", "Private repository (source available on request)")}
          </span>
        )}
      </div>
    </header>
  );
}
