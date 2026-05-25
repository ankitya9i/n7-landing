import Image from "next/image";
import { Button, LinkArrow } from "./ui/Button";
import { Reveal } from "./ui/Reveal";

const features = [
  "Customer On-Boarding",
  "Managing deposits and withdrawals",
  "Transaction management",
  "Interest Calculation",
  "Payments processing (NEFT, RTGS, cheques, mandates)",
  "CRM Activities",
  "Configuring new banking products",
  "Loan disbursal and loan management",
  "Minimum balance, interest rates, withdrawal rules",
];

export function CB7Section() {
  return (
    <section
      id="cb7"
      className="relative overflow-hidden py-24 md:py-32 px-6 md:px-12"
    >
      {/* huge bg word */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-4 left-0 right-0 text-center select-none"
      >
        <span
          className="font-semibold text-[160px] sm:text-[260px] lg:text-[420px] leading-none tracking-tighter"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0))",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          CB7
        </span>
      </div>

      <div className="relative mx-auto max-w-7xl grid lg:grid-cols-2 gap-14 items-center">
        <Reveal>
          <div className="font-mono uppercase text-xs tracking-[0.25em] text-[var(--color-accent)] mb-4">
            Core Banking · CB7
          </div>
          <h2 className="text-[34px] sm:text-[44px] lg:text-[53px] font-medium leading-[1.1] tracking-tight">
            A complete cloud-based core banking.
          </h2>
          <p className="mt-5 text-white/65 max-w-lg">
            Faster time to market with our cloud-based core banking services.
          </p>

          <ul className="mt-8 grid sm:grid-cols-2 gap-x-6 gap-y-3">
            {features.map((f, i) => (
              <Reveal key={f} delay={i * 0.03}>
                <li className="flex items-start gap-3 text-sm md:text-[15px] text-white/80">
                  <span className="mt-1.5 shrink-0 inline-block w-1.5 h-1.5 rounded-full bg-grad-primary" />
                  <span>{f}</span>
                </li>
              </Reveal>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-5 items-center">
            <Button href="#cta">Request demo</Button>
            <LinkArrow href="#solutions">Learn more</LinkArrow>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="relative aspect-[3/4] max-w-md mx-auto">
            <div
              className="absolute inset-0 rounded-[36px] blur-3xl opacity-40"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(0,180,253,0.5), transparent 70%)",
              }}
              aria-hidden
            />
            <div className="relative w-full h-full overflow-hidden rounded-[28px] border border-white/10">
              <Image
                src="/figma/cb7-mockup.png"
                alt="CB7 banking app interface"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 80vw, 40vw"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
