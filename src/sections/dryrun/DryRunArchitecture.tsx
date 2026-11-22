import { Link } from "react-router-dom";
import { architecture, jobs, links } from "../../content/dryrunContent";
import SectionHeading from "../../components/SectionHeading";
import DiagramFigure from "../../components/DiagramFigure";

export default function DryRunArchitecture() {
  return (
    <>
      <section id="dryrun-architecture" className="border-b border-ledger-line bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={architecture.eyebrow} heading={architecture.heading} />
          <div className="mt-6 max-w-2xl space-y-4 text-sm leading-relaxed text-slate sm:text-base">
            {architecture.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <DiagramFigure
            className="mt-10"
            src={architecture.diagram}
            alt={architecture.alt}
            caption={architecture.caption}
          />
          <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2">
            <a
              href={links.architectureDoc}
              target="_blank"
              rel="noreferrer"
              className="inline-block font-mono text-xs tracking-wide text-confirmed transition-opacity hover:opacity-70"
            >
              Read the full architecture doc &rarr;
            </a>
            <Link
              to="/projects/llm-gateway"
              className="inline-block font-mono text-xs tracking-wide text-confirmed transition-opacity hover:opacity-70"
            >
              The gateway is its own case study &rarr;
            </Link>
          </div>
        </div>
      </section>

      <section id="dryrun-jobs" className="border-b border-ledger-line py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={jobs.eyebrow} heading={jobs.heading} />
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-slate sm:text-base">
            {jobs.intro}
          </p>

          <div className="mt-10 grid gap-px overflow-hidden border border-ledger-line bg-ledger-line sm:grid-cols-2 lg:grid-cols-5">
            {jobs.queues.map((q) => (
              <div key={q.name} className="flex flex-col bg-paper p-5 sm:p-6">
                <h3 className="break-words font-mono text-sm font-medium text-ink">{q.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/80">{q.work}</p>
                <dl className="mt-5 space-y-2 border-t border-ledger-line pt-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="eyebrow !text-slate-soft">Concurrency</dt>
                    <dd className="stat-figure text-right text-sm text-ink">{q.concurrency}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="eyebrow !text-slate-soft">Attempts</dt>
                    <dd className="stat-figure text-right text-sm text-ink">{q.attempts}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="eyebrow !text-slate-soft">Backoff</dt>
                    <dd className="stat-figure text-right text-sm text-ink">{q.backoff}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-slate">{jobs.note}</p>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {jobs.sources.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs tracking-wide text-confirmed transition-opacity hover:opacity-70"
                >
                  {s.label} &rarr;
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
