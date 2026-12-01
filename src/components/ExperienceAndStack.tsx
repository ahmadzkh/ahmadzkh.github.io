import { PROFILE } from "../data/profile";
import type { Lang } from "../data/types";
import type { UiCopy } from "../data/uiCopy";
import { RevealPanel } from "./RevealPanel";

interface ExperienceAndStackProps {
  lang: Lang;
  copy: UiCopy;
}

export function ExperienceAndStack({ lang, copy }: ExperienceAndStackProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="border-b-2 border-[var(--ink-border)] pb-5">
        <h2
          id="experience-heading"
          className="text-3xl font-extrabold italic tracking-tight text-[var(--ink-primary)] sm:text-4xl"
        >
          {copy.experience.heading}
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left 7 Columns: Work Timeline & Education */}
        <RevealPanel className="min-w-0 space-y-10 lg:col-span-7">
          <div>
            <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              {copy.experience.workHeading}
            </h3>

            <ol className="mt-5 divide-y-2 divide-[var(--ink-border)] border-t-2 border-b-2 border-[var(--ink-border)]">
              {PROFILE.experiences.map((exp) => (
                <li key={exp.id} className="space-y-3 py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h4 className="text-lg font-extrabold text-[var(--ink-primary)]">
                        {exp.role[lang]}
                      </h4>
                      {exp.active && (
                        <span className="border border-[var(--accent-vermilion)] bg-[var(--accent-vermilion-soft)] px-2 py-0.5 font-mono text-xs font-extrabold text-[var(--accent-vermilion)]">
                          {copy.experience.activeStatus}
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-sm font-bold tabular-nums text-[var(--ink-muted)]">
                      {exp.period[lang]}
                    </span>
                  </div>

                  <p className="text-sm font-bold text-[var(--ink-muted)]">
                    {exp.organization} · {exp.location}
                  </p>

                  {exp.progression && (
                    <div className="flex flex-col gap-1.5 border-y border-[var(--ink-hairline)] bg-[var(--surface-subtle)]/70 px-3.5 py-2.5 text-xs">
                      {exp.progression.map((stage) => (
                        <div
                          key={stage.role.en}
                          className="flex flex-wrap items-baseline justify-between gap-2"
                        >
                          <span className="font-bold text-[var(--ink-primary)]">
                            {stage.role[lang]}
                          </span>
                          <span className="font-mono font-semibold tabular-nums text-[var(--ink-muted)]">
                            {stage.period[lang]}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="text-base leading-relaxed text-[var(--ink-primary)]">
                    {exp.summary[lang]}
                  </p>

                  <ul className="list-disc space-y-1 pl-5 text-sm text-[var(--ink-muted)]">
                    {exp.highlights[lang].map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              {copy.experience.eduHeading}
            </h3>

            <div className="mt-4 divide-y border-t-2 border-b-2 border-[var(--ink-border)] divide-[var(--ink-hairline)]">
              {PROFILE.education.map((edu) => (
                <div key={edu.id} className="space-y-1.5 py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base font-extrabold text-[var(--ink-primary)]">
                      {edu.degree[lang]}
                    </h4>
                    <span className="font-mono text-sm font-bold tabular-nums text-[var(--ink-muted)]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[var(--ink-muted)]">
                    {edu.institution}
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--ink-primary)]">
                    {edu.detail[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </RevealPanel>

        {/* Right 5 Columns: Profile Note & Structured Capability Matrix */}
        <RevealPanel delayMs={120} className="min-w-0 lg:col-span-5">
          <aside className="manga-panel divide-y-2 divide-[var(--ink-border)]">
            <div className="bg-[var(--surface-subtle)] p-6">
              <p className="text-base leading-relaxed text-[var(--ink-primary)]">
                {PROFILE.about.bio[lang]}
              </p>
            </div>

            <div className="p-6">
              <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                {copy.experience.stackHeading}
              </h3>

              <div className="mt-5 divide-y divide-[var(--ink-hairline)]">
                {PROFILE.capabilities.map((group) => (
                  <div key={group.id} className="space-y-2 py-4 first:pt-0 last:pb-0">
                    <h4 className="text-base font-extrabold text-[var(--ink-primary)]">
                      {group.title[lang]}
                    </h4>
                    <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                      {group.focus[lang]}
                    </p>
                    <p className="font-mono text-xs font-semibold leading-relaxed text-[var(--ink-primary)]">
                      {group.tools.join(" / ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6">
              <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                {copy.experience.languagesHeading}
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm font-semibold text-[var(--ink-primary)]">
                {PROFILE.spokenLanguages[lang].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </aside>
        </RevealPanel>
      </div>
    </section>
  );
}
