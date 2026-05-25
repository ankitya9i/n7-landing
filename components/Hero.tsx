"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "./ui/Button";

const brands = [
  "SHELLS",
  "SmartFinder",
  "Zoomerr",
  "Art Venue",
  "Kontrastr",
  "WAVES MARATHON",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 md:pt-44 pb-24 px-6 md:px-12">
      {/* decorative ellipses */}
      <div
        aria-hidden
        className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full blur-3xl opacity-50"
        style={{
          background:
            "radial-gradient(circle, rgba(0,180,253,0.35) 0%, rgba(0,58,206,0.05) 60%, transparent 80%)",
        }}
      />
      <div
        aria-hidden
        className="absolute top-1/3 -left-40 w-[420px] h-[420px] rounded-full blur-3xl opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(116,241,174,0.25) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl grid lg:grid-cols-12 gap-12 items-center">
        {/* Copy */}
        <div className="lg:col-span-7">
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-medium tracking-tight text-[40px] sm:text-[54px] lg:text-[67px] leading-[1.05]"
          >
            The new <span className="text-grad-primary">foundation</span> of
            modern banking
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-base md:text-lg text-white/70 max-w-xl"
          >
            We drive innovation and growth, provide seamless customer
            experience and operational excellence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Button href="#cta">Request demo</Button>
            <Button href="#footer" variant="outline">
              Contact us
            </Button>
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative aspect-[4/5] max-w-md mx-auto">
            <div
              className="absolute inset-0 rounded-[36px] bg-grad-primary blur-2xl opacity-40"
              aria-hidden
            />
            <div className="relative w-full h-full overflow-hidden rounded-[28px] border border-white/10 animate-float">
              <Image
                src="/figma/hero-person.png"
                alt="Modern banking customer"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 80vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-transparent to-transparent" />
            </div>

            {/* floating chip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="absolute -bottom-6 -left-6 glass rounded-2xl px-4 py-3 flex items-center gap-3 shadow-xl"
            >
              <div className="w-8 h-8 rounded-full bg-grad-primary flex items-center justify-center text-xs font-mono">
                $
              </div>
              <div className="leading-tight">
                <div className="text-xs text-white/60 font-mono uppercase">
                  Transfer
                </div>
                <div className="text-sm font-medium">+ $1,240.00</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Trusted by */}
      <div className="relative mt-20 md:mt-28">
        <div className="text-center font-mono text-xs uppercase tracking-[0.2em] text-white/45 mb-6">
          Trusted by
        </div>
        <div className="overflow-hidden mask-fade">
          <div className="flex w-max gap-16 animate-marquee">
            {[...brands, ...brands].map((b, i) => (
              <span
                key={i}
                className="text-2xl md:text-3xl font-semibold tracking-wider text-white/40 hover:text-white transition-colors whitespace-nowrap"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .mask-fade {
          mask-image: linear-gradient(
            to right,
            transparent,
            black 10%,
            black 90%,
            transparent
          );
          -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            black 10%,
            black 90%,
            transparent
          );
        }
      `}</style>
    </section>
  );
}
