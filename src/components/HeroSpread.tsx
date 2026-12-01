import { Download } from "lucide-react";
import { PROFILE } from "../data/profile";
import type { Lang } from "../data/types";
import type { UiCopy } from "../data/uiCopy";

interface HeroSpreadProps {
  lang: Lang;
  copy: UiCopy;
  ready: boolean;
}

export function HeroSpread({ lang, copy, ready }: HeroSpreadProps) {
  const handleScrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="top"
      className={`mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16 ${
        ready ? "hero-ready" : ""
      }`}
    >
      <div className="manga-panel grid grid-cols-1 overflow-hidden lg:grid-cols-12">
        {/* Left Main Thesis Panel */}
        <div className="flex min-w-0 flex-col justify-between gap-7 p-6 sm:p-10 lg:col-span-8">
          <div className="space-y-5">
            <h1
              style={{ transitionDelay: "70ms" }}
              className="hero-stagger text-[clamp(2.15rem,5.2vw,4rem)] font-extrabold italic leading-[1.03] tracking-[-0.03em] text-[var(--ink-primary)]"
            >
              {PROFILE.hero.headline[lang]}
            </h1>

            <p
              style={{ transitionDelay: "160ms" }}
              className="hero-stagger max-w-[58ch] text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg"
            >
              {copy.hero.supportShort}
            </p>
          </div>

          <div
            style={{ transitionDelay: "250ms" }}
            className="hero-stagger flex flex-wrap items-center gap-5 pt-2"
          >
            <sakuga-button
              className="sk-vermilion"
              onClick={handleScrollToProjects}
            >
              {PROFILE.hero.primaryCta[lang]}
            </sakuga-button>

            <a
              href={PROFILE.cvUrl}
              download
              className="nav-ink-link inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-vermilion)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {PROFILE.hero.secondaryCta[lang]}
            </a>
          </div>
        </div>

        {/* Right Editorial Manga Dossier Column */}
        <aside
          style={{ transitionDelay: "330ms" }}
          className="hero-stagger manga-halftone flex min-w-0 flex-col justify-between gap-6 border-t-2 border-[var(--ink-border)] bg-[var(--surface-subtle)] p-6 lg:col-span-4 lg:border-t-0 lg:border-l-2"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-start">
            <div className="h-28 w-28 shrink-0 overflow-hidden border-2 border-[var(--ink-border)] bg-white shadow-[4px_4px_0_var(--ink-shadow)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03] lg:h-36 lg:w-36">
              <img
                src={PROFILE.photo.src}
                alt={PROFILE.photo.alt}
                width={PROFILE.photo.width}
                height={PROFILE.photo.height}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="min-w-0 w-full">
              <p className="font-mono text-[13px] font-bold text-[var(--accent-vermilion)]">
                {copy.hero.activeLabel}
              </p>
              <p className="mt-0.5 text-base font-extrabold leading-snug text-[var(--ink-primary)] lg:text-lg">
                {PROFILE.hero.activePanel.role}
              </p>
              <p className="text-sm font-medium text-[var(--ink-muted)]">
                {PROFILE.hero.activePanel.org}
              </p>
            </div>
          </div>

          <dl className="space-y-3 border-t-2 border-[var(--ink-border)] pt-4 text-sm">
            <div>
              <dt className="font-mono text-[13px] font-bold text-[var(--ink-muted)]">
                {copy.hero.coreFocusLabel}
              </dt>
              <dd className="mt-0.5 font-bold text-[var(--ink-primary)]">
                {PROFILE.hero.activePanel.focusLine[lang]}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[13px] font-bold text-[var(--ink-muted)]">
                {copy.hero.teachingLabel}
              </dt>
              <dd className="mt-0.5 font-semibold text-[var(--ink-primary)]">
                {PROFILE.hero.activePanel.teachingLine[lang]}
              </dd>
            </div>
            <div className="border-t border-[var(--ink-hairline)] pt-3 font-mono text-[13px] tabular-nums text-[var(--ink-muted)]">
              {PROFILE.hero.activePanel.program[lang]}
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
