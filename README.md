# N7 — Modern Banking Landing Page

A pixel-perfect, fully responsive implementation of the **N7** Figma design ([N7 Figma file](https://www.figma.com/design/ktuyhOppLLgLFCZwzQCOBk/N7)), built as a frontend assignment.

🔗 **Live:** _add Vercel link after deploying_

---

## Stack & rationale

| Choice                      | Why                                                                                                                |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **Next.js 16 (App Router)** | Static prerendering + image optimization + `next/font` self-hosted Google Fonts → fast Lighthouse, zero CLS.       |
| **TypeScript**              | Type-safe component props, fewer regressions.                                                                      |
| **Tailwind v4**             | Utility-first speed without runtime CSS — design tokens declared in `@theme` directly in `globals.css`.            |
| **Framer Motion**           | Smooth, declarative on-scroll reveals and micro-interactions.                                                      |
| **Figma MCP**               | Used at build-time to pull copy, design tokens and image assets directly from the Figma file (no manual exports).  |

## Project structure

```
n7-landing/
├── app/
│   ├── layout.tsx        # fonts (Archivo + Chivo Mono), metadata
│   ├── page.tsx          # composes all sections
│   └── globals.css       # tokens + utilities
├── components/
│   ├── Nav.tsx           # sticky frosted-glass nav (responsive menu)
│   ├── Hero.tsx
│   ├── CB7Section.tsx
│   ├── SolutionsSection.tsx
│   ├── N7FeaturesSection.tsx
│   ├── InsightsSection.tsx
│   ├── CaseStudiesSection.tsx
│   ├── FinalCTA.tsx
│   ├── Footer.tsx
│   └── ui/
│       ├── Button.tsx    # primary / outline / link-arrow variants
│       └── Reveal.tsx    # on-scroll fade-up wrapper
└── public/figma/         # design assets exported from Figma MCP
```

## Design tokens

Pulled verbatim from the Figma file and centralised in `app/globals.css`:

- **Brand gradient:** `#00B4FD → #003ACE`
- **Surfaces:** `#000D12`, `#01141B`, `#07193C`, `#E9F4F9`
- **Typography:** Archivo (heading/body), Chivo Mono (eyebrow labels, buttons)

## Responsive behavior

- **Desktop ≥ 1024px** — two-column hero, 2-up solutions grid, 3-up insights/cases.
- **Tablet 640–1023px** — single-column hero stack, 2-up cards, full-width CTAs.
- **Mobile < 640px** — full vertical stack, hamburger nav with slide-down menu.

Layout is mobile-first using Tailwind's `sm` / `md` / `lg` breakpoints. No horizontal scroll at any width.

## Animations / interactions

- Hero text + visual fade-in on load (Framer Motion).
- Scroll-triggered reveals on every section (`Reveal` wrapper).
- Floating hero image (`@keyframes float`).
- Trusted-by logo marquee with edge fade mask.
- Card hover lift + accent radial glow.
- Buttons: gradient brighten + subtle lift on hover.

## Performance notes

- `next/image` with `priority` on the hero image only; everything else lazy by default.
- Google Fonts via `next/font` (self-hosted, no FOIT, no extra DNS lookup).
- Framer Motion isolated to client components that actually animate.
- Static prerendered route (`○ /`) — fully cacheable on CDN.
- Most of the page is RSC — minimal client JS shipped.

---

## Local setup

```bash
git clone <this-repo>
cd n7-landing
npm install
npm run dev
# open http://localhost:3000
```

### Scripts

| Command         | Purpose                |
| --------------- | ---------------------- |
| `npm run dev`   | Dev server (Turbopack) |
| `npm run build` | Production build       |
| `npm start`     | Run production build   |
| `npm run lint`  | ESLint                 |

## Deploying to Vercel

1. Push this repo to GitHub.
2. Import it on [vercel.com/new](https://vercel.com/new).
3. Framework preset: **Next.js** — defaults are correct, no env vars needed.
4. Deploy.

---

Built for the Codelinear SDE — Full Stack assignment.
