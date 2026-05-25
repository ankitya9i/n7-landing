import { Button, LinkArrow } from "./ui/Button";
import { Reveal } from "./ui/Reveal";

const articles = [
  {
    tag: "Getting started",
    title: "How to transition from a traditional to a digital bank",
    author: "David Grohl",
    date: "17/08/24",
    gradient:
      "linear-gradient(135deg, rgba(0,180,253,0.35), rgba(0,58,206,0.45))",
  },
  {
    tag: "Architecture",
    title: "Designing cloud-native cores for resilient banking",
    author: "Alex Rivera",
    date: "02/09/24",
    gradient:
      "linear-gradient(135deg, rgba(116,241,174,0.25), rgba(0,58,206,0.45))",
  },
  {
    tag: "Compliance",
    title: "What the new open banking rulebook means for you",
    author: "Priya Mehta",
    date: "21/09/24",
    gradient:
      "linear-gradient(135deg, rgba(146,128,253,0.3), rgba(0,180,253,0.4))",
  },
];

export function InsightsSection() {
  return (
    <section id="insights" className="relative py-24 md:py-32 px-6 md:px-12">
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="font-mono uppercase text-xs tracking-[0.25em] text-[var(--color-accent)] mb-4">
                Insights
              </div>
              <h2 className="text-[32px] sm:text-[40px] lg:text-[48px] font-medium leading-[1.15] tracking-tight max-w-2xl">
                Get yourself up to speed on all the things happening in fintech.
              </h2>
            </div>
            <Button href="#" variant="outline">
              All Insights
            </Button>
          </div>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {articles.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.08}>
              <article className="group relative overflow-hidden rounded-[24px] border border-white/8 bg-[var(--color-bg-2)] aspect-[4/5] flex flex-col justify-end p-6 transition-all hover:-translate-y-1 hover:border-white/20">
                <div
                  className="absolute inset-0"
                  style={{ background: a.gradient }}
                  aria-hidden
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-[var(--color-bg)]/40 to-transparent" />
                <div className="relative">
                  <span className="inline-block font-mono uppercase text-[11px] tracking-widest text-white/70 mb-3">
                    {a.tag}
                  </span>
                  <h3 className="text-xl md:text-2xl font-medium leading-snug tracking-tight">
                    {a.title}
                  </h3>
                  <div className="mt-5 flex items-center justify-between text-xs text-white/55 font-mono uppercase tracking-wider">
                    <span>{a.author}</span>
                    <span>{a.date}</span>
                  </div>
                  <div className="mt-5">
                    <LinkArrow href="#">Read more</LinkArrow>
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
