import { useState } from "react";
import { hero, limits, links, spoilers, stack, stats, stories, tour } from "../../content/alibisContent";
import ImageFigure from "../../components/ImageFigure";

const wrap = "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8";
const band = "border-b border-ledger-line py-16 sm:py-20";
const h2 = "font-display text-3xl font-medium leading-tight text-ink sm:text-4xl";

function Shots({ shots }: { shots: typeof tour.shots }) {
  return (
    <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
      {shots.map((s) => (
        <ImageFigure key={s.src} src={s.src} alt={s.alt} caption={s.caption} />
      ))}
    </div>
  );
}

export function AlibisHero() {
  return (
    <section id="alibis-hero" className={band}>
      <div className={wrap}>
        <p className="eyebrow mb-5">{hero.eyebrow}</p>
        <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.08] text-ink sm:text-5xl">
          {hero.headline}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">{hero.subhead}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={links.github} target="_blank" rel="noreferrer" className="rounded-sm bg-ink px-5 py-2.5 text-sm font-medium text-paper hover:opacity-85">
            View source on GitHub
          </a>
          {links.ciBadges.map((ci) => (
            <a key={ci.label} href={ci.workflow} target="_blank" rel="noreferrer">
              <img src={ci.badge} alt={`${ci.label} build status`} className="h-6" />
            </a>
          ))}
        </div>
        <ImageFigure src={hero.image} alt={hero.imageAlt} className="mt-10" />
        <dl className="mt-8 grid gap-px border border-ledger-line bg-ledger-line sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-1.5 bg-paper p-5">
              <dd className="stat-figure text-3xl font-medium text-ink">{s.value}</dd>
              <dt className="text-xs leading-snug text-slate">{s.label}</dt>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-slate">Built with {stack.join(", ")}.</p>
      </div>
    </section>
  );
}

export function AlibisTour() {
  return (
    <section id="alibis-tour" className={band}>
      <div className={wrap}>
        <h2 className={h2}>{tour.heading}</h2>
        <Shots shots={tour.shots} />
      </div>
    </section>
  );
}

export function AlibisDecisions() {
  return (
    <section id="alibis-decisions" className={band}>
      <div className={wrap}>
        <h2 className={h2}>{stories.heading}</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {stories.items.map((s) => (
            <article key={s.title} className="flex flex-col border border-ledger-line bg-white p-6">
              <h3 className="font-display text-xl font-medium text-ink">{s.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/80">{s.body}</p>
              <a href={s.source.href} target="_blank" rel="noreferrer" className="mt-4 font-mono text-xs text-confirmed hover:opacity-70">
                {s.source.label}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AlibisSpoilers() {
  const [shown, setShown] = useState(false);
  return (
    <section id="alibis-spoilers" className={band}>
      <div className={wrap}>
        <h2 className={h2}>{spoilers.heading}</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate">{spoilers.intro}</p>
        <button
          type="button"
          aria-expanded={shown}
          onClick={() => setShown(!shown)}
          className="mt-6 rounded-sm border border-pending px-5 py-2.5 text-sm font-medium text-pending hover:bg-pending-soft"
        >
          {shown ? "Hide spoilers" : "Show spoilers"}
        </button>
        {shown && <Shots shots={spoilers.shots} />}
      </div>
    </section>
  );
}

export function AlibisLimits() {
  return (
    <section id="alibis-limits" className={band}>
      <div className={wrap}>
        <h2 className={h2}>{limits.heading}</h2>
        <ul className="mt-6 max-w-2xl list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink/80">
          {limits.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
