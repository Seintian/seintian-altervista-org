"use client";

import { useTranslation } from "react-i18next";
import { SkillsMatrix as SkillsMatrixType, SkillTier } from "@/types/portfolio";
import { useResonance, isTechMatch } from "@/lib/context/ResonanceContext";

interface SkillsMatrixProps {
  skills?: SkillsMatrixType;
}

const TIER_ABBR: Record<SkillTier, string> = {
  advanced: "3/3",
  proficient: "2/3",
  familiar: "1/3",
};

function getTier(level: number): SkillTier {
  if (level > 70) return "advanced";
  if (level > 50) return "proficient";
  return "familiar";
}

export default function SkillsMatrix({ skills }: SkillsMatrixProps) {
  const { t } = useTranslation();
  const { activeTech, selectedTech, setHoveredTech, toggleSelectedTech } = useResonance();

  if (!skills) return null;

  const categories = Object.keys(skills) as Array<keyof SkillsMatrixType>;

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-[var(--rule)] py-12 md:py-16"
    >
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="mb-2 font-mono text-xs text-[var(--ink-muted)] tabular-nums">
            03
          </p>
          <h2 className="mb-2 font-serif text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[var(--ink)]">
            {t("sections.skills.title")}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            {t("sections.skills.description")}
          </p>
        </div>

        <p className="font-mono text-xs text-[var(--ink-muted)]">
          3/3 {t("sections.skills.tiers.advanced")} · 2/3{" "}
          {t("sections.skills.tiers.proficient")} · 1/3{" "}
          {t("sections.skills.tiers.familiar")}
        </p>
      </div>

      <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
        {categories.map((category) => {
          const categorySkills = skills[category].filter((skill) => skill.level > 30);

          return (
            <div
              key={category}
              className="grid grid-cols-1 gap-4 py-5 md:grid-cols-12 md:items-baseline md:gap-6"
            >
              <h3 className="font-mono text-xs font-medium text-[var(--ink-muted)] md:col-span-3">
                {t(`sections.skills.categories.${category}`)}
              </h3>

              <div className="flex flex-wrap gap-2 md:col-span-9">
                {categorySkills.map((skill) => {
                  const tier = getTier(skill.level);
                  const isMatch =
                    isTechMatch(skill.name, activeTech || "") ||
                    isTechMatch(skill.id, activeTech || "");
                  const isPinned =
                    selectedTech !== null &&
                    (isTechMatch(skill.name, selectedTech) ||
                      isTechMatch(skill.id, selectedTech));

                  return (
                    <button
                      key={skill.id}
                      type="button"
                      onClick={() => toggleSelectedTech(skill.name)}
                      onMouseEnter={() => setHoveredTech(skill.name)}
                      onMouseLeave={() => setHoveredTech(null)}
                      aria-pressed={isPinned}
                      title={`${t(`sections.skills.tiers.${tier}`)} - ${t("common.click_to_filter", "Click to highlight matching projects and experience")}`}
                      className={`inline-flex min-h-[38px] items-center gap-2 rounded-sm border px-3 py-1.5 text-sm transition-colors ${
                        isMatch || isPinned
                          ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                          : "border-[var(--rule)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)]"
                      }`}
                    >
                      <span className={tier === "advanced" ? "font-semibold" : "font-normal"}>
                        {t(`sections.skills.items.${skill.id}`, skill.name)}
                      </span>
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isMatch || isPinned
                            ? "text-[var(--accent-ink)]"
                            : "text-[var(--ink-muted)]"
                        }`}
                      >
                        {TIER_ABBR[tier]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
