# Phase 2 — Volunteer Opportunities Experience

## Page Objective

Implement the public volunteer opportunities experience at `/opportunities`, guiding prospective applicants through **Discover → Explore → Evaluate → Decide**.

The page communicates the five approved volunteer role tracks, essential participation terms (voluntary and unpaid, three months initially, hybrid in Arusha, flexible weekly commitment), lightweight category discovery, optional inline role previews, direct navigation to `/opportunities/:slug` role placeholders, and direct entry to `/apply`.

## Information Architecture

1. **Shared Navigation (`Navbar.tsx`)** — Reused Phase 1 sticky navigation with active state (`aria-current="page"` + bottom bar) for `/opportunities`, cross-route home anchor navigation (`/#about`, `/#process`), and `/apply` CTA.
2. **Opportunities Hero (`OpportunitiesHero.tsx`)** — Brand Primary (`#CCCCFF`) editorial canvas featuring semantic breadcrumb (`Home / Opportunities`), eyebrow `01 / Find your place`, fluid Clash Grotesk `<h1>` (`"Different talents. Shared ambitions."` up to `88px`), supporting copy, restrained brand geometric composition, and dataset-derived opportunity count (`05 Volunteer opportunities` + `Initial cohort target: 3–5 volunteers`).
3. **Program Information (`OpportunityProgramFacts.tsx`)** — Brand Neutral (`#F8F8FF`) four-column desktop / two-column mobile ledger (`Arusha, Tanzania`, `Three months`, `Hybrid`, `Flexible weekly commitment`) paired with an unhidden participation notice stating that all positions are voluntary and unpaid.
4. **Opportunity Discovery (`OpportunityFilters.tsx`)** — `02 / Explore opportunities`, `"Find where you belong."`, interface-level category filter controls (`All opportunities`, `Marketing`, `Finance & Research`, `Creative & Media`), and a screen-reader-accessible live result count (`role="status"`).
5. **Opportunity Listings & Inline Previews (`OpportunityList.tsx`, `OpportunityListItem.tsx`, `OpportunityPreview.tsx`)** — Hairline-ruled editorial rows displaying stable sequential index (`01`–`05`), category label, Clash Grotesk `<h3>` title, concise editorial summary, participation metadata, a dedicated `Role preview` button, and a separate native `View role details` link. Expanding a preview reveals concise **Contribution areas**, **Relevant skills**, and **What to expect**.
6. **Applicant Guidance (`ApplicantGuidance.tsx`)** — Brand Accent (`#B2F0E8`) editorial surface (`03 / A little guidance`, `"You don't need to have everything figured out."`) clarifying that prior fintech career experience is not mandatory, curiosity and practical readiness matter, interview and practical assessment still apply, and applicants can choose one primary role plus one optional alternative role.
7. **Final Conversion CTA (`OpportunitiesCTA.tsx`)** — Brand Dark (`#1A1A3E`) closing band (`"Potential starts with possibility."`) with a high-contrast Brand Energy (`#FFD580`) `"Start your application"` CTA routing to `/apply` without requiring role pre-selection.
8. **Shared Footer (`Footer.tsx`)** — Reused Phase 1 Brand Dark footer with cross-route home anchor handling.

## Visual Rationale

- Designed specifically for the actual scale of **five curated roles** — avoiding search bars, pagination, heavy filter sidebars, or repetitive boxed job cards.
- Visual interest in the hero comes from typography, proportion, and a restrained Swiss/Framer geometric composition using Brand Neutral (`#F8F8FF`), Brand Accent (`#B2F0E8`), and a Brand Energy (`#FFD580`) focal accent rather than stock photography.
- Hairline dividers and editorial spacing keep scanning effortless across desktop, tablet, and mobile.

## Role Category Structure

Interface-level discovery aids (explicitly noted as non-departmental):

- **All opportunities (`all`):** all 5 roles (default)
- **Marketing (`marketing`):** Marketing & Community Engagement Volunteer (1)
- **Finance & Research (`finance-research`):** Finance & Research Volunteer (1)
- **Creative & Media (`creative-media`):** Graphics Designer, Content Creator, Videographer (3)

