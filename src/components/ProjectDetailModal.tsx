import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Lock, X, ZoomIn, ZoomOut } from "lucide-react";
import type { PortfolioProject } from "../data/projects";
import type { Lang } from "../data/types";
import type { UiCopy } from "../data/uiCopy";
import { lockScroll, unlockScroll } from "../lib/motion";
import { CompanyWatermark } from "./CompanyWatermark";

interface ProjectDetailModalProps {
  project: PortfolioProject | null;
  lang: Lang;
  copy: UiCopy;
  onClose: () => void;
}

export function ProjectDetailModal({ project, lang, copy, onClose }: ProjectDetailModalProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setSlideIdx(0);
    setZoomed(false);
  }, [project]);

  const total = project?.slides.length ?? 0;

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setZoomed(false);
    setSlideIdx((cur) => (cur - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setZoomed(false);
    setSlideIdx((cur) => (cur + 1) % total);
  }, [total]);

  useEffect(() => {
    if (!project) return;
    const prevFocused = document.activeElement as HTMLElement | null;
    lockScroll();
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        goPrev();
      } else if (e.key === "ArrowRight") {
        goNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      unlockScroll();
      prevFocused?.focus();
    };
  }, [project, onClose, goPrev, goNext]);

  if (!project) return null;

  const isInternal = project.visibility === "internal-enterprise";
  const currentSlide = project.slides[slideIdx] ?? project.slides[0];

  return (
    <div
      className="lightbox-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      onClick={onClose}
    >
      <div
        className="lightbox-dialog flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden border-2 border-[var(--ink-border)] bg-[var(--surface-paper)] shadow-[8px_8px_0_var(--ink-shadow)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-4 py-3 sm:px-6">
          <div className="flex min-w-0 flex-wrap items-center gap-2.5">
            <span className="border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] px-2 py-0.5 font-mono text-[11px] font-extrabold text-white">
              {project.badgeLabel}
            </span>
            <h2
              id="project-detail-title"
              className="truncate text-lg font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-xl"
            >
              {project.title}
            </h2>
            <span className="font-mono text-xs font-bold tabular-nums text-[var(--ink-muted)]">
              {project.period}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? copy.projects.modal.zoomOut : copy.projects.modal.zoomIn}
              className="manga-spring-btn inline-flex h-10 items-center gap-1.5 border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-3 text-xs font-bold text-[var(--ink-primary)] shadow-[2px_2px_0_var(--ink-shadow)]"
            >
              {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              <span className="hidden sm:inline">
                {zoomed ? copy.projects.modal.zoomOut : copy.projects.modal.zoomIn}
              </span>
            </button>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={copy.projects.modal.close}
              className="manga-spring-btn inline-flex h-10 w-10 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] text-white shadow-[2px_2px_0_var(--ink-shadow)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Split */}
        <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
          {/* Screenshot Stage */}
          <div className="flex flex-col border-b-2 border-[var(--ink-border)] bg-[var(--surface-subtle)] p-4 sm:p-5 lg:col-span-7 lg:border-r-2 lg:border-b-0">
            <div className="flex items-center justify-between gap-2 pb-3">
              <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-[var(--ink-muted)]">
                {copy.projects.modal.screensHeading}
              </span>
              <span className="border border-[var(--ink-border)] bg-[var(--surface-panel)] px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-[var(--ink-primary)]">
                {copy.lightbox.pageLabel(slideIdx + 1, total)}
              </span>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-auto border-2 border-[var(--ink-border)] bg-[var(--surface-paper)] p-3">
              <div
                onClick={() => setZoomed((z) => !z)}
                className={`relative inline-flex items-center justify-center overflow-hidden border border-[var(--ink-border)] bg-white ${
                  zoomed ? "w-[165%] max-w-none cursor-zoom-out" : "w-full cursor-zoom-in"
                }`}
              >
                <img
                  src={currentSlide.src}
                  alt={currentSlide.alt[lang]}
                  width={currentSlide.width}
                  height={currentSlide.height}
                  className={`block ${
                    zoomed ? "w-full max-w-none" : "h-auto max-h-[52dvh] w-full object-contain"
                  }`}
                />
                {isInternal && <CompanyWatermark label={project.watermarkLabel} />}
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="max-w-[58ch] text-xs font-medium leading-relaxed text-[var(--ink-primary)]">
                {currentSlide.caption[lang]}
              </p>

              {total > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label={copy.projects.modal.prev}
                    className="manga-spring-btn inline-flex h-9 w-9 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label={copy.projects.modal.next}
                    className="manga-spring-btn inline-flex h-9 w-9 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] text-white"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Business Understanding & Architecture Column */}
          <div className="space-y-5 p-5 sm:p-6 lg:col-span-5">
            <div>
              <p className="text-sm font-bold text-[var(--ink-muted)]">{project.subtitle[lang]}</p>
              <dl className="mt-3 grid grid-cols-2 gap-3 border-y border-[var(--ink-hairline)] py-3 text-xs">
                <div>
                  <dt className="font-mono font-bold uppercase text-[var(--ink-muted)]">
                    {copy.projects.modal.roleLabel}
                  </dt>
                  <dd className="mt-0.5 font-extrabold text-[var(--ink-primary)]">
                    {project.role[lang]}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono font-bold uppercase text-[var(--ink-muted)]">
                    {copy.projects.modal.periodLabel}
                  </dt>
                  <dd className="mt-0.5 font-mono font-extrabold text-[var(--ink-primary)]">
                    {project.period}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="space-y-2">
              <h3 className="font-mono text-xs font-extrabold uppercase tracking-wider text-[var(--accent-vermilion)]">
                {copy.projects.modal.businessHeading}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ink-primary)]">
                {project.businessUnderstanding[lang]}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-mono text-xs font-extrabold uppercase tracking-wider text-[var(--ink-muted)]">
                {copy.projects.modal.architectureHeading}
              </h3>
              <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--ink-primary)]">
                {project.architectureNotes[lang].map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="font-mono text-xs font-extrabold uppercase tracking-wider text-[var(--ink-muted)]">
                {copy.projects.modal.stackHeading}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[var(--ink-border)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--ink-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-2 border-2 border-[var(--ink-border)] bg-[var(--surface-subtle)] p-3 text-xs text-[var(--ink-muted)]">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-vermilion)]" aria-hidden="true" />
              <span>
                {isInternal ? project.confidentialityNotice[lang] : copy.projects.modal.statusNote}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
