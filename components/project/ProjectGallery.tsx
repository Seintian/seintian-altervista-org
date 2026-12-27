"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { X } from "lucide-react";
import { formatCodeSpans } from "@/lib/formatText";
import { ProjectScreenshot } from "@/types/portfolio";

interface ProjectGalleryProps {
  screenshots?: ProjectScreenshot[];
  heading?: string;
  compact?: boolean;
}

export default function ProjectGallery({
  screenshots,
  heading,
  compact = false,
}: ProjectGalleryProps) {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [activeShot, setActiveShot] = useState<ProjectScreenshot | null>(null);

  if (!screenshots || screenshots.length === 0) return null;

  const openLightbox = (shot: ProjectScreenshot, btn: HTMLButtonElement) => {
    triggerRef.current = btn;
    setActiveShot(shot);
    dialogRef.current?.showModal();
  };

  const handleClose = () => {
    dialogRef.current?.close();
  };

  const handleDialogClose = () => {
    setActiveShot(null);
    triggerRef.current?.focus();
  };

  const gridClass =
    screenshots.length === 1
      ? "grid grid-cols-1 gap-5"
      : "grid grid-cols-1 items-start gap-5 sm:grid-cols-2";

  return (
    <section className={compact ? "mt-5" : "py-8 first:pt-0"}>
      {!compact && (
        <h2 className="mb-4 font-serif text-2xl font-bold tracking-tight text-[var(--ink)]">
          {heading || t("projects.details.screenshots", "Captured output & interface")}
        </h2>
      )}

      <div className={gridClass}>
        {screenshots.map((shot) => {
          const alt = t(shot.altKey);
          const caption = t(shot.captionKey);

          return (
            <figure
              key={shot.src}
              className="overflow-hidden rounded-md border border-[var(--rule)] bg-[var(--surface)]"
            >
              <button
                type="button"
                onClick={(e) => openLightbox(shot, e.currentTarget)}
                aria-label={`${t("projects.details.enlarge_screenshot", "Enlarge screenshot")}: ${alt}`}
                className="block w-full bg-[var(--surface-muted)] text-left transition-opacity hover:opacity-95 focus-visible:outline-offset-[-2px]"
              >
                <Image
                  src={shot.src}
                  alt={alt}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  unoptimized
                  className="block h-auto w-full object-contain"
                />
              </button>
              <figcaption className="border-t border-[var(--rule)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                {formatCodeSpans(caption)}
              </figcaption>
            </figure>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        onClose={handleDialogClose}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            handleClose();
          }
        }}
        aria-label={activeShot ? t(activeShot.altKey) : t("projects.details.screenshots", "Captured output & interface")}
        className="m-auto max-h-[92vh] w-[min(94vw,1280px)] max-w-none overflow-auto rounded-md border border-[var(--border-strong)] bg-[var(--surface)] p-0 text-[var(--ink)] backdrop:bg-black/75"
      >
        {activeShot && (
          <div>
            <div className="flex items-start justify-between gap-4 border-b border-[var(--rule)] px-4 py-3">
              <p className="text-sm leading-snug text-[var(--ink)]">
                {formatCodeSpans(t(activeShot.captionKey))}
              </p>
              <button
                type="button"
                onClick={handleClose}
                aria-label={t("common.close", "Close")}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-[var(--surface-muted)] p-3 sm:p-4">
              <Image
                src={activeShot.src}
                alt={t(activeShot.altKey)}
                width={activeShot.width}
                height={activeShot.height}
                unoptimized
                className="mx-auto block h-auto max-h-[78vh] w-auto max-w-full object-contain"
              />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
