import { Button, LinkArrow } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import {
  BankIcon,
  MobileIcon,
  ApiIcon,
  LoanIcon,
} from "./ui/Icon";

const solutions = [
  {
    Icon: BankIcon,
    title: "Core Banking CB7",
    desc: "CB7 helps your financial institution improve client experience, automate and optimize procedures, simplify operations, improve risk management, and ensure full regulatory compliance.",
  },
  {
    Icon: MobileIcon,
    title: "Digital Banking N7",
    desc: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation.",
  },
  {
    Icon: ApiIcon,
    title: "Open Banking",
    desc: "Our API banking helps you gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, payment initiation, and offer predictive budgeting tools.",
  },
  {
    Icon: LoanIcon,
    title: "Loan Origination System",
    desc: "End-to-end origination for NBFCs and banks — from intake and KYC to underwriting, decisioning and disbursal — on a single configurable platform.",
  },
];

export function SolutionsSection() {
  return (
    <section
      id="solutions"
      className="relative overflow-hidden py-24 md:py-32 px-6 md:px-12"
    >
      <div
        aria-hidden
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-3xl opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(0,180,253,0.35), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <div className="font-mono uppercase text-xs tracking-[0.25em] text-[var(--color-accent)] mb-4">
            Solutions
          </div>
          <h2 className="h-section max-w-3xl">
            Built for every layer of the modern bank.
          </h2>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 gap-6">
          {solutions.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <article className="group relative h-full rounded-[28px] border border-white/8 bg-[var(--color-bg-2)] p-8 md:p-10 overflow-hidden transition-all duration-500 hover:border-white/20 hover:-translate-y-1">
                <div
                  aria-hidden
                  className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(0,180,253,0.4), transparent 70%)",
                  }}
                />
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 flex items-center justify-center text-[var(--color-accent)]">
                    <s.Icon width={26} height={26} />
                  </div>
                  <h3 className="mt-6 text-2xl md:text-[28px] font-medium tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-white/65 text-[15px] leading-relaxed">
                    {s.desc}
                  </p>
                  <div className="mt-6">
                    <LinkArrow href="#cta">Learn more</LinkArrow>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 rounded-[28px] border border-white/10 bg-[var(--color-bg-2)]/60 p-8 md:p-10">
            <p className="text-xl md:text-2xl font-medium tracking-tight">
              All of our solutions are{" "}
              <span className="text-grad-primary">tailor-made</span> to your
              needs
            </p>
            <Button href="#cta">Request demo</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
