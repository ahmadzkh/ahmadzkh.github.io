import { useEffect, useRef } from "react";
import { GraduationCap, Layers, Mail, Sparkles } from "lucide-react";
import { PROFILE } from "../data/profile";
import type { Lang } from "../data/types";
import type { UiCopy } from "../data/uiCopy";
import { gsap, prefersReducedMotion, scrollToTarget } from "../lib/motion";

interface AboutLanyardProps {
  lang: Lang;
  copy: UiCopy;
}

export function AboutLanyard({ lang, copy }: AboutLanyardProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const badge = badgeRef.current;
    if (!section || !badge || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        badge,
        { rotate: -6, y: -24 },
        {
          rotate: 2.5,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "bottom 25%",
            scrub: 0.8,
          },
        }
      );

      gsap.fromTo(
        ".about-bento-card",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const marqueeRepeat = Array.from({ length: 8 });

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[var(--surface-paper)]"
    >
      {/* Marquee Ribbon */}
      <div className="manga-marquee py-2.5" aria-hidden="true">
        <div className="manga-marquee-track font-mono text-xs font-extrabold uppercase tracking-widest sm:text-sm">
          {marqueeRepeat.map((_, idx) => (
            <span key={idx} className="mr-6 inline-flex items-center gap-6">
              <span>{copy.about.marquee}</span>
              <span className="text-[var(--accent-vermilion)]">◆</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12">
        {/* Left: Hanging Lanyard ID Card */}
        <div className="flex flex-col items-center lg:col-span-5">
          <div className="relative flex flex-col items-center">
            {/* Vermilion Strap & Clip */}
            <div className="h-14 w-9 border-x-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] shadow-[3px_0_0_var(--ink-shadow)]" />
            <div className="h-4 w-12 rounded-sm border-2 border-[var(--ink-border)] bg-[#d6d3cb] dark:bg-[#4a4a54]" />

            {/* Swinging ID Badge */}
            <div
              ref={badgeRef}
              className="manga-panel relative -mt-1 w-full max-w-[310px] origin-top overflow-hidden bg-[var(--surface-panel)]"
            >
              <div className="flex items-center justify-between border-b-2 border-[var(--ink-border)] bg-[var(--ink-primary)] px-4 py-2 text-[var(--surface-paper)]">
                <span className="font-mono text-xs font-extrabold tracking-widest">
                  {PROFILE.brandMark} · ID 2026
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-vermilion)]" />
              </div>

              <div className="manga-halftone p-4">
                <div className="aspect-square w-full overflow-hidden border-2 border-[var(--ink-border)] bg-white shadow-[3px_3px_0_var(--ink-shadow)]">
                  <img
                    src={PROFILE.photo.src}
                    alt={PROFILE.photo.alt}
                    width={PROFILE.photo.width}
                    height={PROFILE.photo.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="mt-4 space-y-2.5 text-center">
                  <p className="inline-block border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] px-3 py-1 text-sm font-extrabold uppercase tracking-tight text-white shadow-[2px_2px_0_var(--ink-shadow)]">
                    {PROFILE.fullName}
                  </p>

                  <dl className="divide-y divide-[var(--ink-hairline)] border-2 border-[var(--ink-border)] bg-[var(--surface-paper)] text-left text-xs">
                    <div className="flex items-center justify-between gap-2 px-3 py-2">
                      <dt className="font-mono font-bold text-[var(--ink-muted)]">
                        {copy.about.idStatusLabel}
                      </dt>
                      <dd className="font-bold text-[var(--ink-primary)]">
                        {copy.about.idStatusValue}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2 px-3 py-2">
                      <dt className="font-mono font-bold text-[var(--ink-muted)]">
                        {copy.about.idRoleLabel}
                      </dt>
                      <dd className="font-bold text-[var(--ink-primary)]">
                        {copy.about.idRoleValue}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2 px-3 py-2">
                      <dt className="font-mono font-bold text-[var(--ink-muted)]">
                        {copy.about.idGpaLabel}
                      </dt>
                      <dd className="font-mono font-extrabold text-[var(--accent-vermilion)]">
                        {copy.about.idGpaValue}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="manga-checker-bar h-3.5" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Right: Meet the Engineer + 4-Tile Bento Grid */}
        <div className="min-w-0 space-y-6 lg:col-span-7">
          <div className="space-y-4">
            <h2
              id="about-heading"
              className="text-3xl font-extrabold italic tracking-tight text-[var(--ink-primary)] sm:text-5xl"
            >
              {copy.about.headingPrefix}{" "}
              <span className="inline-block border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] px-3 py-0.5 text-white shadow-[4px_4px_0_var(--ink-shadow)]">
                {copy.about.headingHighlight}
              </span>
            </h2>
            <p className="max-w-[65ch] text-base leading-relaxed text-[var(--ink-primary)]">
              {PROFILE.about.bio[lang]}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="about-bento-card manga-panel space-y-2 p-5">
              <div className="flex items-center gap-2 text-[var(--accent-vermilion)]">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <h3 className="font-mono text-xs font-extrabold uppercase tracking-wider">
                  {copy.about.cardEdu}
                </h3>
              </div>
              <p className="text-sm font-extrabold text-[var(--ink-primary)]">
                {PROFILE.education[0].degree[lang]}
              </p>
              <p className="text-xs font-medium text-[var(--ink-muted)]">
                {PROFILE.education[0].institution} · {PROFILE.education[0].period}
              </p>
            </div>

            <div className="about-bento-card manga-panel space-y-2 p-5">
              <div className="flex items-center gap-2 text-[var(--accent-vermilion)]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <h3 className="font-mono text-xs font-extrabold uppercase tracking-wider">
                  {copy.about.cardRoles}
                </h3>
              </div>
              <p className="text-sm font-extrabold text-[var(--ink-primary)]">
                {PROFILE.hero.activePanel.role}
              </p>
              <p className="text-xs font-medium text-[var(--ink-muted)]">
                {PROFILE.hero.activePanel.teachingLine[lang]}
              </p>
            </div>

            <div className="about-bento-card manga-panel space-y-2 p-5">
              <div className="flex items-center gap-2 text-[var(--accent-vermilion)]">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <h3 className="font-mono text-xs font-extrabold uppercase tracking-wider">
                  {copy.about.cardStack}
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {["PHP / Laravel", "TypeScript", "React 19", "Next.js", "FastAPI", "IndoBERT", "Golang", "C#"].map(
                  (tool) => (
                    <span
                      key={tool}
                      className="border border-[var(--ink-border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[11px] font-bold text-[var(--ink-primary)]"
                    >
                      {tool}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="about-bento-card flex flex-col justify-between gap-3 border-2 border-[var(--ink-border)] bg-[var(--ink-primary)] p-5 text-[var(--surface-paper)] shadow-[4px_4px_0_var(--ink-shadow)]">
              <div className="flex items-center gap-2 text-[var(--accent-vermilion)]">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <h3 className="font-mono text-xs font-extrabold uppercase tracking-wider">
                  {copy.about.cardConnect}
                </h3>
              </div>
              <p className="truncate font-mono text-xs font-bold">{PROFILE.contact.email}</p>
              <button
                type="button"
                onClick={() => scrollToTarget("#contact")}
                className="manga-spring-btn inline-flex min-h-10 w-fit items-center border-2 border-[var(--surface-paper)] bg-[var(--accent-vermilion)] px-3.5 text-xs font-extrabold italic text-white"
              >
                {copy.nav.contact}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
