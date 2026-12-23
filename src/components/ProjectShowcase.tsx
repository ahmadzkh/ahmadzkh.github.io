import { useEffect, useMemo, useRef, useState } from "react";
import { ExternalLink, Images, Lock } from "lucide-react";
import { PROJECTS, type PortfolioProject } from "../data/projects";
import type { Lang } from "../data/types";
import type { UiCopy } from "../data/uiCopy";
import type { SakugaTabsElement } from "../lib/sakuga/register";
import type { LightboxSession } from "./InteractiveLightbox";
import { RevealPanel } from "./RevealPanel";
import { SmartMedia } from "./SmartMedia";

type FilterValue = "all" | "enterprise" | "public-ml";

interface ProjectShowcaseProps {
  lang: Lang;
  copy: UiCopy;
  onOpenLightbox: (session: LightboxSession) => void;
}

export function ProjectShowcase({ lang, copy, onOpenLightbox }: ProjectShowcaseProps) {
  const [filter, setFilter] = useState<FilterValue>("all");
  const tabsRef = useRef<SakugaTabsElement>(null);

  useEffect(() => {
    const el = tabsRef.current;
    if (!el) return;
    const onTabChange = (e: Event) => {
      const detail = (e as CustomEvent<{ value: string }>).detail;
      const val = detail?.value as FilterValue | undefined;
      if (val === "all" || val === "enterprise" || val === "public-ml") {
        setFilter(val);
      }
    };
    el.addEventListener("change", onTabChange);
    return () => el.removeEventListener("change", onTabChange);
  }, [lang]);

  const filtered = useMemo(() => {
    if (filter === "all") return PROJECTS;
    if (filter === "enterprise") {
      return PROJECTS.filter(
        (p) => p.visibility === "internal-enterprise" || p.category === "enterprise"
      );
    }
    return PROJECTS.filter(
      (p) => p.visibility === "public" && (p.category === "fullstack" || p.category === "ml")
    );
  }, [filter]);

  const featuredProjects = filtered.filter((p) => p.tier === "featured");
  const selectedProjects = filtered.filter((p) => p.tier === "selected");

  const openProjectGallery = (project: PortfolioProject, slideIndex = 0) => {
    onOpenLightbox({
      title: project.title,
      slides: project.slides,
      initialIndex: slideIndex,
      confidentialityNotice:
        project.visibility === "internal-enterprise" ? project.confidentialityNotice : undefined,
      watermarkLabel:
        project.visibility === "internal-enterprise" ? project.watermarkLabel : undefined,
    });
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="flex flex-col gap-5 border-b-2 border-[var(--ink-border)] pb-6 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <h2
            id="projects-heading"
            className="text-3xl font-extrabold italic tracking-tight text-[var(--ink-primary)] sm:text-4xl"
          >
            {copy.projects.heading}
          </h2>
        </div>

        <div className="shrink-0">
          <sakuga-tabs
            key={lang}
            ref={tabsRef}
            label={copy.projects.tabsLabel}
            selected={filter === "all" ? 0 : filter === "enterprise" ? 1 : 2}
          >
            <option value="all">{copy.projects.tabAll}</option>
            <option value="enterprise">{copy.projects.tabEnterprise}</option>
            <option value="public-ml">{copy.projects.tabPublicMl}</option>
          </sakuga-tabs>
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
        <div className="mt-10 space-y-12">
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
                    <RevealPanel key={project.id} delayMs={Math.min(idx * 70, 210)}>
                      <article className="manga-panel manga-panel-hover grid grid-cols-1 lg:grid-cols-12">
                      {/* Clickable Media Stage */}
                      <div
                        className={`relative min-w-0 overflow-hidden border-b-2 border-[var(--ink-border)] lg:col-span-6 lg:flex lg:items-center lg:bg-[var(--surface-subtle)] lg:p-5 lg:border-b-0 ${
                          mediaOnRight
                            ? "lg:order-2 lg:border-l-2"
                            : "lg:order-1 lg:border-r-2"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => openProjectGallery(project, 0)}
                          aria-label={`${copy.projects.openGallery}: ${project.title}`}
                          className="group relative block w-full cursor-zoom-in border-2 border-[var(--ink-border)] text-left focus-visible:outline-offset-[-3px]"
                        >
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

                          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--ink-primary)] shadow-[2px_2px_0_var(--ink-shadow)]">
                            <Images className="h-3.5 w-3.5" aria-hidden="true" />
                            {copy.projects.slidesCount(project.slides.length)}
                          </span>
                        </button>
                      </div>

                      {/* Narrative & Action Panel */}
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
                              <div className="relative z-20 inline-flex items-center gap-2">
                                <span className="inline-flex items-center gap-1.5 border-2 border-[var(--accent-vermilion)] bg-[var(--accent-vermilion-soft)] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[var(--accent-vermilion)]">
                                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                                  {project.badgeLabel}
                                </span>
                                <sakuga-tooltip
                                  text={project.confidentialityNotice[lang]}
                                  label={copy.projects.ndaTooltipLabel}
                                >
                                  ?
                                </sakuga-tooltip>
                              </div>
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

                          {isInternal && (
                            <p className="font-mono text-xs font-semibold text-[var(--ink-muted)]">
                              {copy.projects.protectedNoticeShort}
                            </p>
                          )}
                        </div>

                        <div className="space-y-4 border-t border-[var(--ink-hairline)] pt-4">
                          <p className="font-mono text-xs font-semibold text-[var(--ink-muted)]">
                            {project.stack.join(" / ")}
                          </p>

                          <div className="flex flex-wrap items-center gap-3">
                            {isInternal ? (
                              <sakuga-button
                                className="sk-vermilion sk-compact"
                                onClick={() => openProjectGallery(project, 0)}
                              >
                                {copy.projects.openGallery} ({project.slides.length})
                              </sakuga-button>
                            ) : (
                              <>
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="manga-spring-btn inline-flex min-h-11 items-center gap-2 border-2 border-[var(--ink-border)] bg-[var(--ink-primary)] px-4 text-sm font-extrabold italic text-[var(--surface-paper)] shadow-[3px_3px_0_var(--ink-shadow)]"
                                >
                                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                                  {copy.projects.liveApp}
                                </a>

                                {project.repoUrl && (
                                  <a
                                    href={project.repoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="manga-spring-btn inline-flex min-h-11 items-center gap-2 border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-4 text-sm font-bold text-[var(--ink-primary)] shadow-[3px_3px_0_var(--ink-shadow)]"
                                  >
                                    {copy.projects.sourceCode}
                                  </a>
                                )}

                                <sakuga-button
                                  variant="secondary"
                                  className="sk-compact"
                                  onClick={() => openProjectGallery(project, 0)}
                                >
                                  {copy.projects.openGallery}
                                </sakuga-button>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                    </RevealPanel>
                  );
                })}
              </div>
            </div>
          )}

          {/* Additional Production Works (Compact 2-Column Editorial Row) */}
          {selectedProjects.length > 0 && (
            <div className="space-y-5 border-t-2 border-[var(--ink-border)] pt-10">
              <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                {copy.projects.selectedHeading}
              </h3>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {selectedProjects.map((project, idx) => {
                  const leadSlide = project.slides[0];
                  return (
                    <RevealPanel key={project.id} delayMs={idx * 90}>
                      <article className="manga-panel manga-panel-hover flex h-full min-w-0 flex-col overflow-hidden">
                      <button
                        type="button"
                        onClick={() => openProjectGallery(project, 0)}
                        aria-label={`${copy.projects.openGallery}: ${project.title}`}
                        className="group relative block w-full cursor-zoom-in border-b-2 border-[var(--ink-border)] text-left"
                      >
                        <SmartMedia
                          src={leadSlide.src}
                          alt={leadSlide.alt[lang]}
                          width={leadSlide.width}
                          height={leadSlide.height}
                          aspectClass="aspect-[16/9]"
                          imgClassName="object-cover transition-transform duration-200 group-hover:scale-[1.02]"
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
                          {project.visibility === "public" && (
                            <div className="flex flex-wrap items-center gap-3">
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-10 items-center gap-1.5 text-sm font-extrabold text-[var(--ink-primary)] underline decoration-2 underline-offset-4 hover:text-[var(--accent-vermilion)]"
                              >
                                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                                {copy.projects.liveApp}
                              </a>
                              {project.repoUrl && (
                                <a
                                  href={project.repoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-10 items-center text-sm font-bold text-[var(--ink-muted)] underline underline-offset-4 hover:text-[var(--ink-primary)]"
                                >
                                  {copy.projects.sourceCode}
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                    </RevealPanel>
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
