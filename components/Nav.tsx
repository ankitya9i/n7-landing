"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "./ui/Button";

const links = [
  { label: "solutions", href: "#solutions" },
  { label: "resources", href: "#insights" },
  { label: "about us", href: "#footer" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-4 left-1/2 z-50 -translate-x-1/2 w-[min(96%,1100px)] transition-all duration-500 ${
        scrolled ? "top-3" : "top-6"
      }`}
    >
      <nav className="glass rounded-2xl flex items-center justify-between px-5 md:px-7 py-3 md:py-3.5">
        <Link href="#" className="text-2xl font-semibold tracking-tight">
          N<span className="text-[var(--color-accent)]">7</span>
        </Link>

        <ul className="hidden md:flex items-center gap-9 font-mono text-[13px] tracking-wider uppercase text-white/85">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="hover:text-[var(--color-accent)] transition-colors"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button href="#cta" className="!py-2.5 !px-6 !text-[12px]">
            Request demo
          </Button>
        </div>

        <button
          aria-label="toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 -mr-2 text-white"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            {open ? (
              <path
                d="M6 6l12 12M18 6l-12 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* mobile dropdown */}
      <div
        className={`md:hidden glass mt-2 rounded-2xl overflow-hidden transition-all duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col p-5 gap-4 font-mono uppercase text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-1 hover:text-[var(--color-accent)]"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Button href="#cta" className="w-full">
              Request demo
            </Button>
          </li>
        </ul>
      </div>
    </header>
  );
}
