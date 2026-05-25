import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";

export function FinalCTA() {
  return (
    <section id="cta" className="relative py-24 md:py-32 px-6 md:px-12">
      <div className="relative mx-auto max-w-5xl text-center">
        <div
          aria-hidden
          className="absolute -inset-x-20 -top-10 h-72 blur-3xl opacity-50"
          style={{
            background:
              "radial-gradient(circle, rgba(0,180,253,0.35), transparent 70%)",
          }}
        />
        <Reveal>
          <h2 className="relative text-[32px] sm:text-[44px] lg:text-[56px] font-medium leading-[1.1] tracking-tight">
            Take the full advantage of going{" "}
            <span className="text-grad-primary">paper-less</span> now.
          </h2>
          <p className="relative mt-6 text-white/65 max-w-2xl mx-auto">
            CB7 helps your financial institution improve client experience,
            automate and optimize procedures, and simplify banking operations.
          </p>
          <div className="relative mt-10 flex flex-wrap gap-4 justify-center">
            <Button href="#footer" variant="outline">
              Contact us
            </Button>
            <Button href="#footer">Request demo</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
