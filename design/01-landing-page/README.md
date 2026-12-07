# Phase 1 — Public Recruitment Landing Page

## Page Objective

Guide visitors smoothly through **Curiosity → Connection → Understanding → Discovery → Confidence → Application** for Steward Companion's Fintech Innovation and Learning Community in Arusha, Tanzania.

The page communicates what the three-month voluntary, hybrid program is, who it serves (3–5 students and recent graduates in Arusha), why it exists, the five approved volunteer opportunities, the learning and development benefits, the four-stage selection process, clear answers to common questions, and direct navigation to `/apply`.

## Design Rationale

Visual direction: **Editorial Minimalism**.

- Compositional variety replaces generic SaaS card grids: asymmetrical editorial splits, full-bleed color-blocked rhythm (`#CCCCFF` → `#F8F8FF` → `#1A1A3E` → `#F8F8FF` → `#B2F0E8` → `#F8F8FF` → `#CCCCFF` → `#1A1A3E`), hairline dividers, and generous vertical whitespace (`112px` desktop / `80px` tablet / `64px` mobile).
- Typography drives hierarchy: Clash Grotesk for expressive display headlines and Inter for crisp, legible body and metadata copy.
- Zero heavy shadows, zero gradients, zero glassmorphism, zero generic icon feature cards.

## Section Hierarchy

1. **Navigation (`Navbar.tsx`)** — Minimal sticky bar on Brand Neutral (`#F8F8FF`), `80px` desktop / `64px` mobile, wordmark, anchor links (`About the program`, `Opportunities`, `How it works`), `Apply now` CTA (`/apply`), and accessible mobile drawer.
2. **Hero (`RecruitmentHero.tsx`)** — Brand Primary (`#CCCCFF`) canvas, program eyebrow, oversized Clash Grotesk `<h1>` (`"Your potential. A greater purpose."` up to `104px`), asymmetrical supporting copy + CTA pair (`Explore opportunities` → `#opportunities`, `Discover the program` → `#about`), and wide editorial photography.
3. **Program Facts (`ProgramFacts.tsx`)** — Four typography-driven facts (`03 months`, `05 roles` derived from the opportunities dataset, `Arusha`, `Hybrid`) in a hairline-ruled 4-column desktop / 2×2 mobile grid.
4. **About the Program (`AboutProgram.tsx`)** — `01 / Why we exist`, `"More than a volunteer opportunity."`, asymmetrical 5/6 editorial portrait + narrative composition on Brand Neutral (`#F8F8FF`).
5. **Community Pillars (`CommunityPillars.tsx`)** — `02 / Our philosophy`, `"Growth begins with curiosity."`, expressive Brand Dark (`#1A1A3E`) editorial band presenting **Learn** (`#CCCCFF`), **Explore** (`#B2F0E8`), and **Build** (`#FFD580`) with subtle hairline dividers.
6. **Open Opportunities (`VolunteerOpportunities.tsx`)** — `03 / Find your place`, `"Different talents. One shared purpose."`, five hairline-ruled editorial rows sourcing from `src/mocks/opportunities.ts` and routing to `/opportunities/:slug`.
7. **Program Benefits (`ProgramBenefits.tsx`)** — `04 / Your development`, `"Give your time. Grow your potential."`, Brand Accent (`#B2F0E8`) editorial surface combining mentorship photography with a 2×2 hairline ledger for Training, Mentorship, Networking, and Practical exposure.
8. **Recruitment Process (`RecruitmentProcess.tsx`)** — `05 / The process`, `"Your journey starts here."`, horizontal 4-stage timeline on desktop and vertical rail on mobile (`Apply`, `Connect`, `Show your potential`, `Join the community`).
9. **Frequently Asked Questions (`RecruitmentFAQ.tsx`)** — `06 / Good to know`, `"A few things to know."`, sticky left heading + right WAI-ARIA accordion covering eligibility, fintech experience, voluntary/unpaid nature, duration, hybrid arrangement, primary/alternative role selection, and recruitment process.
10. **Final Conversion CTA (`RecruitmentCTA.tsx`)** — Brand Primary (`#CCCCFF`) surface, `"Great things begin with a first step."`, Brand Energy (`#FFD580`) high-contrast CTA (`Start your application` → `/apply`).
11. **Footer (`Footer.tsx`)** — Brand Dark (`#1A1A3E`) surface, wordmark, `Learn. Explore. Build.`, section links, Opportunities and draft Privacy links, Arusha, Tanzania, and copyright notice.

