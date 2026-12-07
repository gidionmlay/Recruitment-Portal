# Phase 3 — Dynamic Volunteer Role Details Experience

## Page Objective

Deliver one reusable, accessible, Framer-grade editorial role details experience at `/opportunities/:slug` that dynamically adapts to all five approved Steward Companion volunteer opportunities without creating five separate page templates.

The experience guides applicants through **Orientation → Understanding → Self-assessment → Value → Decision** by communicating role purpose, six responsibilities, relevant skills, preferred backgrounds, mandatory core expectations, optional portfolio context, tangible example contributions, learning and development outcomes, the four-stage selection journey, related open opportunities, and preselected application entry (`/apply?role={slug}`).

## Dynamic Routing

Route: `/opportunities/:slug`

Supported slugs (resolved strictly from `src/mocks/opportunities.ts` or injected `RecruitmentService` without silent fallback):

1. `/opportunities/marketing-community-engagement`
2. `/opportunities/finance-research`
3. `/opportunities/graphics-designer`
4. `/opportunities/content-creator`
5. `/opportunities/videographer`

State handling in `src/pages/OpportunityDetailsPage.tsx`:

- **Valid open / preview-only slug:** Renders complete editorial role template and active `/apply?role={slug}` actions.
- **Unknown / unapproved slug:** Renders `OpportunityNotFound` (`variant="not-found"`) with clear explanation, link back to `/opportunities` (preserving Phase 2 category filter state), link to `/`, and open related roles. Never silently substitutes another opportunity.
- **Closed opportunity (`availabilityStatus === 'closed'`):** Displays role details transparently with an `Applications closed` status pill and suppresses all role-specific `/apply?role={slug}` links across Hero, Sidebar, Mobile bar, and Final CTA.
- **Unavailable opportunity (`availabilityStatus === 'unavailable'`):** Renders `OpportunityNotFound` (`variant="unavailable"`) and excludes the unavailable role from open related listings.
- **Async loading & retrieval error (`service` prop):** Renders `LoadingState` while resolving and `OpportunityNotFound` (`variant="error"`) with `Try again` retry recovery on failure.

## Visual Rationale

- Maintains **Editorial Minimalism**: Brand Primary (`#CCCCFF`) hero with fluid Clash Grotesk `<h1>` (`36px`–`80px`), a category-harmonized Steward Companion architectural geometric motif (`marketing` intersecting rings, `finance-research` analytical bars, `creative-media` frame & circle), hairline-numbered responsibility rows (`01`–`06`), a Brand Accent (`#B2F0E8`) learning and development surface, and a Brand Dark (`#1A1A3E`) closing conversion band with Brand Energy (`#FFD580`) CTAs.
- Avoids boxed job-board cards, carousels, decorative clutter, or divergent per-role sub-brands.

## Desktop and Mobile Layouts

- **Desktop (`>= 1024px`):** 12-column grid (`1280px` max content width, `64px` padding). Main editorial narrative occupies columns `1–7` (`max-width: 64ch` reading comfort) while `OpportunitySummary` ("Opportunity at a glance") sits in columns `9–12`, creating a spacious 1-column + gutters (`~64px–110px`) editorial gap.
- **Tablet & Mobile (`< 1024px`):** Single-column layout (`32px` tablet / `20px` mobile padding). `OpportunitySummary` integrates naturally at the top of the body flow right below the hero (`order: -1`) before `01 / The opportunity`.

## Role Content Architecture

All five roles read from a single typed source of truth (`Opportunity` in `src/types/recruitment.ts` and `src/mocks/opportunities.ts`), eliminating duplication across `/`, `/opportunities`, and `/opportunities/:slug`:

- `id`, `slug`, `displayOrder`, `title`, `category`, `categoryLabel`
- `tagline`, `summary`, `purpose`, `overview` (`string[]`)
- `responsibilities` (6 items per role)
- `relevantSkills`, `preferredBackgrounds`, `mandatoryExpectations`
- `portfolioPreference` (`{ recommended: boolean; note: string }` — optional work samples encouraged for creative roles, never mandatory)
- `expectedContributions` (4 tangible examples per role, zero unapproved quotas)
- `learningOutcomes` (role-specific practice areas paired with `programBenefits`)
- Participation metadata (`location`, `arrangement`, `durationMonths`, `durationLabel`, `commitmentLabel`, `compensation`, `targetAudience`, `availabilityStatus`)