## Filtering & Navigation Behavior

- Synchronized with `?category=<id>` via React Router `useSearchParams` (`all` clears the query parameter to keep `/opportunities` canonical).
- Invalid query values (e.g. `?category=unknown`) safely resolve to `'all'` via `parseOpportunityFilter`.
- Browser Back and Forward buttons restore prior filter states without full page reloads or scroll jumps (`preventScrollReset: true`).
- Navigating to `/opportunities/:slug` passes `location.search` in router link state so `← All opportunities` preserves the active category filter on return.

## Role Preview Behavior

- Each listing separates the preview toggle (`<button type="button" aria-expanded aria-controls>`) from the details link (`<Link to="/opportunities/:slug">`) — no nested interactive controls or clickable `<div>` wrappers.
- Switching filters automatically clears any expanded preview whose role is excluded from the filtered set (`activeExpandedSlug` derivation + filter handler cleanup).
- Expansion uses `AnimatePresence` + `motion.div` (`220ms` cubic-bezier) and renders instantaneously (`0ms`) when `prefers-reduced-motion` is active.

## Responsive Layouts

- **Desktop (`>= 1024px`):** 12-column grid (`1280px` max width, `64px` padding), asymmetric 8/4 hero with geometric ledger, 4-column facts strip, inline filter group + live count, horizontal editorial rows with 3-column inline previews, sticky 5/6 guidance split.
- **Tablet (`768px–1023px`):** 8-column flow (`32px` padding), 3-column preview grid, wrapped filter controls.
- **Mobile (`320px–767px`):** 4-column flow (`20px` padding), 2×2 facts strip, wrapped `44px+` touch-target filter buttons, stacked role rows with untruncated titles and stacked preview sections.

## New & Reused Components

- **Reused:** `PublicLayout`, `Navbar` (enhanced with `<NavLink>` active indicator), `Footer`, `Container`, `SectionHeading`, `Reveal`, `EmptyState`.
- **New (`src/components/recruitment/opportunities/`):** `OpportunitiesHero`, `OpportunityProgramFacts`, `OpportunityFilters`, `OpportunityList`, `OpportunityListItem`, `OpportunityPreview`, `ApplicantGuidance`, `OpportunitiesCTA`, composed in `src/pages/OpportunitiesPage.tsx`.

## Data Architecture

Extended `Opportunity` in `src/types/recruitment.ts` and `src/mocks/opportunities.ts` with:

- `id` (`RoleId` preserved for application schema compatibility)
- `slug` (`marketing-community-engagement`, `finance-research`, `graphics-designer`, `content-creator`, `videographer`)
- `displayOrder` (`1`–`5`)
- `category` (`marketing` | `finance-research` | `creative-media`) and `categoryLabel`
- `summary`, `contributionAreas`, `relevantSkills`, `whatToExpect`
- `location`, `arrangement`, `durationMonths`, `durationLabel`, `commitmentLabel`, `compensation`, `availabilityStatus`, `description`, `source`

## Accessibility Considerations

- Single `<h1>`, logical `<h2>` → `<h3>` → `<h4>` hierarchy, semantic `<nav aria-label="Breadcrumb">` with `aria-current="page"`.
- Filter controls use `aria-pressed` paired with solid fill, border, font weight, and dot indicator (not color alone).
- Expanded rows add an inset `3px` accent bar, button border change, label change (`Role preview` / `Close preview`), and rotated chevron (not color alone).
- Screen-reader-specific suffixes (`for {role.title}`) disambiguate every `Role preview` button and `View role details` link.
- Live result count uses `role="status"` and `aria-live="polite"`.

## Outstanding Decisions

- Review and approve proposed role summaries, contribution areas, relevant skills, and `whatToExpect` copy before Phase 3 role detail pages.
- Confirm with Tamimu whether opportunity categories and preview fields will be served by `GET /api/v1/opportunities` or maintained as frontend editorial metadata (`docs/API-HANDOFF.md`).

