import { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data/profile";
import type { UiCopy } from "../data/uiCopy";
import type { SakugaProgressElement } from "../lib/sakuga/register";

interface SakugaPreloaderProps {
  copy: UiCopy;
  onFinish: () => void;
}

export function SakugaPreloader({ copy, onFinish }: SakugaPreloaderProps) {
  const progressRef = useRef<SakugaProgressElement>(null);
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let completed = false;
    const timers: number[] = [];

    const triggerExit = () => {
      if (completed) return;
      completed = true;
      setExiting(true);
      onFinish();
      document.body.style.overflow = prevOverflow;
      const unmountTimer = window.setTimeout(() => {
        setHidden(true);
      }, reducedMotion ? 120 : 560);
      timers.push(unmountTimer);
    };

    const el = progressRef.current;

    if (reducedMotion) {
      el?.set?.(1, true);
      timers.push(window.setTimeout(triggerExit, 220));
    } else {
      const onSakugaDone = () => {
        timers.push(window.setTimeout(triggerExit, 440));
      };
      el?.addEventListener("sakuga:done", onSakugaDone);

      // Choreographed multi-surge load sequence feeding Sakuga storm-cloud physics
      timers.push(window.setTimeout(() => el?.set?.(0.32), 90));
      timers.push(window.setTimeout(() => el?.set?.(0.68), 420));
      timers.push(window.setTimeout(() => el?.set?.(0.91), 760));
      timers.push(
        window.setTimeout(() => {
          const finishNow = () => el?.set?.(1);
          if (document.readyState === "complete") {
            finishNow();
          } else {
            window.addEventListener("load", finishNow, { once: true });
            timers.push(window.setTimeout(finishNow, 500));
          }
        }, 1080)
      );

      // Hard failsafe so page is never blocked
      timers.push(window.setTimeout(triggerExit, 2700));

      return () => {
        el?.removeEventListener("sakuga:done", onSakugaDone);
        timers.forEach((id) => window.clearTimeout(id));
        document.body.style.overflow = prevOverflow;
      };
    }

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      document.body.style.overflow = prevOverflow;
    };
  }, [onFinish]);

  if (hidden) return null;

  return (
    <div
      aria-busy={!exiting}
      aria-label={copy.preloader.label}
      className={`fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[var(--surface-paper)] px-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? "pointer-events-none -translate-y-full opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      <div className="manga-panel manga-halftone flex w-full max-w-md flex-col items-center gap-4 px-6 py-8 text-center">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-12 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] font-mono text-sm font-extrabold italic tracking-tight text-white shadow-[3px_3px_0_var(--ink-shadow)]">
            {PROFILE.brandMark}
          </span>
          <div className="text-left">
            <p className="text-base font-extrabold tracking-tight text-[var(--ink-primary)]">
              {PROFILE.fullName}
            </p>
            <p className="font-mono text-xs font-semibold text-[var(--ink-muted)]">
              {copy.preloader.caption}
            </p>
          </div>
        </div>

        <div className="w-full pt-2 flex justify-center">
          <sakuga-progress ref={progressRef} label={copy.preloader.label} />
        </div>
      </div>
    </div>
  );
}
