"use client";

import ProjectCard, { ProjectArchiveRow } from "@/components/ProjectCard";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { X } from "lucide-react";
import { CollaborationType, OriginType, ProjectType } from "@/types/portfolio";
import { useResonance } from "@/lib/context/ResonanceContext";

interface ProjectsSectionProps {
  projects?: ProjectType[];
}

type OriginFilter = "all" | OriginType;
type CollaborationFilter = "all" | CollaborationType;

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [originFilter, setOriginFilter] = useState<OriginFilter>("all");
  const [collabFilter, setCollabFilter] = useState<CollaborationFilter>("all");
  const { selectedTech, clearResonance, matchesTech } = useResonance();

  const allProjects = projects ?? [];

  const sanitizedQuery = searchQuery
    .slice(0, 100)
    .replace(/[\x00-\x1F\x7F]/g, "")
    .toLowerCase()
    .trim();

  const filteredProjects = allProjects.filter((project) => {
    if (originFilter !== "all" && project.origin !== originFilter) {
      return false;
    }
    if (collabFilter !== "all" && project.collaboration !== collabFilter) {
      return false;
    }
    if (!sanitizedQuery) return true;

    const title = t(project.titleKey).toLowerCase();
    const description = t(project.descriptionKey).toLowerCase();
    const technologies = project.technologies.map((tech) => tech.toLowerCase());
    const category = (project.category || "").toLowerCase();
    const origin = (project.origin || "").toLowerCase();
    const collaboration = (project.collaboration || "").toLowerCase();

    return (
      title.includes(sanitizedQuery) ||
      description.includes(sanitizedQuery) ||
      technologies.some((tech) => tech.includes(sanitizedQuery)) ||
      category.includes(sanitizedQuery) ||
      origin.includes(sanitizedQuery) ||
      collaboration.includes(sanitizedQuery)
    );
  });

  const originCounts: Record<OriginFilter, number> = {
    all: allProjects.length,
    university: allProjects.filter((p) => p.origin === "university").length,
    personal: allProjects.filter((p) => p.origin === "personal").length,
    freelance: allProjects.filter((p) => p.origin === "freelance").length,
  };

  const featuredProjects = filteredProjects.filter((p) => p.category === "featured");
  const moreProjects = filteredProjects.filter((p) => p.category !== "featured");
  const matchingCount = allProjects.filter((p) => matchesTech(p.technologies)).length;
  const hasFacetFilter = originFilter !== "all" || collabFilter !== "all";

  const resetAllFilters = () => {
    setSearchQuery("");
    setOriginFilter("all");
    setCollabFilter("all");
    clearResonance();
  };

  const originOptions: OriginFilter[] = ["all", "university", "personal", "freelance"];
  const collabOptions: CollaborationFilter[] = ["all", "solo", "group"];

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-[var(--rule)] py-12 md:py-16"
    >
      <div className="mb-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="mb-2 font-mono text-xs tabular-nums text-[var(--ink-muted)]">
            01
          </p>
          <h2 className="mb-2 font-serif text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[var(--ink)]">
            {t("sections.projects.title")}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            {t("sections.projects.description")}
          </p>
        </div>

        <div className="w-full shrink-0 md:w-64 lg:w-72">
          <label
            htmlFor="project-search"
            className="mb-1.5 block font-mono text-xs text-[var(--ink-muted)]"
          >
            {t("common.search_projects_label", "Filter projects")}
          </label>
          <div className="relative">
            <input
              id="project-search"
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

      <div className="mb-8 flex flex-col gap-3 border-b border-[var(--rule)] pb-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label={t("projects.filters.origin_label", "Filter by origin")}
          className="flex flex-wrap gap-2"
        >
          {originOptions.map((option) => {
            const isSelected = originFilter === option;
            const label =
              option === "all"
                ? t("projects.filters.all", "All")
                : t(`projects.origins.${option}`, option);

            return (
              <button
                key={option}
                type="button"
                onClick={() => setOriginFilter(option)}
                aria-pressed={isSelected}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border px-3 text-xs font-medium transition-colors sm:min-h-[36px] ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-muted)]"
                }`}
              >
                <span>{label}</span>
                <span
                  className={`font-mono tabular-nums ${
                    isSelected ? "text-[var(--accent-ink)]" : "text-[var(--ink-muted)]"
                  }`}
                >
                  {originCounts[option]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label={t("projects.filters.collab_label", "Filter by team size")}
            className="flex flex-wrap gap-1.5"
          >
            {collabOptions.map((option) => {
              const isSelected = collabFilter === option;
              const label =
                option === "all"
                  ? t("projects.filters.any_team", "Any team")
                  : t(`projects.collaboration.${option}`, option);

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setCollabFilter(option)}
                  aria-pressed={isSelected}
                  className={`inline-flex min-h-[44px] items-center rounded-sm border px-3 text-xs font-medium transition-colors sm:min-h-[36px] ${
                    isSelected
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "border-[var(--rule)] bg-[var(--surface-muted)] text-[var(--ink)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs tabular-nums text-[var(--ink-muted)]">
            {filteredProjects.length}/{allProjects.length}
          </p>
        </div>
      </div>

      {selectedTech && (
        <div
          role="status"
          className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-sm border border-[var(--border-strong)] bg-[var(--surface-muted)] px-4 py-3"
        >
          <p className="text-sm text-[var(--ink)]">
            {t("projects.resonance_active", "Technology filter:")}{" "}
            <strong className="font-mono font-semibold text-[var(--accent)]">
              {selectedTech}
            </strong>{" "}
            <span className="text-[var(--ink-muted)]">
              ({matchingCount} {t("projects.resonance_count", "matching projects")})
            </span>
          </p>
          <button
            type="button"
            onClick={clearResonance}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--bg)] sm:min-h-[36px]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("projects.resonance_reset", "Clear filter")}</span>
          </button>
        </div>
      )}

      {filteredProjects.length === 0 ? (
        <div className="rounded-sm border border-[var(--rule)] bg-[var(--surface)] px-5 py-8 text-sm">
          <p className="mb-4 text-[var(--ink)]">
            {t("projects.empty_state", "No projects match the current filter.")}
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="inline-flex min-h-[44px] items-center rounded-sm border border-[var(--border-strong)] bg-[var(--surface-muted)] px-4 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--bg)]"
          >
            {t("common.reset_filters", "Reset filters")}
          </button>
        </div>
      ) : (
        <div className="space-y-12">
          {featuredProjects.length > 0 && (
            <div>
              {!hasFacetFilter && (
                <h3 className="mb-4 font-mono text-xs font-medium text-[var(--ink-muted)]">
                  {t("sections.projects.featured_heading", "Featured work")}
                </h3>
              )}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {featuredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    title={t(project.titleKey)}
                    description={t(project.descriptionKey)}
                    url={project.url}
                    repo={project.repo}
                    slug={project.slug}
                    duration={project.durationKey ? t(project.durationKey) : undefined}
                    technologies={project.technologies}
                    origin={project.origin}
                    collaboration={project.collaboration}
                    isPrivateRepo={project.isPrivateRepo}
                  />
                ))}
              </div>
            </div>
          )}

          {moreProjects.length > 0 && (
            <div>
              {!hasFacetFilter && (
                <h3 className="mb-2 font-mono text-xs font-medium text-[var(--ink-muted)]">
                  {t("sections.projects.archive_heading", "More projects")}
                </h3>
              )}
              <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
                {moreProjects.map((project) => (
                  <ProjectArchiveRow
                    key={project.id}
                    title={t(project.titleKey)}
                    description={t(project.descriptionKey)}
                    url={project.url}
                    repo={project.repo}
                    slug={project.slug}
                    duration={project.durationKey ? t(project.durationKey) : undefined}
                    technologies={project.technologies}
                    origin={project.origin}
                    collaboration={project.collaboration}
                    isPrivateRepo={project.isPrivateRepo}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
