import { useEffect, useRef } from "react";
import { ZoomIn } from "lucide-react";
import { MOMENTS_GALLERY } from "../data/moments";
import type { Lang } from "../data/types";
import type { UiCopy } from "../data/uiCopy";
import { gsap, prefersReducedMotion } from "../lib/motion";
import type { LightboxSession } from "./InteractiveLightbox";

interface MomentsGalleryProps {
  lang: Lang;
  copy: UiCopy;
  onOpenLightbox: (session: LightboxSession) => void;
}

export function MomentsGallery({ lang, copy, onOpenLightbox }: MomentsGalleryProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".moment-tile",
        { y: 28, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.55,
          stagger: 0.06,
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

  const allSlides = MOMENTS_GALLERY.map((m) => ({
    id: m.id,
    src: m.src,
    width: m.width,
    height: m.height,
    alt: m.caption,
    caption: {
      en: `[${m.tag.en} · ${m.year}] ${m.caption.en}`,
      id: `[${m.tag.id} · ${m.year}] ${m.caption.id}`,
    },
  }));

  return (
    <section
      id="moments"
      ref={sectionRef}
      aria-labelledby="moments-heading"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="border-b-2 border-[var(--ink-border)] pb-5">
        <h2
          id="moments-heading"
          className="text-3xl font-extrabold italic tracking-tight text-[var(--ink-primary)] sm:text-4xl"
        >
          {copy.moments.heading}
        </h2>
        <p className="mt-1.5 max-w-[60ch] text-sm font-medium text-[var(--ink-muted)] sm:text-base">
          {copy.moments.sub}
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {MOMENTS_GALLERY.map((item, idx) => (
          <figure
            key={item.id}
            className="moment-tile manga-panel manga-panel-hover flex flex-col overflow-hidden"
          >
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  title: copy.moments.heading,
                  slides: allSlides,
                  initialIndex: idx,
                })
              }
              aria-label={`${copy.moments.inspectLabel}: ${item.caption[lang]}`}
              className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden border-b-2 border-[var(--ink-border)] bg-[var(--surface-subtle)]"
            >
              <img
                src={item.src}
                alt={item.caption[lang]}
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
              />
              <span className="absolute top-2.5 left-2.5 border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] px-2 py-0.5 font-mono text-[11px] font-extrabold text-white shadow-[2px_2px_0_var(--ink-shadow)]">
                {item.tag[lang]}
              </span>
              <span className="absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)] shadow-[2px_2px_0_var(--ink-shadow)]">
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>

            <figcaption className="flex flex-1 flex-col justify-between gap-2 p-4">
              <p className="text-xs font-medium leading-relaxed text-[var(--ink-primary)] sm:text-sm">
                {item.caption[lang]}
              </p>
              <span className="font-mono text-[11px] font-bold tabular-nums text-[var(--ink-muted)]">
                {item.year}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
