import { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data/profile";
import type { UiCopy } from "../data/uiCopy";
import type { SakugaProgressElement } from "../lib/sakuga/register";

interface SakugaPreloaderProps {
  copy: UiCopy;
  onFinish: () => void;
}

interface SwarmCursorSpec {
  readonly id: string;
  readonly angleDeg: number;
  readonly radiusPx: number;
  readonly ring: "inner" | "outer";
  readonly accent: boolean;
}

const SWARM_CURSORS: readonly SwarmCursorSpec[] = [
  { id: "c1", angleDeg: 18, radiusPx: 58, ring: "inner", accent: true },
  { id: "c2", angleDeg: 90, radiusPx: 62, ring: "inner", accent: false },
  { id: "c3", angleDeg: 162, radiusPx: 56, ring: "inner", accent: false },
  { id: "c4", angleDeg: 234, radiusPx: 62, ring: "inner", accent: true },
  { id: "c5", angleDeg: 306, radiusPx: 58, ring: "inner", accent: false },
  { id: "c6", angleDeg: 0, radiusPx: 88, ring: "outer", accent: false },
  { id: "c7", angleDeg: 72, radiusPx: 92, ring: "outer", accent: true },
  { id: "c8", angleDeg: 144, radiusPx: 86, ring: "outer", accent: false },
  { id: "c9", angleDeg: 216, radiusPx: 92, ring: "outer", accent: false },
  { id: "c10", angleDeg: 288, radiusPx: 88, ring: "outer", accent: false },
] as const;

function InkPointer({ accent }: { accent: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="drop-shadow-[2px_2px_0_var(--ink-shadow)]"
    >
      <path
        d="M4 3L20 11L12.5 13.5L10 21L4 3Z"
        fill={accent ? "var(--accent-vermilion)" : "var(--ink-primary)"}
        stroke="var(--surface-panel)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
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

  const innerCursors = SWARM_CURSORS.filter((c) => c.ring === "inner");
  const outerCursors = SWARM_CURSORS.filter((c) => c.ring === "outer");

  return (
    <div
      aria-busy={!exiting}
      aria-label={copy.preloader.label}
      className={`fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[var(--surface-paper)] px-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? "pointer-events-none -translate-y-full opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      <div className="manga-panel manga-halftone flex w-full max-w-md flex-col items-center gap-4 px-6 py-8 text-center">
        {/* Bounded Sumi-Ink Cursor Swarm Orbiting AZH Emblem */}
        <div className="relative flex h-44 w-44 items-center justify-center" aria-hidden="true">
          <div className="swarm-ring-inner pointer-events-none absolute inset-0 flex items-center justify-center">
            {innerCursors.map((c) => (
              <div
                key={c.id}
                style={{
                  transform: `rotate(${c.angleDeg}deg) translateY(-${
                    exiting ? c.radiusPx + 75 : c.radiusPx
                  }px) rotate(-145deg) scale(${exiting ? 0.55 : 1})`,
                  opacity: exiting ? 0 : 1,
                }}
                className="absolute transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <InkPointer accent={c.accent} />
              </div>
            ))}
          </div>

          <div className="swarm-ring-outer pointer-events-none absolute inset-0 flex items-center justify-center">
            {outerCursors.map((c) => (
              <div
                key={c.id}
                style={{
                  transform: `rotate(${c.angleDeg}deg) translateY(-${
                    exiting ? c.radiusPx + 95 : c.radiusPx
                  }px) rotate(-145deg) scale(${exiting ? 0.45 : 0.92})`,
                  opacity: exiting ? 0 : 0.9,
                }}
                className="absolute transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <InkPointer accent={c.accent} />
              </div>
            ))}
          </div>

          <div
            className={`relative z-10 flex h-14 w-16 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] font-mono text-base font-extrabold italic tracking-tight text-white shadow-[4px_4px_0_var(--ink-shadow)] transition-transform duration-400 ${
              exiting ? "scale-110" : "scale-100"
            }`}
          >
            {PROFILE.brandMark}
          </div>
        </div>

        <div className="space-y-0.5">
          <p className="text-base font-extrabold tracking-tight text-[var(--ink-primary)]">
            {PROFILE.fullName}
          </p>
          <p className="font-mono text-xs font-semibold text-[var(--ink-muted)]">
            {copy.preloader.caption}
          </p>
        </div>

        <div className="flex w-full justify-center pt-1">
          <sakuga-progress ref={progressRef} label={copy.preloader.label} />
        </div>
      </div>
    </div>
  );
}
