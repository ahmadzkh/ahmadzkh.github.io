import { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data/profile";
import type { UiCopy } from "../data/uiCopy";
import { lockScroll, prefersReducedMotion, unlockScroll } from "../lib/motion";
import type { SakugaProgressElement } from "../lib/sakuga/register";

interface SakugaPreloaderProps {
  copy: UiCopy;
  onFinish: () => void;
}

const SESSION_KEY = "azh-intro-v2";

interface SwarmCursorSpec {
  readonly id: string;
  readonly angleDeg: number;
  readonly radiusPx: number;
  readonly ring: "inner" | "outer";
  readonly accent: boolean;
}

const SWARM_CURSORS: readonly SwarmCursorSpec[] = [
  { id: "c1", angleDeg: 20, radiusPx: 50, ring: "inner", accent: true },
  { id: "c2", angleDeg: 110, radiusPx: 54, ring: "inner", accent: false },
  { id: "c3", angleDeg: 200, radiusPx: 48, ring: "inner", accent: false },
  { id: "c4", angleDeg: 290, radiusPx: 52, ring: "inner", accent: true },
  { id: "c5", angleDeg: 55, radiusPx: 72, ring: "outer", accent: false },
  { id: "c6", angleDeg: 145, radiusPx: 76, ring: "outer", accent: true },
  { id: "c7", angleDeg: 235, radiusPx: 72, ring: "outer", accent: false },
  { id: "c8", angleDeg: 325, radiusPx: 74, ring: "outer", accent: false },
] as const;

function InkPointer({ accent }: { accent: boolean }) {
  return (
    <svg
      width="16"
      height="16"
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
  const [shouldShow] = useState(() => {
    if (typeof window === "undefined") return false;
    if (prefersReducedMotion()) return false;
    try {
      return sessionStorage.getItem(SESSION_KEY) !== "1";
    } catch {
      return true;
    }
  });

  const progressRef = useRef<SakugaProgressElement>(null);
  const [percent, setPercent] = useState(shouldShow ? 0 : 100);
  const [checksShown, setChecksShown] = useState(shouldShow ? 0 : 4);
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(!shouldShow);

  useEffect(() => {
    if (!shouldShow) {
      onFinish();
      return;
    }

    lockScroll();
    let completed = false;
    const timers: number[] = [];

    const triggerExit = () => {
      if (completed) return;
      completed = true;
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore restricted session storage contexts.
      }
      setPercent(100);
      setChecksShown(copy.preloader.terminalChecks.length);
      setExiting(true);
      onFinish();
      unlockScroll();
      timers.push(window.setTimeout(() => setHidden(true), 520));
    };

    const el = progressRef.current;
    const milestones = [
      { delay: 80, pct: 24, checks: 1 },
      { delay: 320, pct: 56, checks: 2 },
      { delay: 620, pct: 82, checks: 3 },
      { delay: 900, pct: 100, checks: 4 },
    ];

    milestones.forEach(({ delay, pct, checks }) => {
      timers.push(
        window.setTimeout(() => {
          setPercent(pct);
          setChecksShown(checks);
          el?.set?.(pct / 100);
        }, delay)
      );
    });

    const onDone = () => {
      timers.push(window.setTimeout(triggerExit, 220));
    };
    el?.addEventListener("sakuga:done", onDone);

    // Hard ceiling so intro never drags
    timers.push(window.setTimeout(triggerExit, 1550));

    return () => {
      el?.removeEventListener("sakuga:done", onDone);
      timers.forEach((id) => window.clearTimeout(id));
      if (!completed) unlockScroll();
    };
  }, [shouldShow, onFinish, copy.preloader.terminalChecks.length]);

  if (hidden) return null;

  const innerCursors = SWARM_CURSORS.filter((c) => c.ring === "inner");
  const outerCursors = SWARM_CURSORS.filter((c) => c.ring === "outer");

  return (
    <div
      aria-busy={!exiting}
      aria-label={copy.preloader.label}
      className={`manga-grid-bg fixed inset-0 z-[70] flex flex-col justify-between bg-[var(--surface-paper)] p-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-8 ${
        exiting ? "pointer-events-none -translate-y-full opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      {/* Top Bar */}
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <span className="inline-flex h-10 w-12 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] font-mono text-sm font-extrabold italic text-white shadow-[3px_3px_0_var(--ink-shadow)]">
          {PROFILE.brandMark}
        </span>
        <span className="border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-3 py-1 font-mono text-xs font-extrabold tracking-wider text-[var(--ink-primary)] shadow-[3px_3px_0_var(--ink-shadow)]">
          {copy.preloader.yearBadge}
        </span>
      </div>

      {/* Center Split: Counter + Cursor Swarm | Tilted Terminal Card */}
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-8 md:grid-cols-12">
        <div className="flex flex-col items-center gap-4 text-center md:col-span-6 md:items-start md:text-left">
          <div className="flex items-center gap-5">
            <p className="font-mono text-[clamp(3.6rem,9vw,6.2rem)] font-extrabold italic leading-none tracking-tight text-[var(--accent-vermilion)] [text-shadow:5px_5px_0_var(--ink-shadow)] tabular-nums">
              {String(percent).padStart(2, "0")}%
            </p>
            <div className="relative hidden h-28 w-28 items-center justify-center sm:flex" aria-hidden="true">
              <div className="swarm-ring-inner pointer-events-none absolute inset-0 flex items-center justify-center">
                {innerCursors.map((c) => (
                  <div
                    key={c.id}
                    style={{
                      transform: `rotate(${c.angleDeg}deg) translateY(-${
                        exiting ? c.radiusPx + 55 : c.radiusPx
                      }px) rotate(-145deg)`,
                      opacity: exiting ? 0 : 1,
                    }}
                    className="absolute transition-all duration-400"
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
                        exiting ? c.radiusPx + 70 : c.radiusPx
                      }px) rotate(-145deg) scale(0.9)`,
                      opacity: exiting ? 0 : 0.85,
                    }}
                    className="absolute transition-all duration-400"
                  >
                    <InkPointer accent={c.accent} />
                  </div>
                ))}
              </div>
              <span className="h-9 w-11 border-2 border-[var(--ink-border)] bg-[var(--ink-primary)] font-mono text-[11px] font-extrabold italic leading-8 text-center text-[var(--surface-paper)]">
                {PROFILE.brandMark}
              </span>
            </div>
          </div>

          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--ink-muted)]">
            {copy.preloader.caption}
          </p>
        </div>

        <div className="md:col-span-6">
          <div className="border-2 border-[var(--ink-border)] bg-[#111114] text-[#f5f4ef] shadow-[8px_8px_0_var(--accent-vermilion)] md:rotate-[1.5deg]">
            <div className="flex items-center justify-between border-b-2 border-[#f5f4ef]/20 px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
              </div>
              <span className="font-mono text-[11px] font-semibold text-[#b2b0bc]">
                {copy.preloader.terminalTitle}
              </span>
            </div>

            <div className="space-y-2 p-5 font-mono text-xs leading-relaxed sm:text-sm">
              <p className="text-[#ef4444]">{copy.preloader.terminalCmd}</p>
              <p className="font-bold text-white">{copy.preloader.terminalGreeting}</p>
              <ul className="space-y-1 pt-1">
                {copy.preloader.terminalChecks.map((line, i) => (
                  <li
                    key={line}
                    className={`flex items-center gap-2 transition-all duration-300 ${
                      i < checksShown ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
                    }`}
                  >
                    <span className="font-bold text-[#ef4444]">[OK]</span>
                    <span className="text-[#e4e2dc]">{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Progress Bar */}
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-extrabold text-[var(--ink-primary)]">{PROFILE.fullName}</p>
          <p className="font-mono text-xs text-[var(--ink-muted)]">{copy.preloader.roleLine}</p>
        </div>

        <sakuga-progress ref={progressRef} label={copy.preloader.label} />
      </div>
    </div>
  );
}
