import { useEffect, useState } from "react";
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
    return () => {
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

      <header className="sticky top-0 z-40 h-16 border-b-2 border-[var(--ink-border)] bg-[var(--surface-paper)]/95 backdrop-blur-sm">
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
              className="flex min-w-0 items-center gap-2.5 text-[var(--ink-primary)] no-underline"
            >
              <span className="inline-flex h-9 w-11 shrink-0 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] font-mono text-xs font-extrabold italic tracking-tight text-white shadow-[2px_2px_0_var(--ink-shadow)]">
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
                className="relative py-2 text-sm font-bold text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-vermilion)]"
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
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Left Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          id="mobile-nav-drawer"
        >
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex h-dvh w-72 max-w-[85vw] flex-col border-r-2 border-[var(--ink-border)] bg-[var(--surface-paper)] p-5 shadow-[6px_0_0_var(--ink-shadow)]">
            <div className="flex items-center justify-between border-b-2 border-[var(--ink-border)] pb-4">
              <span className="font-mono text-sm font-extrabold tracking-tight text-[var(--ink-primary)]">
                {PROFILE.fullName}
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label={copy.nav.closeMenu}
                className="inline-flex h-11 w-11 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-5 flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className="flex min-h-12 items-center border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-4 text-base font-bold text-[var(--ink-primary)] shadow-[3px_3px_0_var(--ink-shadow)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-auto border-t-2 border-[var(--ink-border)] pt-4">
              <a
                href={PROFILE.cvUrl}
                download
                className="flex min-h-12 w-full items-center justify-center gap-2 border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] px-4 text-sm font-extrabold italic text-white shadow-[3px_3px_0_var(--ink-shadow)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {copy.nav.mobileCv}
              </a>
            </div>
          </aside>
        </div>
      )}

      {/* Sticky Mobile Quick-Action Bar */}
      <div className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t-2 border-[var(--ink-border)] bg-[var(--surface-paper)] px-4 pt-2.5 md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
          <a
            href="#projects"
            className="flex min-h-11 items-center justify-center gap-2 border-2 border-[var(--ink-border)] bg-[var(--accent-vermilion)] px-3 text-sm font-extrabold italic text-white shadow-[3px_3px_0_var(--ink-shadow)]"
          >
            <FolderKanban className="h-4 w-4" aria-hidden="true" />
            {copy.nav.mobilePrimary}
          </a>
          <a
            href={PROFILE.cvUrl}
            download
            className="flex min-h-11 items-center justify-center gap-2 border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-3 text-sm font-bold text-[var(--ink-primary)] shadow-[3px_3px_0_var(--ink-shadow)]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {copy.nav.mobileCv}
          </a>
        </div>
      </div>
    </>
  );
}
