import { Award, ZoomIn } from "lucide-react";
import {
  COMPETENCY_RECORDS,
  PROGATE_LEDGER,
  VISUAL_CERTIFICATES,
  type VisualCertificate,
} from "../data/credentials";
import type { Lang } from "../data/types";
import type { UiCopy } from "../data/uiCopy";
import type { LightboxSession } from "./InteractiveLightbox";
import { RevealPanel } from "./RevealPanel";
import { SmartMedia } from "./SmartMedia";

interface CredentialsLedgerProps {
  lang: Lang;
  copy: UiCopy;
  onOpenLightbox: (session: LightboxSession) => void;
}

export function CredentialsLedger({ lang, copy, onOpenLightbox }: CredentialsLedgerProps) {
  const openCertificate = (cert: VisualCertificate) => {
    onOpenLightbox({
      title: cert.title[lang],
      slides: [
        {
          id: cert.id,
          src: cert.src,
          width: cert.width,
          height: cert.height,
          alt: cert.title,
          caption: {
            en: `${cert.title.en} (${cert.issuer}, ${cert.year})`,
            id: `${cert.title.id} (${cert.issuer}, ${cert.year})`,
          },
        },
      ],
      initialIndex: 0,
    });
  };

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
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

        <RevealPanel>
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
        </RevealPanel>
      </div>

      {/* Block 2: Verified Visual Certificates (.webp + Lightbox) */}
      <div className="mt-12 space-y-4">
        <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-[var(--ink-muted)]">
          {copy.credentials.visualsHeading}
        </h3>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VISUAL_CERTIFICATES.map((cert, idx) => (
            <RevealPanel key={cert.id} delayMs={idx * 75}>
              <article className="manga-panel manga-panel-hover flex h-full min-w-0 flex-col overflow-hidden">
              <button
                type="button"
                onClick={() => openCertificate(cert)}
                aria-label={`${copy.credentials.inspectCert}: ${cert.title[lang]}`}
                className="group relative block w-full cursor-zoom-in border-b-2 border-[var(--ink-border)] text-left"
              >
                <SmartMedia
                  src={cert.src}
                  alt={cert.title[lang]}
                  width={cert.width}
                  height={cert.height}
                  aspectClass="aspect-[4/3]"
                  imgClassName="object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                  errorTitle={copy.projects.imageErrorTitle}
                  errorHint={copy.projects.imageErrorHint}
                  retryLabel={copy.projects.imageRetry}
                />
                <span className="absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)] shadow-[2px_2px_0_var(--ink-shadow)]">
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between gap-2 p-4">
                <h4 className="text-sm font-extrabold leading-snug text-[var(--ink-primary)]">
                  {cert.title[lang]}
                </h4>
                <p className="font-mono text-xs font-semibold tabular-nums text-[var(--ink-muted)]">
                  {cert.issuer} · {cert.year}
                </p>
              </div>
            </article>
            </RevealPanel>
          ))}
        </div>
      </div>

      {/* Block 3: Foundational Course Ledger (Progate 2020 Text-Only Index) */}
      <div className="mt-12 space-y-4">
        <div className="space-y-1">
          <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-[var(--ink-muted)]">
            {copy.credentials.ledgerHeading}
          </h3>
          <p className="max-w-[65ch] text-sm text-[var(--ink-muted)]">
            {copy.credentials.ledgerNote}
          </p>
        </div>

        <details className="manga-panel-flat sm:hidden">
          <summary className="cursor-pointer p-4 text-sm font-bold text-[var(--ink-primary)]">{copy.credentials.ledgerExpand}</summary>
          <div className="divide-y divide-[var(--ink-hairline)] border-t border-[var(--ink-hairline)]">
            {PROGATE_LEDGER.map((item) => (
              <div key={item.id} className="space-y-1 p-4 text-sm">
                <p className="font-bold text-[var(--ink-primary)]">{item.course}</p>
                <p className="text-[var(--ink-muted)]">{item.issuer} · {item.year}</p>
                <p className="text-[var(--ink-muted)]">{item.track[lang]}</p>
              </div>
            ))}
          </div>
        </details>
        <div className="manga-panel-flat hidden overflow-x-auto sm:block">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-[var(--ink-border)] bg-[var(--surface-subtle)] font-mono text-xs font-bold uppercase text-[var(--ink-primary)]">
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
                  className="transition-colors hover:bg-[var(--surface-subtle)]/70"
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
    </section>
  );
}
