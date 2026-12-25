import { useEffect, useRef, useState } from "react";
import { Download, FolderKanban, Menu, Moon, Sun, X } from "lucide-react";
import { PROFILE } from "../data/profile";
import type { Lang } from "../data/types";
import type { UiCopy } from "../data/uiCopy";
import { lockScroll, scrollToTarget, unlockScroll } from "../lib/motion";

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  copy: UiCopy;
}

const SECTION_IDS = [
  "about",
  "contents",
  "projects",
  "experience",
  "credentials",
  "moments",
  "contact",
] as const;

export function Navbar({ lang, onToggleLang, theme, onToggleTheme, copy }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeId, setActiveId] = useState<string>("");
  const closeDrawerBtnRef = useRef<HTMLButtonElement>(null);

  const navItems = [
    { href: "#about", id: "about", label: copy.nav.about },
    { href: "#contents", id: "contents", label: copy.nav.contents },
    { href: "#projects", id: "projects", label: copy.nav.projects },
    { href: "#experience", id: "experience", label: copy.nav.experience },
    { href: "#credentials", id: "credentials", label: copy.nav.credentials },
    { href: "#moments", id: "moments", label: copy.nav.moments },
    { href: "#contact", id: "contact", label: copy.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
      setScrollPct(pct);

      let current = "";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.38) {
          current = id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    lockScroll();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => closeDrawerBtnRef.current?.focus(), 140);
    return () => {
      window.clearTimeout(focusTimer);
      unlockScroll();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setDrawerOpen(false);
    scrollToTarget(href);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border-2 focus:border-[var(--ink-border)] focus:bg-[var(--surface-panel)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[var(--ink-primary)]"
      >
        {copy.skipToContent}
      </a>

      {/* Floating Manga Pill Header */}
      <header className="pointer-events-none fixed inset-x-0 top-3 z-40 px-3 sm:px-5">
        <div className="pointer-events-auto mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 rounded-full border-2 border-[var(--ink-border)] bg-[var(--surface-paper)]/95 px-2.5 shadow-[4px_4px_0_var(--ink-shadow)] backdrop-blur-sm transition-colors duration-300 sm:px-3.5">
          {/* Left: Hamburger + Brand */}
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={copy.nav.openMenu}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="manga-spring-btn inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)] lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#top"
              onClick={(e) => handleAnchor(e, "#top")}
              className="group flex shrink-0 items-center gap-2 text-[var(--ink-primary)] no-underline"
            >
              <span className="inline-flex h-9 w-11 items-center justify-center rounded-full border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] font-mono text-xs font-extrabold italic tracking-tight text-white transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
                {PROFILE.brandMark}
              </span>
              <span className="hidden truncate text-sm font-extrabold tracking-tight sm:inline lg:hidden xl:inline">
                {PROFILE.fullName}
              </span>
            </a>
          </div>

          {/* Center: Desktop Nav Links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleAnchor(e, item.href)}
                  className={`rounded-full px-3 py-1.5 text-xs font-extrabold tracking-tight transition-all duration-200 ${
                    isActive
                      ? "border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] text-white shadow-[2px_2px_0_var(--ink-shadow)]"
                      : "border-2 border-transparent text-[var(--ink-primary)] hover:border-[var(--ink-border)] hover:bg-[var(--surface-subtle)]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Scroll % + Lang + Theme + CV */}
          <div className="flex shrink-0 items-center gap-1.5">
            <span
              aria-hidden="true"
              className="hidden h-9 min-w-[3.4rem] items-center justify-center rounded-full border-2 border-[var(--ink-border)] bg-[var(--surface-subtle)] px-2 font-mono text-[11px] font-extrabold tabular-nums text-[var(--ink-primary)] sm:inline-flex"
            >
              {String(scrollPct).padStart(2, "0")}%
            </span>

            <button
              type="button"
              onClick={onToggleLang}
              aria-label={copy.nav.switchLang}
              className="manga-spring-btn inline-flex h-10 min-w-10 items-center justify-center rounded-full border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-2.5 font-mono text-xs font-extrabold text-[var(--ink-primary)]"
            >
              {lang === "en" ? "ID" : "EN"}
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === "light" ? copy.nav.switchThemeDark : copy.nav.switchThemeLight}
              className="manga-spring-btn inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)]"
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <a
              href={PROFILE.cvUrl}
              download
              className="manga-spring-btn hidden h-10 items-center gap-1.5 rounded-full border-2 border-[var(--ink-border)] bg-[var(--ink-primary)] px-3.5 text-xs font-extrabold italic text-[var(--surface-paper)] sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              CV
            </a>
          </div>
        </div>
      </header>

      {/* Smooth Slide-In Mobile Left Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal={drawerOpen}
        aria-hidden={!drawerOpen}
        aria-label="Mobile navigation"
        className={`fixed inset-0 z-50 flex lg:hidden transition-[visibility] duration-[420ms] ${
          drawerOpen ? "pointer-events-auto visible" : "pointer-events-none invisible"
        }`}
      >
        <div
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
          className={`fixed inset-0 bg-black/65 transition-opacity duration-[420ms] ease-out ${
            drawerOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          className={`relative z-10 flex h-dvh w-76 max-w-[85vw] flex-col border-r-2 border-[var(--ink-border)] bg-[var(--surface-paper)] p-5 shadow-[8px_0_0_var(--ink-shadow)] transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            drawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b-2 border-[var(--ink-border)] pb-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-10 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] font-mono text-xs font-extrabold italic text-white">
                {PROFILE.brandMark}
              </span>
              <span className="font-mono text-xs font-extrabold tracking-tight text-[var(--ink-primary)]">
                {PROFILE.fullName}
              </span>
            </div>
            <button
              ref={closeDrawerBtnRef}
              type="button"
              tabIndex={drawerOpen ? 0 : -1}
              onClick={() => setDrawerOpen(false)}
              aria-label={copy.nav.closeMenu}
              className="manga-spring-btn inline-flex h-10 w-10 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)] shadow-[2px_2px_0_var(--ink-shadow)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="mt-5 flex flex-col gap-2.5 overflow-y-auto">
            {navItems.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                tabIndex={drawerOpen ? 0 : -1}
                onClick={(e) => handleAnchor(e, item.href)}
                style={{
                  transitionDelay: drawerOpen ? `${60 + idx * 45}ms` : "0ms",
                }}
                className={`manga-spring-btn flex min-h-11 items-center justify-between border-2 border-[var(--ink-border)] px-4 text-sm font-extrabold shadow-[3px_3px_0_var(--ink-shadow)] transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  activeId === item.id
                    ? "bg-[var(--accent-vermilion)] text-white"
                    : "bg-[var(--surface-panel)] text-[var(--ink-primary)]"
                } ${drawerOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"}`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] opacity-75">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-auto border-t-2 border-[var(--ink-border)] pt-4">
            <a
              href={PROFILE.cvUrl}
              download
              tabIndex={drawerOpen ? 0 : -1}
              className="manga-spring-btn flex min-h-11 w-full items-center justify-center gap-2 border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] px-4 text-sm font-extrabold italic text-white shadow-[3px_3px_0_var(--ink-shadow)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {copy.nav.mobileCv}
            </a>
          </div>
        </aside>
      </div>

      {/* Sticky Mobile Quick-Action Bar */}
      <div className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t-2 border-[var(--ink-border)] bg-[var(--surface-paper)] px-4 pt-2.5 md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
          <a
            href="#projects"
            onClick={(e) => handleAnchor(e, "#projects")}
            className="manga-spring-btn flex min-h-11 items-center justify-center gap-2 border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] px-3 text-sm font-extrabold italic text-white shadow-[3px_3px_0_var(--ink-shadow)]"
          >
            <FolderKanban className="h-4 w-4" aria-hidden="true" />
            {copy.nav.mobilePrimary}
          </a>
          <a
            href={PROFILE.cvUrl}
            download
            className="manga-spring-btn flex min-h-11 items-center justify-center gap-2 border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-3 text-sm font-bold text-[var(--ink-primary)] shadow-[3px_3px_0_var(--ink-shadow)]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {copy.nav.mobileCv}
          </a>
        </div>
      </div>
    </>
  );
}
