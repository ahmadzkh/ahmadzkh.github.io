import { useEffect, useRef } from "react";
import { Award, Briefcase, Camera, FolderKanban } from "lucide-react";
import type { UiCopy } from "../data/uiCopy";
import { gsap, prefersReducedMotion, scrollToTarget } from "../lib/motion";

interface TableOfContentsProps {
  copy: UiCopy;
}

const FOLDER_ICONS = [FolderKanban, Briefcase, Award, Camera] as const;

const FOLDER_PREVIEWS = [
  "/images/projects/sentirank.webp?v=2",
  "/images/moments/lepkom-teaching-lab.webp",
  "/images/certificates/coding-camp-dbs-2025.webp",
  "/images/moments/lepkom-assistants-1.webp",
] as const;

export function TableOfContents({ copy }: TableOfContentsProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".toc-folder-card",
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.09,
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

  const marqueeRepeat = Array.from({ length: 10 });

  return (
    <section
      id="contents"
      ref={sectionRef}
      aria-labelledby="toc-heading"
      className="manga-grid-bg relative overflow-hidden border-b-2 border-[var(--ink-border)] bg-[var(--surface-subtle)] pb-14 sm:pb-20"
    >
      <div className="manga-marquee-vermilion py-2" aria-hidden="true">
        <div className="manga-marquee-track font-mono text-xs font-extrabold uppercase tracking-widest">
          {marqueeRepeat.map((_, idx) => (
            <span key={idx} className="mr-6 inline-flex items-center gap-6">
              <span>{copy.toc.marquee}</span>
              <span>+</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">
        <div className="flex flex-col items-start gap-3">
          <h2
            id="toc-heading"
            className="text-3xl font-extrabold italic tracking-tight text-[var(--ink-primary)] sm:text-5xl"
          >
            {copy.toc.headingPrefix}{" "}
            <span className="figma-frame inline-block px-3 py-0.5 text-[var(--accent-vermilion)]">
              {copy.toc.headingHighlight}
              <span className="figma-handle -top-1.5 -left-1.5" aria-hidden="true" />
              <span className="figma-handle -top-1.5 -right-1.5" aria-hidden="true" />
              <span className="figma-handle -bottom-1.5 -left-1.5" aria-hidden="true" />
              <span className="figma-handle -right-1.5 -bottom-1.5" aria-hidden="true" />
            </span>
          </h2>
          <p className="max-w-[56ch] text-sm font-medium text-[var(--ink-muted)] sm:text-base">
            {copy.toc.sub}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {copy.toc.folders.map((folder, idx) => {
            const Icon = FOLDER_ICONS[idx] ?? FolderKanban;
            const preview = FOLDER_PREVIEWS[idx] ?? FOLDER_PREVIEWS[0];
            return (
              <button
                key={folder.num}
                type="button"
                onClick={() => scrollToTarget(folder.target)}
                className="toc-folder-card group relative flex flex-col pt-6 text-left focus-visible:outline-offset-4"
              >
                {/* Rising Folder Preview Card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-5 left-5 z-0 h-20 overflow-hidden border-2 border-[var(--ink-border)] bg-white shadow-[2px_2px_0_var(--ink-shadow)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-4 group-hover:-rotate-2"
                >
                  <img
                    src={preview}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                {/* Folder Tab */}
                <span className="relative z-10 ml-3 inline-flex w-fit items-center gap-1.5 border-x-2 border-t-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] px-3 py-1 font-mono text-xs font-extrabold text-white">
                  {folder.num}
                </span>

                {/* Folder Pocket Body */}
                <div className="manga-panel relative z-10 flex w-full flex-1 flex-col justify-between gap-4 bg-[var(--surface-panel)] p-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-6 w-6 text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-vermilion)]"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs font-bold text-[var(--ink-muted)] transition-transform group-hover:translate-x-1">
                      -&gt;
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-lg font-extrabold text-[var(--ink-primary)]">
                      {folder.label}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--ink-muted)]">{folder.desc}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
