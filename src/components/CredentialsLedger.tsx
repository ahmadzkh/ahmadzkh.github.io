import { useCallback, useEffect, useRef, useState } from "react";
import { Award, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import {
  COMPETENCY_RECORDS,
  PROGATE_LEDGER,
  VISUAL_CERTIFICATES,
  type VisualCertificate,
} from "../data/credentials";
import type { Lang } from "../data/types";
import type { UiCopy } from "../data/uiCopy";
import { gsap, prefersReducedMotion, ScrollTrigger, scrollToTarget } from "../lib/motion";
import type { LightboxSession } from "./InteractiveLightbox";

interface CredentialsLedgerProps {
  lang: Lang;
  copy: UiCopy;
  onOpenLightbox: (session: LightboxSession) => void;
}

export function CredentialsLedger({ lang, copy, onOpenLightbox }: CredentialsLedgerProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const total = VISUAL_CERTIFICATES.length;
  const certPinRef = useRef<HTMLDivElement>(null);
  const pinTriggerRef = useRef<ReturnType<typeof ScrollTrigger.create> | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const pinEl = certPinRef.current;
    if (!pinEl || prefersReducedMotion()) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(min-width: 1024px)", () => {
        const st = ScrollTrigger.create({
          trigger: pinEl,
          start: "top top+=56",
          end: () => `+=${Math.max(1100, (total - 1) * 260)}`,
          pin: true,
          scrub: 0.4,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(total - 1, Math.max(0, Math.round(self.progress * (total - 1))));
            setActiveIdx(idx);
          },
        });
        pinTriggerRef.current = st;

        return () => {
          pinTriggerRef.current = null;
          st.kill();
        };
      });
    }, pinEl);

    return () => {
      pinTriggerRef.current = null;
      mm.revert();
      ctx.revert();
    };
  }, [total]);

  const goToIndex = useCallback(
    (targetIdx: number) => {
      const wrapped = ((targetIdx % total) + total) % total;
      const st = pinTriggerRef.current;
      if (st && total > 1) {
        const progress = wrapped / (total - 1);
        const targetY = st.start + progress * (st.end - st.start);
        scrollToTarget(targetY);
      } else {
        setActiveIdx(wrapped);
      }
    },
    [total]
  );

  const prevCert = () => goToIndex(activeIdx - 1);
  const nextCert = () => goToIndex(activeIdx + 1);

  const openCertificate = (cert: VisualCertificate) => {
    const idx = VISUAL_CERTIFICATES.findIndex((c) => c.id === cert.id);
    onOpenLightbox({
      title: copy.credentials.visualsHeading,
      slides: VISUAL_CERTIFICATES.map((c) => ({
        id: c.id,
        src: c.src,
        width: c.width,
        height: c.height,
        alt: c.title,
        caption: {
          en: `${c.title.en} (${c.issuer}, ${c.year})`,
          id: `${c.title.id} (${c.issuer}, ${c.year})`,
        },
      })),
      initialIndex: Math.max(0, idx),
    });
  };

  const getOffset = (idx: number) => {
    let diff = idx - activeIdx;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    touchStartXRef.current = null;
    if (startX === null) return;
    const endX = e.changedTouches[0]?.clientX ?? startX;
    const delta = endX - startX;
    if (Math.abs(delta) >= 40) {
      if (delta < 0) nextCert();
      else prevCert();
    }
  };

  const marqueeRepeat = Array.from({ length: 8 });
  const activeCert = VISUAL_CERTIFICATES[activeIdx] ?? VISUAL_CERTIFICATES[0];

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="relative overflow-x-clip border-t-2 border-b-2 border-[var(--ink-border)] bg-[var(--surface-subtle)] pb-14 sm:pb-20"
    >
      <div className="manga-marquee-vermilion py-2.5" aria-hidden="true">
        <div className="manga-marquee-track font-mono text-xs font-extrabold uppercase tracking-widest sm:text-sm">
          {marqueeRepeat.map((_, idx) => (
            <span key={idx} className="mr-6 inline-flex items-center gap-6">
              <span>{copy.credentials.marquee}</span>
              <span>◆</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">
        <div className="border-b-2 border-[var(--ink-border)] pb-5">
          <h2
            id="credentials-heading"
            className="text-3xl font-extrabold italic tracking-tight text-[var(--ink-primary)] sm:text-4xl"
          >
            {copy.credentials.heading}
          </h2>
        </div>

        {/* Block 1: National Competency, Intensive Bootcamp, & Honors */}
        <div className="mt-10 space-y-4">
          <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-[var(--ink-muted)]">
            {copy.credentials.recordsHeading}
          </h3>

          <div className="manga-panel grid grid-cols-1 divide-y-2 divide-[var(--ink-border)] md:grid-cols-2 md:divide-y-0">
            {COMPETENCY_RECORDS.map((rec, idx) => (
              <article
                key={rec.id}
                className={`flex min-w-0 flex-col justify-between gap-4 p-6 ${
                  idx % 2 === 1 ? "md:border-l-2 md:border-[var(--ink-border)]" : ""
                } ${idx >= 2 ? "md:border-t-2 md:border-[var(--ink-border)]" : ""}`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold text-[var(--accent-vermilion)]">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      {rec.badge}
                    </span>
                    <span className="font-mono text-xs font-bold tabular-nums text-[var(--ink-muted)]">
                      {rec.period[lang]}
                    </span>
                  </div>

                  <h4 className="text-lg font-extrabold leading-snug text-[var(--ink-primary)]">
                    {rec.title[lang]}
                  </h4>
                  <p className="text-sm font-bold text-[var(--ink-muted)]">{rec.issuer}</p>
                  <p className="text-sm leading-relaxed text-[var(--ink-primary)]">
                    {rec.detail[lang]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Block 2: Scroll-Scrubbed 3D Perspective Coverflow of 6 Verified Certificates */}
        <div
          ref={certPinRef}
          className="mt-14 space-y-5 lg:flex lg:min-h-[84dvh] lg:flex-col lg:justify-center lg:py-6"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                {copy.credentials.visualsHeading}
              </h3>
              <p className="mt-1 text-xs font-medium text-[var(--ink-muted)]">
                {copy.credentials.carouselHint}
              </p>
            </div>
            <span className="border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-3 py-1 font-mono text-xs font-extrabold tabular-nums text-[var(--ink-primary)] shadow-[2px_2px_0_var(--ink-shadow)]">
              {String(activeIdx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>

          <div
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") prevCert();
              if (e.key === "ArrowRight") nextCert();
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            aria-label={copy.credentials.visualsHeading}
            className="coverflow-stage relative mx-auto flex h-[270px] w-full items-center justify-center overflow-hidden sm:h-[360px] md:h-[400px]"
          >
            {VISUAL_CERTIFICATES.map((cert, idx) => {
              const offset = getOffset(idx);
              const abs = Math.abs(offset);
              const isActive = offset === 0;
              const isHidden = abs > 2;

              const translateX = offset * 180;
              const translateZ = -abs * 150;
              const rotateY = offset * -26;
              const scale = isActive ? 1 : abs === 1 ? 0.8 : 0.66;

              return (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => (isActive ? openCertificate(cert) : goToIndex(idx))}
                  aria-label={
                    isActive
                      ? `${copy.credentials.inspectCert}: ${cert.title[lang]}`
                      : cert.title[lang]
                  }
                  style={{
                    transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity: isHidden ? 0 : isActive ? 1 : abs === 1 ? 0.72 : 0.38,
                    zIndex: 20 - abs,
                    filter: isActive ? "none" : "grayscale(85%)",
                    pointerEvents: isHidden ? "none" : "auto",
                  }}
                  className={`coverflow-card absolute w-[82vw] max-w-[440px] overflow-hidden border-2 border-[var(--ink-border)] bg-white text-left ${
                    isActive
                      ? "cursor-zoom-in shadow-[8px_8px_0_var(--accent-vermilion)]"
                      : "cursor-pointer shadow-[4px_4px_0_var(--ink-shadow)]"
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
                    <img
                      src={cert.src}
                      alt={cert.title[lang]}
                      width={cert.width}
                      height={cert.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain"
                    />
                    {isActive && (
                      <span className="absolute right-2.5 bottom-2.5 inline-flex h-9 w-9 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] text-white shadow-[2px_2px_0_var(--ink-shadow)]">
                        <ZoomIn className="h-4 w-4" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Carousel Info & Controls */}
          <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4">
            <div className="text-center">
              <p className="text-base font-extrabold text-[var(--ink-primary)] sm:text-lg">
                {activeCert.title[lang]}
              </p>
              <p className="font-mono text-xs font-bold text-[var(--ink-muted)]">
                {activeCert.issuer} · {activeCert.year}
              </p>
            </div>

            <div className="flex w-full items-center gap-4">
              <button
                type="button"
                onClick={prevCert}
                aria-label={copy.credentials.carouselPrev}
                className="manga-spring-btn inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)] shadow-[3px_3px_0_var(--ink-shadow)]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="h-2.5 flex-1 overflow-hidden border-2 border-[var(--ink-border)] bg-[var(--surface-panel)]">
                <div
                  style={{ width: `${((activeIdx + 1) / total) * 100}%` }}
                  className="h-full bg-[var(--accent-vermilion)] transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
              </div>

              <button
                type="button"
                onClick={nextCert}
                aria-label={copy.credentials.carouselNext}
                className="manga-spring-btn inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] text-white shadow-[3px_3px_0_var(--ink-shadow)]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Block 3: Foundational Course Ledger (Progate 2020 Text-Only Index) */}
        <div className="mt-14 space-y-4">
          <div className="space-y-1">
            <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              {copy.credentials.ledgerHeading}
            </h3>
            <p className="max-w-[65ch] text-sm text-[var(--ink-muted)]">
              {copy.credentials.ledgerNote}
            </p>
          </div>

          <details className="manga-panel-flat sm:hidden">
            <summary className="cursor-pointer p-4 text-sm font-bold text-[var(--ink-primary)]">
              {copy.credentials.ledgerExpand}
            </summary>
            <div className="divide-y divide-[var(--ink-hairline)] border-t border-[var(--ink-hairline)]">
              {PROGATE_LEDGER.map((item) => (
                <div key={item.id} className="space-y-1 p-4 text-sm">
                  <p className="font-bold text-[var(--ink-primary)]">{item.course}</p>
                  <p className="text-[var(--ink-muted)]">
                    {item.issuer} · {item.year}
                  </p>
                  <p className="text-[var(--ink-muted)]">{item.track[lang]}</p>
                </div>
              ))}
            </div>
          </details>

          <div className="manga-panel-flat hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-[var(--ink-border)] bg-[var(--surface-paper)] font-mono text-xs font-bold uppercase text-[var(--ink-primary)]">
                  <th scope="col" className="px-4 py-3">
                    {copy.credentials.colCourse}
                  </th>
                  <th scope="col" className="px-4 py-3">
                    {copy.credentials.colIssuer}
                  </th>
                  <th scope="col" className="px-4 py-3">
                    {copy.credentials.colYear}
                  </th>
                  <th scope="col" className="px-4 py-3">
                    {copy.credentials.colFocus}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--ink-hairline)]">
                {PROGATE_LEDGER.map((item) => (
                  <tr
                    key={item.id}
                    className="transition-colors hover:bg-[var(--surface-paper)]/70"
                  >
                    <td className="px-4 py-3 font-bold text-[var(--ink-primary)]">
                      {item.course}
                    </td>
                    <td className="px-4 py-3 font-medium text-[var(--ink-muted)]">
                      {item.issuer}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs font-bold tabular-nums text-[var(--ink-primary)]">
                      {item.year}
                    </td>
                    <td className="px-4 py-3 text-[var(--ink-muted)]">{item.track[lang]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
