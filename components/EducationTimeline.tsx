"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { formatCodeSpans } from "@/lib/formatText";
import { EducationItem } from "@/types/portfolio";

interface EducationTimelineProps {
  education?: EducationItem[];
  certifications?: string[];
}

export default function EducationTimeline({
  education,
  certifications,
}: EducationTimelineProps) {
  const { t } = useTranslation();

  if (!education) {
    return null;
  }

  return (
    <div className="space-y-10">
      <ol className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
        {education.map((edu) => (
          <li
            key={edu.id}
            className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:gap-6"
          >
            <time className="font-mono text-xs tabular-nums text-[var(--ink-muted)] md:col-span-3 md:pt-1">
              {t(edu.periodKey)}
            </time>

            <div className="min-w-0 md:col-span-9">
              <h3 className="font-serif text-xl font-bold leading-snug text-[var(--ink)]">
                {t(edu.degreeKey)}
              </h3>
              <p className="mt-1 text-sm font-medium text-[var(--ink-muted)]">
                {t(edu.schoolKey)} · {t(edu.locationKey)}
              </p>

              {edu.thesisKey && (
                <div className="mt-5 border-l-2 border-[var(--accent)] pl-4">
                  <p className="font-mono text-xs text-[var(--ink-muted)]">
                    {t("common.thesis", "Bachelor's thesis")}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--ink)] sm:text-base">
                    {t(edu.thesisKey)}
                  </p>
                  {edu.descriptionKey && (
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)]">
                      {formatCodeSpans(t(edu.descriptionKey))}
                    </p>
                  )}
                  <Link
                    href="/yatal"
                    className="mt-3 inline-flex min-h-[36px] items-center text-sm font-semibold text-[var(--accent)] underline-offset-4 transition-colors hover:text-[var(--accent-hover)] hover:underline"
                  >
                    {t("common.read_yatal_notes", "Read YATAL project notes")}
                  </Link>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>

      {certifications && certifications.length > 0 && (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-6">
          <h3 className="font-mono text-xs font-medium text-[var(--ink-muted)] md:col-span-3 md:pt-1">
            {t("common.certifications")}
          </h3>
          <ul className="divide-y divide-[var(--rule)] border-y border-[var(--rule)] md:col-span-9">
            {certifications.map((certKey, idx) => (
              <li
                key={idx}
                className="py-3 text-sm leading-relaxed text-[var(--ink)]"
              >
                {formatCodeSpans(t(certKey))}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
