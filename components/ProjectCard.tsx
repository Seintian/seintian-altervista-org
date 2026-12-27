"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { formatCodeSpans } from "@/lib/formatText";
import { useResonance, isTechMatch } from "@/lib/context/ResonanceContext";
import { CollaborationType, OriginType } from "@/types/portfolio";

interface ProjectItemProps {
  title: string;
  description: string;
  url?: string;
  repo?: string;
  slug?: string;
  duration?: string;
  technologies: string[];
  origin?: OriginType;
  collaboration?: CollaborationType;
  isPrivateRepo?: boolean;
}

function TechFilterTag({ tech }: { tech: string }) {
  const { activeTech, selectedTech, setHoveredTech, toggleSelectedTech } = useResonance();
  const isActive = isTechMatch(tech, activeTech || "");
  const isPinned = selectedTech !== null && isTechMatch(tech, selectedTech);

  return (
    <button
      type="button"
      onClick={() => toggleSelectedTech(tech)}
      onMouseEnter={() => setHoveredTech(tech)}
      onMouseLeave={() => setHoveredTech(null)}
      aria-pressed={isPinned}
      className={`min-h-[32px] rounded-sm border px-2 py-1 font-mono text-xs transition-colors ${
        isActive || isPinned
          ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
          : "border-[var(--rule)] bg-[var(--surface-muted)] text-[var(--ink)] hover:border-[var(--border-strong)]"
      }`}
    >
      {tech}
    </button>
  );
}

export default function ProjectCard({
  title,
  description,
  url,
  repo,
  slug,
  duration,
  technologies,
  origin,
  collaboration,
  isPrivateRepo,
}: ProjectItemProps) {
  const projectSlug = slug || repo?.split("/").pop();
  const { t } = useTranslation();
  const { activeTech, matchesTech } = useResonance();

  const hasFilterMatch = matchesTech(technologies);
  const isAnyTechActive = activeTech !== null;
  const isDimmed = isAnyTechActive && !hasFilterMatch;
  const isHighlighted = isAnyTechActive && hasFilterMatch;

  const metaItems: string[] = [];
  if (origin) metaItems.push(t(`projects.origins.${origin}`, origin));
  if (collaboration) metaItems.push(t(`projects.collaboration.${collaboration}`, collaboration));

  return (
    <article
      className={`flex h-full flex-col rounded-md border bg-[var(--surface)] p-5 shadow-[var(--card-shadow)] transition-colors sm:p-6 ${
        isHighlighted
          ? "border-[var(--accent)]"
          : isDimmed
            ? "border-[var(--rule)] opacity-45"
            : "border-[var(--rule)] hover:border-[var(--border-strong)]"
      }`}
    >
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs text-[var(--ink-muted)]">
        <span>{metaItems.join(" · ")}</span>
        {duration && <span className="tabular-nums">{duration}</span>}
      </div>

      <h4 className="mb-2.5 text-balance font-serif text-xl font-bold leading-snug text-[var(--ink)]">
        {projectSlug ? (
          <Link
            href={`/${projectSlug}`}
            className="underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
          >
            {title}
          </Link>
        ) : (
          title
        )}
      </h4>

      <p className="mb-5 grow text-sm leading-relaxed text-[var(--ink-muted)]">
        {formatCodeSpans(description)}
      </p>

      <div className="mb-5 flex flex-wrap gap-1.5">
        {technologies.map((tech) => (
          <TechFilterTag key={tech} tech={tech} />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--rule)] pt-3.5 text-sm">
        {projectSlug && (
          <Link
            href={`/${projectSlug}`}
            className="inline-flex min-h-[36px] items-center font-semibold text-[var(--accent)] underline-offset-4 transition-colors hover:text-[var(--accent-hover)] hover:underline"
          >
            {t("common.read_notes", "Read project notes")}
          </Link>
        )}
        {repo && !isPrivateRepo && (
          <a
            href={repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center text-[var(--ink-muted)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:underline"
          >
            {t("common.source_code", "Source")}
          </a>
        )}
        {isPrivateRepo && (
          <span className="inline-flex min-h-[36px] items-center font-mono text-xs text-[var(--ink-muted)]">
            {t("common.private_repo", "Private repo")}
          </span>
        )}
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center text-[var(--ink-muted)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:underline"
          >
            {t("common.live_demo", "Live site")}
          </a>
        )}
      </div>
    </article>
  );
}

export function ProjectArchiveRow({
  title,
  description,
  url,
  repo,
  slug,
  duration,
  technologies,
  origin,
  collaboration,
  isPrivateRepo,
}: ProjectItemProps) {
  const projectSlug = slug || repo?.split("/").pop();
  const { t } = useTranslation();
  const { activeTech, matchesTech } = useResonance();

  const hasFilterMatch = matchesTech(technologies);
  const isAnyTechActive = activeTech !== null;
  const isDimmed = isAnyTechActive && !hasFilterMatch;
  const isHighlighted = isAnyTechActive && hasFilterMatch;

  const metaItems: string[] = [];
  if (origin) metaItems.push(t(`projects.origins.${origin}`, origin));
  if (collaboration) metaItems.push(t(`projects.collaboration.${collaboration}`, collaboration));

  return (
    <article
      className={`grid grid-cols-1 gap-4 py-5 transition-opacity md:grid-cols-12 md:gap-6 ${
        isDimmed ? "opacity-45" : "opacity-100"
      }`}
    >
      <div className="flex flex-row flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-xs text-[var(--ink-muted)] md:col-span-3 md:flex-col md:gap-1">
        {duration && <span className="tabular-nums">{duration}</span>}
        {metaItems.length > 0 && <span>{metaItems.join(" · ")}</span>}
      </div>

      <div className="min-w-0 md:col-span-9">
        <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h4
            className={`font-serif text-lg font-bold leading-snug ${
              isHighlighted ? "text-[var(--accent)]" : "text-[var(--ink)]"
            }`}
          >
            {projectSlug ? (
              <Link
                href={`/${projectSlug}`}
                className="underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
              >
                {title}
              </Link>
            ) : (
              title
            )}
          </h4>
          <div className="flex shrink-0 items-center gap-4 text-xs">
            {repo && !isPrivateRepo && (
              <a
                href={repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[32px] items-center text-[var(--ink-muted)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:underline"
              >
                {t("common.source_code", "Source")}
              </a>
            )}
            {isPrivateRepo && (
              <span className="inline-flex min-h-[32px] items-center font-mono text-[var(--ink-muted)]">
                {t("common.private_repo", "Private repo")}
              </span>
            )}
            {url && (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[32px] items-center text-[var(--ink-muted)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:underline"
              >
                {t("common.live_demo", "Live site")}
              </a>
            )}
          </div>
        </div>

        <p className="mb-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)]">
          {formatCodeSpans(description)}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {technologies.map((tech) => (
            <TechFilterTag key={tech} tech={tech} />
          ))}
        </div>
      </div>
    </article>
  );
}