## Sticky Sidebar Behavior

- On desktop (`>= 1024px`), `.rd-sidebar__sticky` uses `position: sticky; top: calc(var(--nav-height) + 28px)` inside `.rd-body__grid`, accounting for the `80px` sticky `Navbar`.
- Because `.rd-body` ends before `RelatedOpportunities`, `RoleApplicationCTA`, and `Footer`, the sticky sidebar naturally unpins at the end of the main content column and never overlaps subsequent sections.
- On short desktop viewports (`@media (min-width: 1024px) and (max-height: 680px)`), `.rd-sidebar__sticky` falls back to `position: static` so no sidebar content is ever clipped.

## Contextual Mobile Application Bar Behavior

- Implemented in `MobileApplicationBar.tsx` and coordinated via `IntersectionObserver` + passive `scroll`/`resize` checks on `heroActionRef` and `finalCtaRef`.
- Appears below `1024px` **only** after the Hero CTA scrolls past the `64px` sticky mobile header AND while `RoleApplicationCTA` has not yet entered the viewport.
- Accounts for `env(safe-area-inset-bottom, 0px)`, adds `scroll-padding-bottom: 104px` on `html:has(.rd-mobile-bar--visible)` so keyboard-focused controls are never obscured (WCAG 2.2 AA 2.4.11), reserves footer clearance, and unmounts completely when hidden or when a role is closed.

## Application Preselection Contract

- Helper `buildRoleApplicationHref(role)` generates `/apply?role={slug}` only when `isApprovedOpportunitySlug(role.slug)` is true and `availabilityStatus` is `'open'` or `'preview-only'`.
- On `/apply`, `ApplicationForm.tsx` validates `?role=` against `mockOpportunities`, displays an informational banner confirming the preselected role, pre-populates `primaryRole` in React memory if unset, and leaves the applicant free to change both primary and alternative roles. No real applicant data is collected; full Phase 4 application pages remain pending.

## Accessibility Considerations

- Single dynamic `<h1>` per route (`role.title` or state heading), logical `<h2>` → `<h3>` hierarchy, semantic `<nav aria-label="Breadcrumb">` with `aria-current="page"`, and `<aside aria-labelledby>` for "Opportunity at a glance".
- Explicit distinction between required core expectations, preferred backgrounds, and optional portfolio context — plus a clear callout that prior professional fintech experience is not mandatory.
- Closed and unavailable states use text pills and `role="status"` messages rather than color alone.
- Restrained transitions (`150ms–220ms`) bypass motion under `prefers-reduced-motion: reduce`.

## Reused and New Components

- **Reused:** `PublicLayout`, `Navbar` (active across `/opportunities/*`), `Footer`, `Container`, `Button`, `SectionHeading`, `Reveal`, `LoadingState`, `Alert`, `OpportunityListItem`, `RecruitmentProcess` (extended with `embedded` and custom stages props).
- **New (`src/components/recruitment/role-details/`):** `RoleBreadcrumb`, `RoleHero`, `OpportunitySummary`, `RoleOverview`, `RoleResponsibilities`, `CandidateProfile`, `RoleContributions`, `RoleLearningOutcomes`, `RelatedOpportunities`, `RoleApplicationCTA`, `MobileApplicationBar`, `OpportunityNotFound`, composed in `src/pages/OpportunityDetailsPage.tsx`.

## Outstanding Decisions

- Owner review and sign-off of centralized role overview paragraphs, responsibilities, skills, preferred backgrounds, learning outcomes, and optional portfolio notes in `src/mocks/opportunities.ts`.
- Confirmation with Tamimu on `GET /api/v1/opportunities/{slug}` payload fields, closed/unavailable HTTP status semantics, and `/apply?role={slug}` slug-to-`opportunityId` resolution (`docs/API-HANDOFF.md`).

