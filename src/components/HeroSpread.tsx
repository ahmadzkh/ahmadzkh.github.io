import { useEffect, useRef } from "react";
import { ArrowDown, Download } from "lucide-react";
import { HERO_COLLAGE_IMAGES } from "../data/moments";
import { PROFILE } from "../data/profile";
import type { Lang } from "../data/types";
import type { UiCopy } from "../data/uiCopy";
import { gsap, prefersReducedMotion, scrollToTarget } from "../lib/motion";

interface HeroSpreadProps {
  lang: Lang;
  copy: UiCopy;
  ready: boolean;
}

export function HeroSpread({ lang, copy, ready }: HeroSpreadProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const collageRef = useRef<HTMLDivElement>(null);
  const cutoutRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const collage = collageRef.current;
    if (!section || !collage || prefersReducedMotion()) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=820",
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
          },
        });

        tl.fromTo(
          collage,
          {
            opacity: 0.12,
            scale: 0.72,
            clipPath: "inset(24% 26% 24% 26% round 28px)",
          },
          {
            opacity: 0.92,
            scale: 1,
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            ease: "power2.out",
          },
          0
        );

        if (titleRef.current) {
          tl.to(
            titleRef.current,
            {
              yPercent: -14,
              scale: 1.04,
              ease: "power1.out",
            },
            0
          );
        }

        if (cutoutRef.current) {
          tl.to(
            cutoutRef.current,
            {
              yPercent: 4,
              scale: 1.05,
              ease: "power1.out",
            },
            0
          );
        }
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <div id="top" className="relative">
      <section
        ref={sectionRef}
        className={`manga-grid-bg relative flex min-h-[calc(100dvh-20px)] flex-col justify-between overflow-hidden pt-24 pb-8 lg:h-dvh lg:pb-10 ${
          ready ? "hero-ready" : ""
        }`}
      >
        {/* Desktop Scroll-Scrubbed Expanding Photo Collage Behind Cutout */}
        <div
          ref={collageRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 hidden grid-cols-3 grid-rows-2 gap-3 bg-[var(--surface-paper)] p-3 opacity-0 lg:grid"
        >
          {HERO_COLLAGE_IMAGES.map((img) => (
            <div
              key={img.src}
              className="relative overflow-hidden border-2 border-[var(--ink-border)] bg-[var(--surface-subtle)]"
            >
              <img
                src={img.src}
                alt=""
                width={img.width}
                height={img.height}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-[var(--surface-paper)]/28 dark:bg-black/35" />
            </div>
          ))}
        </div>

        {/* Center Focal Composition */}
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 sm:px-6">
          {/* Corner Editorial Annotations */}
          <div className="hero-stagger mb-3 flex w-full items-start justify-between gap-4 lg:absolute lg:inset-x-6 lg:top-6 lg:mb-0">
            <div className="border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-3 py-2 shadow-[4px_4px_0_var(--ink-shadow)]">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--accent-vermilion)] sm:text-sm">
                {copy.hero.topLeftRole}
              </p>
              <p className="font-mono text-[11px] font-semibold text-[var(--ink-muted)] sm:text-xs">
                {copy.hero.topLeftSub}
              </p>
            </div>

            <div className="border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-3 py-2 text-right shadow-[4px_4px_0_var(--ink-shadow)]">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--ink-primary)] sm:text-sm">
                {copy.hero.topRightRole}
              </p>
              <p className="font-mono text-[11px] font-semibold text-[var(--ink-muted)] sm:text-xs">
                {copy.hero.topRightSub}
              </p>
            </div>
          </div>

          {/* Giant Display Wordmark + Halftone Disc + Manga Cutout */}
          <div className="relative flex w-full flex-col items-center justify-center pt-2 lg:pt-8">
            <div
              aria-hidden="true"
              className="manga-halftone absolute top-1/2 left-1/2 h-[240px] w-[240px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--ink-border)] bg-[var(--surface-subtle)] sm:h-[340px] sm:w-[340px] lg:h-[430px] lg:w-[430px]"
            />

            <h1
              ref={titleRef}
              style={{ transitionDelay: "80ms" }}
              className="hero-stagger relative z-10 select-none text-center text-[clamp(3.3rem,13.5vw,9.8rem)] font-extrabold italic leading-[0.86] tracking-[-0.04em] text-[var(--accent-vermilion)] [text-shadow:6px_6px_0_var(--ink-shadow)] lg:[text-shadow:10px_10px_0_var(--ink-shadow)]"
            >
              {PROFILE.hero.headline[lang]}
            </h1>

            <img
              ref={cutoutRef}
              src={PROFILE.heroCutout.src}
              alt={PROFILE.heroCutout.alt}
              width={PROFILE.heroCutout.width}
              height={PROFILE.heroCutout.height}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="manga-cutout-shadow relative z-20 -mt-12 h-[330px] w-auto object-contain sm:-mt-20 sm:h-[410px] lg:-mt-28 lg:h-[500px]"
            />
          </div>

          {/* Bottom Anchor Strip: Identity & Actions */}
          <div
            style={{ transitionDelay: "220ms" }}
            className="hero-stagger relative z-30 mt-3 flex w-full flex-col items-center justify-between gap-4 lg:absolute lg:inset-x-6 lg:bottom-2 lg:mt-0 lg:flex-row lg:items-end"
          >
            <div className="border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-4 py-2.5 text-center shadow-[4px_4px_0_var(--ink-shadow)] lg:text-left">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">
                {copy.hero.byLine}
              </p>
              <p className="text-base font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-lg">
                {PROFILE.fullName}, S.Kom.
              </p>
              <p className="font-mono text-xs font-bold text-[var(--accent-vermilion)]">
                {copy.hero.degreeLine}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <sakuga-button
                className="sk-vermilion"
                onClick={() => scrollToTarget("#projects")}
              >
                {PROFILE.hero.primaryCta[lang]}
              </sakuga-button>

              <a
                href={PROFILE.cvUrl}
                download
                className="manga-spring-btn inline-flex min-h-11 items-center gap-2 border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-4 text-sm font-extrabold text-[var(--ink-primary)] shadow-[4px_4px_0_var(--ink-shadow)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {PROFILE.hero.secondaryCta[lang]}
              </a>
            </div>

            <button
              type="button"
              onClick={() => scrollToTarget("#achievements")}
              className="hidden items-center gap-1.5 border-2 border-[var(--ink-border)] bg-[var(--ink-primary)] px-3 py-1.5 font-mono text-xs font-bold text-[var(--surface-paper)] shadow-[3px_3px_0_var(--accent-vermilion)] transition-transform hover:translate-y-0.5 lg:inline-flex"
            >
              <span>{copy.hero.scrollHint}</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mobile Compact Photo Mosaic Strip (No Scroll Pinning) */}
        <div className="relative z-10 mx-auto mt-6 grid w-full max-w-md grid-cols-3 gap-2 px-4 lg:hidden">
          {HERO_COLLAGE_IMAGES.map((img) => (
            <div
              key={img.src}
              className="aspect-[4/3] overflow-hidden border-2 border-[var(--ink-border)] bg-[var(--surface-subtle)] shadow-[2px_2px_0_var(--ink-shadow)]"
            >
              <img
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </div>
          ))}
        </div>
      </section>

      <div className="manga-checker-bar" aria-hidden="true" />
    </div>
  );
}
