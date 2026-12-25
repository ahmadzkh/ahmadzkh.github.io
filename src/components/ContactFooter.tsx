import { useEffect, useRef, useState } from "react";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { PROFILE } from "../data/profile";
import type { Lang } from "../data/types";
import type { UiCopy } from "../data/uiCopy";
import { scrollToTarget } from "../lib/motion";
import type { SakugaButtonElement, SakugaToastElement } from "../lib/sakuga/register";

interface ContactFooterProps {
  lang: Lang;
  copy: UiCopy;
}

const GithubGlyph = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedinGlyph = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const InstagramGlyph = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

function getWibTimeString(): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "--:--";
  }
}

export function ContactFooter({ lang, copy }: ContactFooterProps) {
  const toastRef = useRef<SakugaToastElement>(null);
  const copyBtnRef = useRef<SakugaButtonElement>(null);
  const [wibTime, setWibTime] = useState(getWibTimeString);

  useEffect(() => {
    const id = window.setInterval(() => setWibTime(getWibTimeString()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      copyBtnRef.current?.done?.();
      toastRef.current?.show(copy.contact.copiedToast);
    } catch {
      toastRef.current?.show(copy.contact.copyFailedToast);
    }
  };

  const marqueeRepeat = Array.from({ length: 8 });

  return (
    <>
      <div className="manga-checker-bar" aria-hidden="true" />
      <div className="manga-marquee py-2.5" aria-hidden="true">
        <div className="manga-marquee-track font-mono text-xs font-extrabold uppercase tracking-widest sm:text-sm">
          {marqueeRepeat.map((_, idx) => (
            <span key={idx} className="mr-6 inline-flex items-center gap-6">
              <span>{copy.contact.marquee}</span>
              <span className="text-[var(--accent-vermilion)]">◆</span>
            </span>
          ))}
        </div>
      </div>

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="manga-grid-bg mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20"
      >
        <div className="manga-panel grid grid-cols-1 overflow-hidden lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 p-6 sm:p-10 lg:col-span-7">
            <div className="space-y-4">
              <h2
                id="contact-heading"
                className="text-[clamp(2rem,5vw,3.5rem)] font-extrabold italic leading-[0.98] tracking-tight text-[var(--accent-vermilion)] [text-shadow:3px_3px_0_var(--ink-shadow)]"
              >
                {copy.contact.heading}
              </h2>
              <p className="max-w-[52ch] text-base leading-relaxed text-[var(--ink-muted)]">
                {copy.contact.lead}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <sakuga-button
                ref={copyBtnRef}
                className="sk-vermilion"
                onClick={handleCopyEmail}
              >
                {copy.contact.copyEmail}
              </sakuga-button>

              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-[var(--ink-primary)] underline decoration-2 underline-offset-4 hover:text-[var(--accent-vermilion)]"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="break-all">{PROFILE.contact.email}</span>
              </a>
            </div>
          </div>

          <div className="manga-halftone flex flex-col justify-between gap-6 border-t-2 border-[var(--ink-border)] bg-[var(--surface-subtle)] p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l-2">
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="font-mono text-xs font-bold uppercase text-[var(--ink-muted)]">
                  {copy.contact.phoneLabel}
                </dt>
                <dd className="mt-1">
                  <a
                    href={PROFILE.contact.phoneHref}
                    className="inline-flex min-h-10 items-center gap-2 font-mono text-sm font-bold tabular-nums text-[var(--ink-primary)] hover:text-[var(--accent-vermilion)]"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {PROFILE.contact.phone}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="font-mono text-xs font-bold uppercase text-[var(--ink-muted)]">
                  {copy.contact.locationLabel}
                </dt>
                <dd className="mt-1 flex items-center gap-2 font-semibold text-[var(--ink-primary)]">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{PROFILE.contact.location[lang]}</span>
                </dd>
              </div>

              <div>
                <dt className="font-mono text-xs font-bold uppercase text-[var(--ink-muted)]">
                  {copy.contact.localTimeLabel}
                </dt>
                <dd className="mt-1 font-mono text-sm font-extrabold tabular-nums text-[var(--accent-vermilion)]">
                  {wibTime} WIB (UTC+7)
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-3 border-t border-[var(--ink-hairline)] pt-4">
              <a
                href={PROFILE.contact.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="manga-spring-btn inline-flex h-11 w-11 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)] shadow-[2px_2px_0_var(--ink-shadow)]"
              >
                <GithubGlyph />
              </a>
              <a
                href={PROFILE.contact.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="manga-spring-btn inline-flex h-11 w-11 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)] shadow-[2px_2px_0_var(--ink-shadow)]"
              >
                <LinkedinGlyph />
              </a>
              <a
                href={PROFILE.contact.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile"
                className="manga-spring-btn inline-flex h-11 w-11 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)] shadow-[2px_2px_0_var(--ink-shadow)]"
              >
                <InstagramGlyph />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t-2 border-[var(--ink-border)] bg-[#111114] pb-24 pt-10 text-[#f5f4ef] md:pb-10">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:grid-cols-3 sm:px-6">
          <div className="space-y-3">
            <h3 className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#ef4444]">
              {copy.contact.navHeading}
            </h3>
            <ul className="grid grid-cols-2 gap-1.5 text-sm font-semibold text-[#e4e2dc]">
              {[
                { href: "#about", label: copy.nav.about },
                { href: "#projects", label: copy.nav.projects },
                { href: "#experience", label: copy.nav.experience },
                { href: "#credentials", label: copy.nav.credentials },
                { href: "#moments", label: copy.nav.moments },
                { href: "#contact", label: copy.nav.contact },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToTarget(l.href);
                    }}
                    className="hover:text-[#ef4444]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#ef4444]">
              {copy.contact.socialHeading}
            </h3>
            <div className="flex flex-col gap-1.5 text-sm font-semibold text-[#e4e2dc]">
              <a href={`mailto:${PROFILE.contact.email}`} className="break-all hover:text-[#ef4444]">
                {PROFILE.contact.email}
              </a>
              <a
                href={PROFILE.contact.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ef4444]"
              >
                LinkedIn / ahmadzkh
              </a>
              <a
                href={PROFILE.contact.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ef4444]"
              >
                GitHub / ahmadzkh
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:items-end sm:text-right">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#b2b0bc]">
                {PROFILE.contact.location[lang]}
              </p>
              <p className="mt-1 font-mono text-sm font-extrabold tabular-nums text-[#ef4444]">
                {wibTime} WIB
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollToTarget(0)}
              className="inline-flex w-fit items-center gap-1.5 border-2 border-[#f5f4ef] bg-[#ef4444] px-3.5 py-2 font-mono text-xs font-extrabold text-[#111114] transition-transform hover:-translate-y-0.5"
            >
              <span>{copy.contact.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-6xl border-t border-[#f5f4ef]/15 px-4 pt-5 sm:px-6">
          <p className="font-mono text-xs font-semibold tabular-nums text-[#b2b0bc]">
            © {new Date().getFullYear()} {copy.contact.footerRights}
          </p>
        </div>
      </footer>

      <sakuga-toast
        ref={toastRef}
        className="fixed right-4 bottom-20 z-50 md:right-6 md:bottom-6"
      />
    </>
  );
}
