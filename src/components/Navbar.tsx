import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X, Download, FolderKanban } from "lucide-react";
import { PROFILE } from "../data/profile";
import type { Lang } from "../data/types";
import type { UiCopy } from "../data/uiCopy";

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  copy: UiCopy;
}

export function Navbar({ lang, onToggleLang, theme, onToggleTheme, copy }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeDrawerBtnRef = useRef<HTMLButtonElement>(null);

  const navItems = [
    { href: "#projects", label: copy.nav.projects },
    { href: "#experience", label: copy.nav.experience },
    { href: "#credentials", label: copy.nav.credentials },
    { href: "#contact", label: copy.nav.contact },
  ];

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => closeDrawerBtnRef.current?.focus(), 140);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border-2 focus:border-[var(--ink-border)] focus:bg-[var(--surface-panel)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[var(--ink-primary)]"
      >
        {copy.skipToContent}
      </a>

      <header className="sticky top-0 z-40 h-16 border-b-2 border-[var(--ink-border)] bg-[var(--surface-paper)]/95 backdrop-blur-sm transition-colors duration-300">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={copy.nav.openMenu}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="manga-spring-btn inline-flex h-11 w-11 shrink-0 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)] shadow-[2px_2px_0_var(--ink-shadow)] md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>

            <a
              href="#top"
              className="group flex min-w-0 items-center gap-2.5 text-[var(--ink-primary)] no-underline"
            >
              <span className="inline-flex h-9 w-11 shrink-0 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] font-mono text-xs font-extrabold italic tracking-tight text-white shadow-[2px_2px_0_var(--ink-shadow)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-3 group-hover:scale-105">
                {PROFILE.brandMark}
              </span>
              <span className="truncate text-base font-extrabold tracking-tight sm:text-lg">
                {PROFILE.fullName}
              </span>
            </a>
          </div>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-ink-link py-2 text-sm font-bold text-[var(--ink-primary)] transition-colors duration-200 hover:text-[var(--accent-vermilion)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={copy.nav.switchLang}
              className="manga-spring-btn inline-flex h-11 min-w-11 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-3 font-mono text-[13px] font-bold text-[var(--ink-primary)] shadow-[2px_2px_0_var(--ink-shadow)]"
            >
              {lang === "en" ? "ID" : "EN"}
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === "light" ? copy.nav.switchThemeDark : copy.nav.switchThemeLight}
              className="manga-spring-btn inline-flex h-11 w-11 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)] shadow-[2px_2px_0_var(--ink-shadow)]"
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4 transition-transform duration-300" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4 transition-transform duration-300" aria-hidden="true" />
              )}
            </button>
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
        className={`fixed inset-0 z-50 flex md:hidden transition-[visibility] duration-[450ms] ${
          drawerOpen ? "pointer-events-auto visible" : "pointer-events-none invisible"
        }`}
      >
        <div
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
          className={`fixed inset-0 bg-black/65 transition-opacity duration-[450ms] ease-out ${
            drawerOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          className={`relative z-10 flex h-dvh w-76 max-w-[85vw] flex-col border-r-2 border-[var(--ink-border)] bg-[var(--surface-paper)] p-5 shadow-[8px_0_0_var(--ink-shadow)] transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            drawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b-2 border-[var(--ink-border)] pb-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-10 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] font-mono text-xs font-extrabold italic text-white">
                {PROFILE.brandMark}
              </span>
              <span className="font-mono text-sm font-extrabold tracking-tight text-[var(--ink-primary)]">
                {PROFILE.fullName}
              </span>
            </div>
            <button
              ref={closeDrawerBtnRef}
              type="button"
              tabIndex={drawerOpen ? 0 : -1}
              onClick={() => setDrawerOpen(false)}
              aria-label={copy.nav.closeMenu}
              className="manga-spring-btn inline-flex h-11 w-11 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)] shadow-[2px_2px_0_var(--ink-shadow)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="mt-6 flex flex-col gap-3">
            {navItems.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                tabIndex={drawerOpen ? 0 : -1}
                onClick={() => setDrawerOpen(false)}
                style={{
                  transitionDelay: drawerOpen ? `${90 + idx * 60}ms` : "0ms",
                }}
                className={`manga-spring-btn flex min-h-12 items-center justify-between border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-4 text-base font-extrabold text-[var(--ink-primary)] shadow-[3px_3px_0_var(--ink-shadow)] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  drawerOpen ? "translate-x-0 opacity-100" : "-translate-x-5 opacity-0"
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </a>
            ))}
          </nav>

          <div
            style={{ transitionDelay: drawerOpen ? "340ms" : "0ms" }}
            className={`mt-auto border-t-2 border-[var(--ink-border)] pt-4 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              drawerOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            <a
              href={PROFILE.cvUrl}
              download
              tabIndex={drawerOpen ? 0 : -1}
              className="manga-spring-btn flex min-h-12 w-full items-center justify-center gap-2 border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] px-4 text-sm font-extrabold italic text-white shadow-[3px_3px_0_var(--ink-shadow)]"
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
