import EducationTimeline from "@/components/EducationTimeline";
import { useTranslation } from "react-i18next";
import { EducationItem } from "@/types/portfolio";

interface EducationSectionProps {
  education?: EducationItem[];
  certifications?: string[];
}

export default function EducationSection({ education, certifications }: EducationSectionProps) {
  const { t } = useTranslation();

  return (
    <section
      id="education"
      className="scroll-mt-20 border-t border-[var(--rule)] py-12 md:py-16"
    >
      <div className="mb-8 max-w-2xl">
        <p className="mb-2 font-mono text-xs text-[var(--ink-muted)] tabular-nums">
          04
        </p>
        <h2 className="mb-2 font-serif text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[var(--ink)]">
          {t("sections.education.title")}
        </h2>
        <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
          {t("sections.education.description")}
        </p>
      </div>

      <EducationTimeline education={education} certifications={certifications} />
    </section>
  );
}
