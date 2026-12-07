import { education, experience, openSource } from "../content/portfolioContent";
import SectionHeading from "../components/SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="border-b border-ledger-line py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={experience.eyebrow} heading={experience.heading} />

        <div className="mt-10 space-y-12">
          {experience.roles.map((role) => (
            <article key={role.company} className="max-w-3xl">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-display text-xl font-medium text-ink sm:text-2xl">
                  {role.title} <span className="text-slate">&middot; {role.company}</span>
                </h3>
                <p className="font-mono text-xs tracking-wide text-slate">{role.period}</p>
              </div>

              {role.summary && (
                <p className="mt-3 text-sm leading-relaxed text-ink/80 sm:text-[15px]">
                  {role.summary}
                </p>
              )}

              {(role.bullets ?? []).length > 0 && (
              <ul className="mt-5 space-y-3">
                {(role.bullets ?? []).map((b) => (
                  <li key={b.label} className="text-sm leading-relaxed text-ink/80 sm:text-[15px]">
                    <span className="font-medium text-ink">{b.label}: </span>
                    {b.text}
                  </li>
                ))}
              </ul>
              )}

              {(role.stack ?? []).length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
                {(role.stack ?? []).map((t) => (
                  <li
                    key={t}
                    className="border border-ledger-line px-2 py-1 font-mono text-[11px] text-slate"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              )}
            </article>
          ))}
        </div>

        <div className="mt-12 max-w-3xl border-t border-ledger-line pt-8">
          <p className="font-mono text-xs tracking-wide text-slate">OPEN SOURCE</p>
          <div className="mt-3 space-y-8">
            {openSource.map((oss) => (
              <article key={oss.project}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="font-display text-lg font-medium text-ink sm:text-xl">
                    {oss.role} <span className="text-slate">&middot; {oss.project}</span>
                  </h3>
                  <a
                    href={oss.prHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs tracking-wide text-confirmed underline underline-offset-2"
                  >
                    {oss.prLabel}
                  </a>
                </div>
                <p className="mt-1 text-sm text-slate">{oss.description}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/80 sm:text-[15px]">
                  {oss.detail}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-12 max-w-3xl border-t border-ledger-line pt-8">
          <p className="font-mono text-xs tracking-wide text-slate">EDUCATION</p>
          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="font-display text-lg font-medium text-ink sm:text-xl">
              {education.degree} <span className="text-slate">&middot; {education.school}</span>
            </h3>
            <p className="font-mono text-xs tracking-wide text-slate">{education.period}</p>
          </div>
          <p className="mt-1 text-sm text-ink/80">{education.detail}</p>
        </div>
      </div>
    </section>
  );
}
