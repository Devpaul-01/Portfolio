import { tour } from "../../content/dryrunContent";
import SectionHeading from "../../components/SectionHeading";
import ImageFigure from "../../components/ImageFigure";

export default function DryRunTour() {
  return (
    <section id="dryrun-tour" className="border-b border-ledger-line py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={tour.eyebrow} heading={tour.heading} />
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-slate sm:text-base">
          {tour.intro}
        </p>

        <div className="mt-10">
          <ImageFigure
            src={tour.hero.src}
            alt={tour.hero.alt}
            caption={tour.hero.caption}
            variant="hero"
          />
        </div>

        <div className="mt-8 grid gap-px overflow-hidden border border-ledger-line bg-ledger-line sm:grid-cols-3">
          {tour.callouts.map((callout) => (
            <div key={callout.label} className="bg-paper p-5 sm:p-6">
              <p className="font-mono text-xs font-medium tracking-wide text-confirmed">
                {callout.label}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate">{callout.detail}</p>
            </div>
          ))}
        </div>

        {/* Phone screenshots are tall and narrow, so they sit in a denser grid
            than the landscape captures other case studies use. Each one still
            opens full size in the lightbox. */}
        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {tour.gallery.map((img) => (
            <ImageFigure
              key={img.src}
              src={img.src}
              alt={img.alt}
              caption={img.caption}
              variant="compact"
            />
          ))}
        </div>

        <div className="mt-12 max-w-2xl border-l-2 border-pending/40 bg-pending-soft/50 py-3 pl-5 pr-4">
          <p className="eyebrow mb-1.5 !text-pending">About these screenshots</p>
          <p className="text-sm leading-relaxed text-ink/80">{tour.provenance}</p>
        </div>
      </div>
    </section>
  );
}
