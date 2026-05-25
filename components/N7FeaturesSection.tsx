import Image from "next/image";
import { Button, LinkArrow } from "./ui/Button";
import { Reveal } from "./ui/Reveal";

const groups = [
  {
    image: "/figma/iphone-1.png",
    heading: "Fully compliant with regulatory requirement",
    body: "The governance of risk management with regulations is achieved by our risk management framework, fully integrated with digital banking operational-risk protocols and procedures.",
    items: [
      "Pre-integrated security system",
      "Fully compliant with regulatory requirement",
      "Digitally connected core",
    ],
  },
  {
    image: "/figma/iphone-2.png",
    heading: "No legacy IT systems",
    body: "Our Digital Banking solution and multilayered approach help financial institutions take advantage of digital transformation while ensuring customer trust and regulatory compliance.",
    items: [
      "Adaptive & intelligent API monetization",
      "Ambient user experience",
      "Cloud-native with lower TCO",
    ],
  },
  {
    image: "/figma/iphone-3.png",
    heading: "No traditional branches",
    body: "Our Digital Banking out-of-the-box helps you accelerate innovation while reducing risks and optimising operational costs for a seamless branchless experience.",
    items: [
      "Branchless & paperless banking",
      "Digital transformation capability",
      "Optimized, adaptable and scalable",
    ],
  },
];

export function N7FeaturesSection() {
  return (
    <section
      id="n7"
      className="relative overflow-hidden py-24 md:py-32 px-6 md:px-12 bg-[var(--color-bg-light)] text-[var(--color-fg-dark)]"
    >
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <div className="font-mono uppercase text-xs tracking-[0.25em] text-[var(--color-accent-2)] mb-4">
            Digital Banking · N7
          </div>
          <h2 className="text-[32px] sm:text-[42px] lg:text-[53px] font-medium leading-[1.1] tracking-tight max-w-3xl">
            Digital banking,{" "}
            <span className="text-grad-primary">out-of-the-box</span>.
          </h2>
          <p className="mt-5 text-black/60 max-w-2xl">
            N7 helps your financial institution improve client experience,
            automate procedures and ship new products faster — without legacy
            constraints.
          </p>
        </Reveal>

        <div className="mt-16 md:mt-24 flex flex-col gap-24 md:gap-32">
          {groups.map((g, i) => {
            const reverse = i % 2 === 1;
            return (
              <div
                key={g.heading}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  reverse ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <Reveal>
                  <div className="relative aspect-[9/16] max-w-[280px] mx-auto">
                    <div
                      className="absolute inset-0 rounded-[44px] blur-3xl opacity-40"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(0,180,253,0.45), transparent 70%)",
                      }}
                      aria-hidden
                    />
                    <div className="relative w-full h-full overflow-hidden rounded-[40px] border-[6px] border-black/90 shadow-2xl bg-black">
                      <Image
                        src={g.image}
                        alt={g.heading}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 60vw, 28vw"
                      />
                    </div>
                  </div>
                </Reveal>
                <Reveal delay={0.15}>
                  <h3 className="text-[28px] sm:text-[34px] lg:text-[37px] font-medium leading-[1.15] tracking-tight">
                    {g.heading}
                  </h3>
                  <p className="mt-4 text-black/65 max-w-xl">{g.body}</p>
                  <ul className="mt-8 grid sm:grid-cols-1 gap-3">
                    {g.items.map((it) => (
                      <li
                        key={it}
                        className="flex items-start gap-3 text-[15px]"
                      >
                        <span className="mt-1 shrink-0 w-5 h-5 rounded-full bg-grad-primary flex items-center justify-center">
                          <svg
                            width="10"
                            height="10"
                            viewBox="0 0 10 10"
                            fill="none"
                          >
                            <path
                              d="M1 5l3 3 5-7"
                              stroke="white"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <span className="text-black/85">{it}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-24 flex flex-wrap gap-5 justify-center items-center">
            <Button href="#cta">Request demo</Button>
            <LinkArrow href="#solutions" className="!text-[var(--color-accent-2)]">
              Learn more
            </LinkArrow>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
