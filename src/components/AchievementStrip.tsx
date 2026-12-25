import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Images } from "lucide-react";
import { ACHIEVEMENTS, type AchievementItem } from "../data/moments";
import type { Lang } from "../data/types";
import type { UiCopy } from "../data/uiCopy";
import { gsap, prefersReducedMotion } from "../lib/motion";
import type { LightboxSession } from "./InteractiveLightbox";

interface AchievementStripProps {
  lang: Lang;
  copy: UiCopy;
  onOpenLightbox: (session: LightboxSession) => void;
}

export function AchievementStrip({ lang, copy, onOpenLightbox }: AchievementStripProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileScrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || prefersReducedMotion()) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(min-width: 1024px)", () => {
        const getScrollDistance = () => Math.max(0, track.scrollWidth - track.parentElement!.clientWidth + 32);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${Math.max(900, getScrollDistance() * 0.9)}`,
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.min(
                ACHIEVEMENTS.length - 1,
                Math.floor(self.progress * ACHIEVEMENTS.length)
              );
              setActiveIndex(idx);
            },
          },
        });
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const handleMobileScroll = () => {
    const el = mobileScrollerRef.current;
    if (!el) return;
    const cardW = el.clientWidth * 0.85;
    if (cardW <= 0) return;
    const idx = Math.min(ACHIEVEMENTS.length - 1, Math.max(0, Math.round(el.scrollLeft / cardW)));
    setActiveIndex(idx);
  };

  const scrollMobileBy = (dir: -1 | 1) => {
    const el = mobileScrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.86, behavior: "smooth" });
  };

  const openGallery = (item: AchievementItem) => {
    onOpenLightbox({
      title: item.title[lang],
      slides: item.gallery,
      initialIndex: 0,
    });
  };

  return (
    <section
      id="achievements"
      ref={sectionRef}
      aria-labelledby="achievements-heading"
      className="relative flex flex-col justify-center overflow-hidden border-b-2 border-[var(--ink-border)] bg-[var(--surface-subtle)] py-14 lg:h-dvh lg:py-20"
    >
      {/* Anchored Header (NEVER clips off-screen during horizontal track scrub) */}
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-end justify-between gap-4 px-4 sm:px-6">
        <div className="min-w-0 space-y-1">
          <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[var(--accent-vermilion)]">
            {copy.achievements.dragHint}
          </p>
          <h2
            id="achievements-heading"
            className="text-3xl font-extrabold italic tracking-tight text-[var(--ink-primary)] sm:text-4xl"
          >
            {copy.achievements.heading}
          </h2>
          <p className="text-sm font-medium text-[var(--ink-muted)]">{copy.achievements.sub}</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-3.5 py-1.5 font-mono text-sm font-extrabold tabular-nums text-[var(--ink-primary)] shadow-[3px_3px_0_var(--ink-shadow)]">
            {String(activeIndex + 1).padStart(2, "0")} / {String(ACHIEVEMENTS.length).padStart(2, "0")}
          </span>
          <div className="flex items-center gap-1.5 lg:hidden">
            <button
              type="button"
              onClick={() => scrollMobileBy(-1)}
              aria-label={copy.lightbox.prev}
              className="manga-spring-btn inline-flex h-10 w-10 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)] shadow-[2px_2px_0_var(--ink-shadow)]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollMobileBy(1)}
              aria-label={copy.lightbox.next}
              className="manga-spring-btn inline-flex h-10 w-10 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] text-white shadow-[2px_2px_0_var(--ink-shadow)]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Pinned Horizontal Track */}
      <div className="mx-auto mt-8 hidden w-full max-w-6xl px-6 lg:block">
        <div ref={trackRef} className="flex w-max gap-6 will-change-transform">
          {ACHIEVEMENTS.map((item) => (
            <article
              key={item.id}
              className="manga-panel manga-panel-hover flex w-[460px] shrink-0 flex-col overflow-hidden"
            >
              <button
                type="button"
                onClick={() => openGallery(item)}
                aria-label={`${copy.achievements.inspectPhotos}: ${item.title[lang]}`}
                className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden border-b-2 border-[var(--ink-border)] bg-[var(--surface-paper)]"
              >
                <img
                  src={item.cover.src}
                  alt={item.cover.alt[lang]}
                  width={item.cover.width}
                  height={item.cover.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute left-3 top-3 border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] px-2.5 py-0.5 font-mono text-xs font-extrabold text-white shadow-[2px_2px_0_var(--ink-shadow)]">
                  {item.indexLabel}
                </span>
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--ink-primary)] shadow-[2px_2px_0_var(--ink-shadow)]">
                  <Images className="h-3.5 w-3.5" aria-hidden="true" />
                  {copy.achievements.photoCount(item.gallery.length)}
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between gap-3 p-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-extrabold text-[var(--accent-vermilion)]">
                      {item.badge[lang]}
                    </span>
                    <span className="font-mono text-xs font-bold tabular-nums text-[var(--ink-muted)]">
                      {item.year}
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold leading-snug text-[var(--ink-primary)]">
                    {item.title[lang]}
                  </h3>
                  <p className="text-xs font-bold text-[var(--ink-muted)]">{item.organization}</p>
                  <p className="text-sm leading-relaxed text-[var(--ink-primary)]">
                    {item.summary[lang]}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Mobile Native Snap Horizontal Scroller */}
      <div
        ref={mobileScrollerRef}
        onScroll={handleMobileScroll}
        className="mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 [scrollbar-width:none] sm:px-6 lg:hidden"
      >
        {ACHIEVEMENTS.map((item) => (
          <article
            key={item.id}
            className="manga-panel flex w-[84vw] max-w-[360px] shrink-0 snap-center flex-col overflow-hidden"
          >
            <button
              type="button"
              onClick={() => openGallery(item)}
              aria-label={`${copy.achievements.inspectPhotos}: ${item.title[lang]}`}
              className="relative block aspect-[16/10] w-full overflow-hidden border-b-2 border-[var(--ink-border)] bg-[var(--surface-paper)]"
            >
              <img
                src={item.cover.src}
                alt={item.cover.alt[lang]}
                width={item.cover.width}
                height={item.cover.height}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
              <span className="absolute left-2.5 top-2.5 border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] px-2 py-0.5 font-mono text-[11px] font-extrabold text-white">
                {item.indexLabel}
              </span>
              <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-2 py-0.5 font-mono text-[11px] font-bold text-[var(--ink-primary)]">
                <Images className="h-3 w-3" aria-hidden="true" />
                {copy.achievements.photoCount(item.gallery.length)}
              </span>
            </button>

            <div className="space-y-1.5 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-extrabold text-[var(--accent-vermilion)]">
                  {item.badge[lang]}
                </span>
                <span className="font-mono text-[11px] font-bold tabular-nums text-[var(--ink-muted)]">
                  {item.year}
                </span>
              </div>
              <h3 className="text-base font-extrabold leading-snug text-[var(--ink-primary)]">
                {item.title[lang]}
              </h3>
              <p className="text-xs font-bold text-[var(--ink-muted)]">{item.organization}</p>
              <p className="text-xs leading-relaxed text-[var(--ink-primary)]">
                {item.summary[lang]}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
