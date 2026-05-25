import { LinkArrow } from "./ui/Button";
import { Reveal } from "./ui/Reveal";

const cases = [
  {
    brand: "Zoomerr",
    tag: "Getting started",
    title: "How we helped Zoomerr reach 3× more customers in 9 months",
    gradient:
      "linear-gradient(135deg, rgba(0,58,206,0.5), rgba(0,13,18,0.95))",
  },
  {
    brand: "SmartFinder",
    tag: "Migration",
    title: "Replatforming SmartFinder's core on N7 with zero downtime",
    gradient:
      "linear-gradient(135deg, rgba(116,241,174,0.3), rgba(0,13,18,0.95))",
  },
  {
    brand: "WAVES",
    tag: "Open banking",
    title: "Launching WAVES open banking APIs in under 8 weeks",
    gradient:
      "linear-gradient(135deg, rgba(146,128,253,0.4), rgba(0,13,18,0.95))",
  },
];

export function CaseStudiesSection() {
  return (
    <section id="cases" className="relative py-24 md:py-32 px-6 md:px-12">
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="font-mono uppercase text-xs tracking-[0.25em] text-[var(--color-accent)] mb-4">
                Case Studies
              </div>
              <h2 className="text-[32px] sm:text-[40px] lg:text-[48px] font-medium leading-[1.15] tracking-tight max-w-2xl">
                Our case studies.
              </h2>
            </div>
            <LinkArrow href="#">View all</LinkArrow>
          </div>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <article className="group relative overflow-hidden rounded-[24px] border border-white/8 aspect-[4/5] flex flex-col justify-between p-6 transition-all hover:-translate-y-1 hover:border-white/20">
                <div
                  className="absolute inset-0"
                  style={{ background: c.gradient }}
                  aria-hidden
                />
                <div className="relative flex items-start justify-between">
                  <span className="font-mono uppercase text-[11px] tracking-widest text-white/70">
                    {c.tag}
                  </span>
                  <span className="text-lg font-semibold tracking-wider text-white/80">
                    {c.brand}
                  </span>
                </div>
                <div className="relative">
                  <h3 className="text-xl md:text-2xl font-medium leading-snug tracking-tight">
                    {c.title}
                  </h3>
                  <div className="mt-5">
                    <LinkArrow href="#">Read story</LinkArrow>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
