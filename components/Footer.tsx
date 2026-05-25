import Link from "next/link";

const locations = [
  {
    city: "London",
    body: "Linktia Infosystems Ltd — CB7, 26 Main Road Sundridge, TN14 6EP, England, United Kingdom.",
  },
  {
    city: "Dubai",
    body: "Linktia Infosystems Ltd — CB7, Jumeirah Business Center 5, Cluster W, Jumeirah Lakes Towers, Dubai, United Arab Emirates.",
  },
  {
    city: "Pune, India",
    body: "Linktia Infosystems Ltd — CB7, Nirmal, Anand Nagar, Suncity Road, Pune, Maharashtra, 411041, India.",
  },
];

const solutions = [
  "Core Banking CB7",
  "Digital Banking N7",
  "Open Banking",
  "Loan Origination System",
  "Loan Management System",
  "Digital Transformation",
];

const company = [
  "About Us",
  "Solutions",
  "Contact",
  "Company",
  "Careers",
  "Insights",
  "Core Team",
  "Brand Center",
];

export function Footer() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden border-t border-white/8 pt-20 pb-10 px-6 md:px-12 bg-[var(--color-bg-2)]"
    >
      {/* Big background N7 */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 left-0 right-0 text-center select-none"
      >
        <span
          className="font-semibold text-[200px] sm:text-[360px] lg:text-[520px] leading-none tracking-tighter"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.04), transparent)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          N7
        </span>
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="grid md:grid-cols-3 gap-10">
          {locations.map((l) => (
            <div key={l.city}>
              <h4 className="font-mono uppercase text-xs tracking-[0.2em] text-[var(--color-accent)] mb-3">
                {l.city}
              </h4>
              <p className="text-sm text-white/65 leading-relaxed max-w-xs">
                {l.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <Link href="#" className="text-3xl font-semibold tracking-tight">
              N<span className="text-[var(--color-accent)]">7</span>
            </Link>
            <p className="mt-4 text-sm text-white/60 max-w-sm">
              The new foundation of modern banking. Cloud-native core,
              digital banking & open banking, ready out-of-the-box.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Link
                href="#"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:bg-grad-primary hover:border-transparent transition-all"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4.98 3.5a2.5 2.5 0 11.04 5 2.5 2.5 0 01-.04-5zM3 9h4v12H3V9zm7 0h3.8v1.7h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.86V21h-4V9z" />
                </svg>
              </Link>
              <Link
                href="#"
                aria-label="X"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:bg-grad-primary hover:border-transparent transition-all"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.5 3h3.3l-7.2 8.22L22 21h-6.6l-5.18-6.78L4.3 21H1l7.7-8.8L1.5 3h6.78l4.67 6.18L17.5 3zm-2.34 16h1.82L7.92 5h-1.9l9.14 14z" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-mono uppercase text-xs tracking-[0.2em] text-white/70 mb-4">
              Solutions
            </h4>
            <ul className="space-y-3 text-sm text-white/70">
              {solutions.map((s) => (
                <li key={s}>
                  <Link
                    href="#"
                    className="hover:text-[var(--color-accent)] transition-colors"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-mono uppercase text-xs tracking-[0.2em] text-white/70 mb-4">
              N7 Banking
            </h4>
            <ul className="grid grid-cols-2 gap-3 text-sm text-white/70">
              {company.map((c) => (
                <li key={c}>
                  <Link
                    href="#"
                    className="hover:text-[var(--color-accent)] transition-colors"
                  >
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/8 text-xs text-white/45 leading-relaxed">
          Copyright © 2022 by Linktia Infosystems Limited — [CB7 and N7 as
          Commercial Brand] — [Registered under the Companies Act 2006 in
          England and Wales | Number of Incorporation 13100992]
        </div>
      </div>
    </footer>
  );
}
