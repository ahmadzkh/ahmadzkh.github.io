import { useEffect, useRef } from "react";
import { FIELD_PHOTO_STACK } from "../data/moments";
import { PROFILE } from "../data/profile";
import type { Lang } from "../data/types";
import type { UiCopy } from "../data/uiCopy";
import { gsap, prefersReducedMotion } from "../lib/motion";
import type { LightboxSession } from "./InteractiveLightbox";

interface ExperienceAndStackProps {
  lang: Lang;
  copy: UiCopy;
  onOpenLightbox: (session: LightboxSession) => void;
}

export function ExperienceAndStack({ lang, copy, onOpenLightbox }: ExperienceAndStackProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".exp-item-anim",
        { x: -20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".field-photo-card",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".field-photo-grid",
            start: "top 80%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="border-b-2 border-[var(--ink-border)] pb-5">
        <h2
          id="experience-heading"
          className="text-3xl font-extrabold italic tracking-tight text-[var(--ink-primary)] sm:text-4xl"
        >
          {copy.experience.heading}
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left 7 Columns: Work Timeline & Education */}
        <div className="min-w-0 space-y-10 lg:col-span-7">
          <div>
            <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              {copy.experience.workHeading}
            </h3>

            <ol className="mt-5 divide-y-2 divide-[var(--ink-border)] border-t-2 border-b-2 border-[var(--ink-border)]">
              {PROFILE.experiences.map((exp) => (
                <li key={exp.id} className="exp-item-anim space-y-3 py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h4 className="text-lg font-extrabold text-[var(--ink-primary)]">
                        {exp.role[lang]}
                      </h4>
                      {exp.active && (
                        <span className="border border-[var(--accent-vermilion)] bg-[var(--accent-vermilion-soft)] px-2 py-0.5 font-mono text-xs font-extrabold text-[var(--accent-vermilion)]">
                          {copy.experience.activeStatus}
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-sm font-bold tabular-nums text-[var(--ink-muted)]">
                      {exp.period[lang]}
                    </span>
                  </div>

                  <p className="text-sm font-bold text-[var(--ink-muted)]">
                    {exp.organization} · {exp.location}
                  </p>

                  {exp.progression && (
                    <div className="flex flex-col gap-1.5 border-y border-[var(--ink-hairline)] bg-[var(--surface-subtle)]/70 px-3.5 py-2.5 text-xs">
                      {exp.progression.map((stage) => (
                        <div
                          key={stage.role.en}
                          className="flex flex-wrap items-baseline justify-between gap-2"
                        >
                          <span className="font-bold text-[var(--ink-primary)]">
                            {stage.role[lang]}
                          </span>
                          <span className="font-mono font-semibold tabular-nums text-[var(--ink-muted)]">
                            {stage.period[lang]}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="text-base leading-relaxed text-[var(--ink-primary)]">
                    {exp.summary[lang]}
                  </p>

                  <ul className="list-disc space-y-1 pl-5 text-sm text-[var(--ink-muted)]">
                    {exp.highlights[lang].map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              {copy.experience.eduHeading}
            </h3>

            <div className="mt-4 divide-y divide-[var(--ink-hairline)] border-t-2 border-b-2 border-[var(--ink-border)]">
              {PROFILE.education.map((edu) => (
                <div key={edu.id} className="space-y-1.5 py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base font-extrabold text-[var(--ink-primary)]">
                      {edu.degree[lang]}
                    </h4>
                    <span className="font-mono text-sm font-bold tabular-nums text-[var(--ink-muted)]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[var(--ink-muted)]">
                    {edu.institution}
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--ink-primary)]">
                    {edu.detail[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Field Photo Stack + Capability Matrix */}
        <div className="min-w-0 space-y-6 lg:col-span-5">
          <div className="manga-panel overflow-hidden p-5">
            <div className="flex items-baseline justify-between gap-2 pb-3">
              <h3 className="font-mono text-xs font-extrabold uppercase tracking-wider text-[var(--accent-vermilion)]">
                {copy.experience.photosHeading}
              </h3>
              <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                {copy.experience.photosHint}
              </span>
            </div>

            <div className="field-photo-grid grid grid-cols-2 gap-3">
              {FIELD_PHOTO_STACK.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      title: copy.experience.photosHeading,
                      slides: FIELD_PHOTO_STACK,
                      initialIndex: idx,
                    })
                  }
                  className={`field-photo-card group relative aspect-[4/3] overflow-hidden border-2 border-[var(--ink-border)] bg-[var(--surface-subtle)] shadow-[3px_3px_0_var(--ink-shadow)] transition-transform duration-300 hover:z-10 hover:scale-[1.04] ${
                    idx % 2 === 0 ? "-rotate-1 hover:rotate-0" : "rotate-1 hover:rotate-0"
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt[lang]}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </button>
              ))}
            </div>
          </div>

          <aside className="manga-panel divide-y-2 divide-[var(--ink-border)]">
            <div className="p-6">
              <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                {copy.experience.stackHeading}
              </h3>

              <div className="mt-5 divide-y divide-[var(--ink-hairline)]">
                {PROFILE.capabilities.map((group) => (
                  <div key={group.id} className="space-y-2 py-4 first:pt-0 last:pb-0">
                    <h4 className="text-base font-extrabold text-[var(--ink-primary)]">
                      {group.title[lang]}
                    </h4>
                    <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                      {group.focus[lang]}
                    </p>
                    <p className="font-mono text-xs font-semibold leading-relaxed text-[var(--ink-primary)]">
                      {group.tools.join(" / ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6">
              <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                {copy.experience.languagesHeading}
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm font-semibold text-[var(--ink-primary)]">
                {PROFILE.spokenLanguages[lang].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
