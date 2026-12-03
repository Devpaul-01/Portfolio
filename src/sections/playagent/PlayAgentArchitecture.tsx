import { architecture, links } from "../../content/playAgentContent";
import SectionHeading from "../../components/SectionHeading";
import DiagramFigure from "../../components/DiagramFigure";

export default function PlayAgentArchitecture() {
  return (
    <section
      id="playagent-architecture"
      className="border-b border-ledger-line bg-white py-16 sm:py-20"
    >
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
        </div>
      </div>
    </section>
  );
}
