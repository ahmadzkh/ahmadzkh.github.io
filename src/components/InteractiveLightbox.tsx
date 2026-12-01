import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Lock, X, ZoomIn, ZoomOut } from "lucide-react";
import type { ProjectSlide } from "../data/projects";
import type { Lang, LocalizedText } from "../data/types";
import type { UiCopy } from "../data/uiCopy";
import { CompanyWatermark } from "./CompanyWatermark";

export interface LightboxSession {
  readonly title: string;
  readonly slides: readonly ProjectSlide[];
  readonly initialIndex?: number;
  readonly confidentialityNotice?: LocalizedText;
  readonly watermarkLabel?: string;
}

interface InteractiveLightboxProps {
  session: LightboxSession | null;
  lang: Lang;
  copy: UiCopy;
  onClose: () => void;
}

export function InteractiveLightbox({
  session,
  lang,
  copy,
  onClose,
}: InteractiveLightboxProps) {
  const [index, setIndex] = useState(session?.initialIndex ?? 0);
  const [zoomed, setZoomed] = useState(false);
  const [windowVeiled, setWindowVeiled] = useState(false);
  const [guardHint, setGuardHint] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const isProtected = Boolean(session?.watermarkLabel);

  useEffect(() => {
    setIndex(session?.initialIndex ?? 0);
    setZoomed(false);
    setWindowVeiled(false);
    setGuardHint(false);
  }, [session]);

  const total = session?.slides.length ?? 0;

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setZoomed(false);
    setIndex((cur) => (cur - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setZoomed(false);
    setIndex((cur) => (cur + 1) % total);
  }, [total]);

  const triggerGuardHint = useCallback(() => {
    setGuardHint(true);
    window.setTimeout(() => setGuardHint(false), 2400);
  }, []);

  useEffect(() => {
    if (!session) return;
    const prevFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "ArrowLeft") {
        goPrev();
        return;
      }
      if (e.key === "ArrowRight") {
        goNext();
        return;
      }
      if (isProtected) {
        const keyLower = e.key.toLowerCase();
        const isSaveOrPrint = (e.ctrlKey || e.metaKey) && (keyLower === "s" || keyLower === "p");
        const isPrintScreen = e.key === "PrintScreen";
        if (isSaveOrPrint || isPrintScreen) {
          e.preventDefault();
          triggerGuardHint();
        }
      }
    };

    const onBlur = () => {
      if (isProtected) setWindowVeiled(true);
    };
    const onFocus = () => {
      if (isProtected) setWindowVeiled(false);
    };
    const onVisibilityChange = () => {
      if (isProtected) setWindowVeiled(document.hidden);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      prevFocused?.focus();
    };
  }, [session, onClose, goPrev, goNext, isProtected, triggerGuardHint]);

  useEffect(() => {
    if (!session || total <= 1) return;
    const nextSlide = session.slides[(index + 1) % total];
    const prevSlide = session.slides[(index - 1 + total) % total];
    [nextSlide, prevSlide].forEach((s) => {
      const img = new Image();
      img.src = s.src;
    });
  }, [session, index, total]);

  if (!session) return null;

  const current = session.slides[index] ?? session.slides[0];

  return (
    <div
      className="lightbox-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
      onContextMenu={
        isProtected
          ? (e) => {
              e.preventDefault();
              triggerGuardHint();
            }
          : undefined
      }
    >
      <div
        className={`lightbox-dialog flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden border-2 border-[var(--ink-border)] bg-[var(--surface-paper)] shadow-[8px_8px_0_var(--ink-shadow)] ${
          isProtected ? "protected-media select-none" : ""
        }`}
        onClick={(e) => e.stopPropagation()}
        onDragStart={isProtected ? (e) => e.preventDefault() : undefined}
      >
        {/* Top Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <h2
              id="lightbox-title"
              className="truncate text-base font-extrabold text-[var(--ink-primary)] sm:text-lg"
            >
              {session.title}
            </h2>
            <span className="shrink-0 border border-[var(--ink-border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-[var(--ink-primary)]">
              {copy.lightbox.pageLabel(index + 1, total)}
            </span>
            {isProtected && (
              <span className="hidden items-center gap-1 border border-[var(--accent-vermilion)] bg-[var(--accent-vermilion-soft)] px-2 py-0.5 font-mono text-xs font-extrabold text-[var(--accent-vermilion)] sm:inline-flex">
                <Lock className="h-3 w-3" aria-hidden="true" />
                {copy.lightbox.protectedTag}
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? copy.lightbox.zoomOut : copy.lightbox.zoomIn}
              className="manga-spring-btn inline-flex h-10 items-center gap-1.5 border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-3 text-xs font-bold text-[var(--ink-primary)] shadow-[2px_2px_0_var(--ink-shadow)]"
            >
              {zoomed ? (
                <>
                  <ZoomOut className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">1x</span>
                </>
              ) : (
                <>
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">1.75x</span>
                </>
              )}
            </button>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={copy.lightbox.close}
              className="manga-spring-btn inline-flex h-10 w-10 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] text-white shadow-[2px_2px_0_var(--ink-shadow)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Compact Single-Line Confidentiality Strip (Internal Only) */}
        {isProtected && session.confidentialityNotice && (
          <div className="flex items-center justify-between gap-3 border-b border-[var(--ink-hairline)] bg-[var(--surface-subtle)] px-4 py-1.5 font-mono text-xs text-[var(--ink-muted)]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink-primary)]">
              <Lock className="h-3.5 w-3.5 text-[var(--accent-vermilion)]" aria-hidden="true" />
              {session.confidentialityNotice[lang]}
            </span>
            {guardHint && (
              <span className="font-bold text-[var(--accent-vermilion)]">
                {copy.lightbox.protectedSaveBlocked}
              </span>
            )}
          </div>
        )}

        {/* Main Image Stage */}
        <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[var(--surface-subtle)] p-4">
          {total > 1 && (
            <button
              type="button"
              onClick={goPrev}
              aria-label={copy.lightbox.prev}
              className="manga-spring-btn sticky left-2 z-20 inline-flex h-11 w-11 shrink-0 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)] shadow-[3px_3px_0_var(--ink-shadow)]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          <div
            onClick={() => setZoomed((z) => !z)}
            className={`lightbox-slide relative mx-2 inline-flex items-center justify-center overflow-hidden border-2 border-[var(--ink-border)] bg-white ${
              zoomed ? "w-[165%] max-w-none cursor-zoom-out" : "cursor-zoom-in"
            }`}
            key={current.id}
          >
            <img
              src={current.src}
              alt={current.alt[lang]}
              width={current.width}
              height={current.height}
              draggable={!isProtected}
              className={`block transition-all duration-300 ${
                zoomed ? "w-full max-w-none" : "max-h-[60dvh] w-auto max-w-full object-contain"
              } ${isProtected ? "pointer-events-none select-none" : ""} ${
                windowVeiled ? "blur-xl opacity-25" : ""
              }`}
            />

            {session.watermarkLabel && <CompanyWatermark label={session.watermarkLabel} />}

            {windowVeiled && isProtected && (
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-[var(--surface-paper)]/75 p-4 text-center">
                <p className="border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-4 py-2 font-mono text-xs font-bold text-[var(--ink-primary)] shadow-[3px_3px_0_var(--ink-shadow)]">
                  {copy.lightbox.windowBlurShield}
                </p>
              </div>
            )}
          </div>

          {total > 1 && (
            <button
              type="button"
              onClick={goNext}
              aria-label={copy.lightbox.next}
              className="manga-spring-btn sticky right-2 z-20 inline-flex h-11 w-11 shrink-0 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)] shadow-[3px_3px_0_var(--ink-shadow)]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Caption & Slide Thumbnails */}
        <div className="space-y-3 border-t-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-4 py-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="max-w-[75ch] text-sm font-medium text-[var(--ink-primary)]">
              {current.caption[lang]}
            </p>
            <span className="font-mono text-xs text-[var(--ink-muted)]">
              {copy.lightbox.shortcuts}
            </span>
          </div>

          {total > 1 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {session.slides.map((slide, idx) => {
                const isActive = idx === index;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      setZoomed(false);
                      setIndex(idx);
                    }}
                    aria-current={isActive ? "true" : undefined}
                    className={`manga-spring-btn min-h-9 border-2 px-3 font-mono text-xs font-bold tabular-nums ${
                      isActive
                        ? "border-[var(--ink-border)] bg-[var(--accent-vermilion)] text-white"
                        : "border-[var(--ink-border)] bg-[var(--surface-subtle)] text-[var(--ink-primary)] hover:bg-[var(--surface-paper)]"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
