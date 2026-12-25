import { useEffect, useMemo, useRef, useState } from "react";
import { FileText, Lock } from "lucide-react";
import { PROJECTS, type PortfolioProject } from "../data/projects";
import type { Lang } from "../data/types";
import type { UiCopy } from "../data/uiCopy";
import { gsap, prefersReducedMotion } from "../lib/motion";
import { SmartMedia } from "./SmartMedia";

type FilterValue = "all" | "enterprise-fullstack" | "ml";

interface ProjectShowcaseProps {
  lang: Lang;
  copy: UiCopy;
  onOpenDetail: (project: PortfolioProject) => void;
}

export function ProjectShowcase({ lang, copy, onOpenDetail }: ProjectShowcaseProps) {
  const [filter, setFilter] = useState<FilterValue>("all");
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    if (filter === "all") return PROJECTS;
    if (filter === "enterprise-fullstack") {
      return PROJECTS.filter((p) => p.category === "enterprise" || p.category === "fullstack");
    }
    return PROJECTS.filter((p) => p.category === "ml");
  }, [filter]);

  const featuredProjects = filtered.filter((p) => p.tier === "featured");
  const selectedProjects = filtered.filter((p) => p.tier === "selected");

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-card-anim",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.48,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, grid);

    return () => ctx.revert();
  }, [filter]);

  const tabs: { value: FilterValue; num: string; label: string }[] = [
    { value: "all", num: "01", label: copy.projects.tabAll },
    { value: "enterprise-fullstack", num: "02", label: copy.projects.tabEnterprise },
    { value: "ml", num: "03", label: copy.projects.tabPublicMl },
  ];

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="flex flex-col gap-5 border-b-2 border-[var(--ink-border)] pb-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id="projects-heading"
              className="text-3xl font-extrabold italic tracking-tight text-[var(--ink-primary)] sm:text-4xl"
            >
              {copy.projects.heading}
            </h2>
            <p className="mt-1.5 max-w-[66ch] text-xs font-medium text-[var(--ink-muted)] sm:text-sm">
              {copy.projects.detailNote}
            </p>
          </div>
        </div>

        {/* Folder-Tab Category Switcher */}
        <div
          role="tablist"
          aria-label={copy.projects.tabsLabel}
          className="flex flex-wrap items-end gap-2 pt-1"
        >
          {tabs.map((tab) => {
            const active = filter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.value)}
                className={`folder-tab-btn inline-flex min-h-11 items-center gap-2 border-x-2 border-t-2 border-[var(--ink-border)] px-5 py-2 font-mono text-xs font-extrabold transition-all duration-200 sm:text-sm ${
                  active
                    ? "bg-[var(--accent-vermilion)] text-white shadow-[0_-2px_0_var(--ink-border)]"
                    : "bg-[var(--surface-subtle)] text-[var(--ink-primary)] hover:bg-[var(--surface-panel)]"
                }`}
              >
                <span className="opacity-75">{tab.num}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="manga-panel mt-8 p-8 text-center">
          <p className="text-base font-bold text-[var(--ink-primary)]">
            {copy.projects.emptyMessage}
          </p>
          <button
            type="button"
            onClick={() => setFilter("all")}
            className="manga-spring-btn mt-4 inline-flex min-h-11 items-center border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] px-4 text-sm font-bold text-white shadow-[3px_3px_0_var(--ink-shadow)]"
          >
            {copy.projects.resetFilter}
          </button>
        </div>
      ) : (
        <div ref={gridRef} className="mt-10 space-y-12">
          {/* Featured Manga Case-Study Spreads */}
          {featuredProjects.length > 0 && (
            <div className="space-y-8">
              <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                {copy.projects.featuredHeading}
              </h3>

              <div className="space-y-8">
                {featuredProjects.map((project, idx) => {
                  const isInternal = project.visibility === "internal-enterprise";
                  const leadSlide = project.slides[0];
                  const mediaOnRight = idx % 2 === 1;

                  return (
                    <article
                      key={project.id}
                      className="project-card-anim manga-panel manga-panel-hover grid grid-cols-1 lg:grid-cols-12"
                    >
                      {/* Clickable Browser-Framed Media Stage */}
                      <div
                        className={`relative min-w-0 overflow-hidden border-b-2 border-[var(--ink-border)] bg-[var(--surface-subtle)] p-4 sm:p-5 lg:col-span-6 lg:flex lg:flex-col lg:justify-center lg:border-b-0 ${
                          mediaOnRight
                            ? "lg:order-2 lg:border-l-2"
                            : "lg:order-1 lg:border-r-2"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onOpenDetail(project)}
                          aria-label={`${copy.projects.openDetail}: ${project.title}`}
                          className="figma-frame group relative block w-full cursor-pointer bg-[var(--surface-panel)] p-2 text-left transition-transform duration-300 hover:-translate-y-1"
                        >
                          <span className="figma-handle -top-1.5 -left-1.5" aria-hidden="true" />
                          <span className="figma-handle -top-1.5 -right-1.5" aria-hidden="true" />
                          <span className="figma-handle -bottom-1.5 -left-1.5" aria-hidden="true" />
                          <span className="figma-handle -right-1.5 -bottom-1.5" aria-hidden="true" />

                          {/* Browser Window Chrome */}
                          <div className="flex items-center justify-between border-x-2 border-t-2 border-[var(--ink-border)] bg-[var(--ink-primary)] px-3 py-1.5 text-[var(--surface-paper)]">
                            <div className="flex items-center gap-1" aria-hidden="true">
                              <span className="h-2 w-2 rounded-full bg-[#ef4444]" />
                              <span className="h-2 w-2 rounded-full bg-[#f59e0b]" />
                              <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                            </div>
                            <span className="font-mono text-[10px] font-bold tracking-wider uppercase opacity-80">
                              {project.slug}
                            </span>
                          </div>

                          <div className="border-2 border-[var(--ink-border)]">
                            <SmartMedia
                              src={leadSlide.src}
                              alt={leadSlide.alt[lang]}
                              width={leadSlide.width}
                              height={leadSlide.height}
                              aspectClass="aspect-[16/10]"
                              imgClassName="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                              protectedWatermark={isInternal ? project.watermarkLabel : undefined}
                              errorTitle={copy.projects.imageErrorTitle}
                              errorHint={copy.projects.imageErrorHint}
                              retryLabel={copy.projects.imageRetry}
                            />
                          </div>
                        </button>
                      </div>

                      {/* Narrative & Project Detail CTA */}
                      <div
                        className={`flex min-w-0 flex-col justify-between gap-5 p-6 sm:p-7 lg:col-span-6 ${
                          mediaOnRight ? "lg:order-1" : "lg:order-2"
                        }`}
                      >
                        <div className="space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold tabular-nums text-[var(--ink-muted)]">
                              {project.period}
                            </span>

                            {isInternal ? (
                              <span className="inline-flex items-center gap-1.5 border-2 border-[var(--accent-vermilion)] bg-[var(--accent-vermilion-soft)] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[var(--accent-vermilion)]">
                                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                                {project.badgeLabel}
                              </span>
                            ) : (
                              <span className="border border-[var(--ink-border)] bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-xs font-bold text-[var(--ink-primary)]">
                                {project.badgeLabel}
                              </span>
                            )}
                          </div>

                          <div>
                            <h4 className="text-2xl font-extrabold tracking-tight text-[var(--ink-primary)]">
                              {project.title}
                            </h4>
                            <p className="mt-1 text-sm font-bold text-[var(--ink-muted)]">
                              {project.subtitle[lang]}
                            </p>
                          </div>

                          <p className="text-base leading-relaxed text-[var(--ink-primary)]">
                            {project.summary[lang]}
                          </p>

                          <ul className="list-disc space-y-1.5 pl-5 text-sm text-[var(--ink-muted)]">
                            {project.highlights[lang].map((point) => (
                              <li key={point}>{point}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-4 border-t border-[var(--ink-hairline)] pt-4">
                          <p className="font-mono text-xs font-semibold text-[var(--ink-muted)]">
                            {project.stack.join(" / ")}
                          </p>

                          <div className="flex flex-wrap items-center gap-3">
                            <sakuga-button
                              className="sk-vermilion sk-compact"
                              onClick={() => onOpenDetail(project)}
                            >
                              {copy.projects.openDetail}
                            </sakuga-button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* Additional Engineering Works (3-Column Grid) */}
          {selectedProjects.length > 0 && (
            <div className="space-y-5 border-t-2 border-[var(--ink-border)] pt-10">
              <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                {copy.projects.selectedHeading}
              </h3>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {selectedProjects.map((project) => {
                  const leadSlide = project.slides[0];
                  return (
                    <article
                      key={project.id}
                      className="project-card-anim manga-panel manga-panel-hover flex h-full min-w-0 flex-col overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => onOpenDetail(project)}
                        aria-label={`${copy.projects.openDetail}: ${project.title}`}
                        className="group relative block w-full cursor-pointer border-b-2 border-[var(--ink-border)] text-left"
                      >
                        <SmartMedia
                          src={leadSlide.src}
                          alt={leadSlide.alt[lang]}
                          width={leadSlide.width}
                          height={leadSlide.height}
                          aspectClass="aspect-[16/10]"
                          imgClassName="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          errorTitle={copy.projects.imageErrorTitle}
                          errorHint={copy.projects.imageErrorHint}
                          retryLabel={copy.projects.imageRetry}
                        />
                      </button>

                      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-xl font-extrabold text-[var(--ink-primary)]">
                              {project.title}
                            </h4>
                            <span className="font-mono text-xs font-bold tabular-nums text-[var(--ink-muted)]">
                              {project.period}
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                            {project.summary[lang]}
                          </p>
                        </div>

                        <div className="space-y-3 border-t border-[var(--ink-hairline)] pt-3">
                          <p className="font-mono text-xs font-semibold text-[var(--ink-muted)]">
                            {project.stack.join(" / ")}
                          </p>
                          <button
                            type="button"
                            onClick={() => onOpenDetail(project)}
                            className="manga-spring-btn inline-flex min-h-10 items-center gap-2 border-2 border-[var(--ink-border)] bg-[var(--ink-primary)] px-3.5 text-xs font-extrabold italic text-[var(--surface-paper)] shadow-[3px_3px_0_var(--ink-shadow)]"
                          >
                            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                            {copy.projects.openDetail}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