## Color Application

All colors are sourced from centralized semantic tokens in `src/design/tokens.css`:

- **Brand Primary (`#CCCCFF`):** Hero background, Final CTA background, `Learn` pillar display title, footer tagline.
- **Brand Secondary (`#6666CC`):** Navbar primary CTA (`#FFFFFF` text, 5.37:1), section eyebrows, row numbers, focus outlines, process markers.
- **Brand Neutral (`#F8F8FF`):** Sticky navigation, Program Facts, About, Opportunities, Process, FAQ.
- **Brand Accent (`#B2F0E8`):** Program Benefits editorial surface, `Explore` pillar display title.
- **Brand Energy (`#FFD580`):** Final Conversion CTA button (`#1A1A3E` text), `Build` pillar display title.
- **Brand Dark (`#1A1A3E`):** Primary typography, Hero primary CTA button, Community Pillars surface, Footer surface.

## Typography

- **Display:** `Clash Grotesk` variable WOFF2 loaded locally from `public/fonts/ClashGrotesk-Variable.woff2`.
  - Hero `<h1>`: `clamp(2.875rem, 7.2vw, 6.5rem)` (`46px`–`104px`), line-height `0.94`, tracking `-0.04em`.
  - Section headings `<h2>`: `clamp(2rem, 3.9vw, 3.5rem)`, line-height `1.08`, tracking `-0.025em`.
- **UI & Body:** `Inter` Regular/Medium/SemiBold OTF loaded locally from `public/fonts/`.

## Responsive Behavior

- Desktop (`>= 1024px`): 12-column grid, `1280px` max content width, `64px` horizontal padding, `24px` gutter, `112px` section spacing, `80px` sticky navbar.
- Tablet (`768px–1023px`): 8-column composition, `32px` horizontal padding, `80px` section spacing.
- Mobile (`320px–767px`): 4-column composition, `20px` horizontal padding, `64px` section spacing, `64px` sticky navbar with accessible drawer, 2×2 facts grid, vertical process timeline.

## Interaction Specifications

- Smooth anchor scrolling respecting `prefers-reduced-motion`.
- Restrained Motion for React viewport reveals (`Reveal.tsx`), bypassed immediately under `prefers-reduced-motion: reduce`.
- CSS transitions (`150ms–250ms`) for button hover/active lift, opportunity row tint and arrow translation (`translate(4px, -4px)`), and FAQ accordion height expansion.
- Full keyboard support: skip link, visible `2px` focus rings, Escape-to-close mobile drawer with focus return, and ArrowUp/ArrowDown/Home/End navigation across FAQ triggers.

## Asset Sources

- **Official Brand Logo:** Not supplied in the workspace as of Phase 1. Rendered via `BrandMark.tsx` as a clean typographic wordmark with an explicit `SC` slot placeholder; no brand artwork was invented.
- **Editorial Photography (Placeholder):** Approved Steward Companion photographs were not supplied. Three cohesive editorial placeholder images were generated locally and converted to responsive WebP (`public/images/hero-community-*.webp`, `about-collaboration-*.webp`, `benefits-mentorship-*.webp`). Captions explicitly note that they are illustrative editorial photography and do not depict actual Steward Companion volunteers.

## Implementation Decisions & Outstanding Issues

- Development showcase route (`/design-system`) is gated behind `import.meta.env.DEV` so production builds do not expose it.
- Secondary routes (`/opportunities`, `/opportunities/:slug`, `/apply`, `/privacy`) are code-split via `React.lazy` and preserved as documented placeholders for subsequent phases.
- **Pending Owner/Team Inputs:** Official Steward Companion SVG logo, approved real photography, final copy sign-off, verified public contact details (if desired in footer), and legally reviewed privacy notice.

