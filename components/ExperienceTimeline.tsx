"use client";

import { useTranslation } from "react-i18next";
import { formatCodeSpans } from "@/lib/formatText";
import { useResonance, isTechMatch } from "@/lib/context/ResonanceContext";

interface ExperienceTimelineProps {
  experience?: Array<{
    id: string;
    roleKey: string;
    companyKey: string;
    periodKey: string;
    descriptionKey: string;
    technologies: string[];
  }>;
}

export default function ExperienceTimeline({ experience }: ExperienceTimelineProps) {
  const { t } = useTranslation();
  const { activeTech, selectedTech, setHoveredTech, toggleSelectedTech, matchesTech } =
    useResonance();

  if (!experience || experience.length === 0) {
    return null;
  }

  const isAnyTechActive = activeTech !== null;

  return (
    <ol className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
      {experience.map((job) => {
        const hasMatch = matchesTech(job.technologies);
        const isDimmed = isAnyTechActive && !hasMatch;
        const isHighlighted = isAnyTechActive && hasMatch;

        return (
          <li
            key={job.id}
            className={`grid grid-cols-1 gap-3 py-6 transition-opacity md:grid-cols-12 md:gap-6 ${
              isDimmed ? "opacity-45" : "opacity-100"
            }`}
          >
            <time className="font-mono text-xs tabular-nums text-[var(--ink-muted)] md:col-span-3 md:pt-1">
              {t(job.periodKey)}
            </time>

            <div className="min-w-0 md:col-span-9">
              <h3
                className={`font-serif text-xl font-bold leading-snug ${
                  isHighlighted ? "text-[var(--accent)]" : "text-[var(--ink)]"
                }`}
              >
                {t(job.roleKey)}
              </h3>
              <p className="mt-1 text-sm font-medium text-[var(--ink-muted)]">
                {t(job.companyKey)}
              </p>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink)]">
                {formatCodeSpans(t(job.descriptionKey))}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {job.technologies.map((tech) => {
                  const isThisPillMatch = isTechMatch(tech, activeTech || "");
                  const isPinned = selectedTech !== null && isTechMatch(tech, selectedTech);

                  return (
                    <button
                      key={tech}
                      type="button"
                      onClick={() => toggleSelectedTech(tech)}
                      onMouseEnter={() => setHoveredTech(tech)}
                      onMouseLeave={() => setHoveredTech(null)}
                      aria-pressed={isPinned}
                      className={`min-h-[32px] rounded-sm border px-2 py-1 font-mono text-xs transition-colors ${
                        isThisPillMatch || isPinned
                          ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                          : "border-[var(--rule)] bg-[var(--surface-muted)] text-[var(--ink)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      {tech}
                    </button>
                  );
                })}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
