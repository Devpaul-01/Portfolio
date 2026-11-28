import { contact, writing } from "../content/portfolioContent";
import SectionHeading from "../components/SectionHeading";

export default function Writing() {
  return (
    <section id="writing" className="border-b border-ledger-line bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={writing.eyebrow} heading={writing.heading} />

        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {writing.items.map((item) => (
            <li key={item.href} className="border border-ledger-line p-5">
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <h3 className="font-display text-lg font-medium leading-snug text-ink group-hover:text-confirmed">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/80">{item.blurb}</p>
                <p className="mt-4 font-mono text-xs tracking-wide text-confirmed">
                  Read on dev.to <span aria-hidden="true">&rarr;</span>
                </p>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-6 font-mono text-xs text-slate">
          More at{" "}
          <a
            href={contact.devto}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-ink"
          >
            dev.to
          </a>
        </p>
      </div>
    </section>
  );
}
