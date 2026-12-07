# Project progress

## Phase 0 — Foundation (Completed)

- Inspected the initially empty Recruiter directory; confirmed no official logo or photography assets were present.
- Configured local Clash Grotesk variable WOFF2 and Inter OTF fonts with license notices in `public/fonts/`.
- Established Tailwind CSS v4 `@theme static` tokens, strict TypeScript, ESLint, Prettier, Vite, Vitest, and Playwright + axe-core testing setup.
- Built shared UI primitives, route shells, typed opportunity mocks, proposed application schema, network-free mock service, and in-memory draft state.

## Phase 1 — Public Recruitment Landing Page (Completed)

- Audited Phase 0 foundation, docs, tokens, fonts, and routing; preserved working primitives and fixed a pre-existing contrast issue in the `/design-system` grid demo.
- Extended `src/design/tokens.css` with official Steward Companion semantic brand palette aliases and editorial typography/spacing tokens.
- Centralized structured landing page content into typed datasets in `src/data/` (`program.ts`, `navigation.ts`, `pillars.ts`, `benefits.ts`, `process.ts`, `faq.ts`) and added concise editorial summaries to `src/mocks/opportunities.ts`.
- Generated and optimized three responsive WebP editorial placeholder photography sets in `public/images/`, explicitly captioned as illustrative rather than actual program volunteers.
- Implemented all eleven landing page sections (`Navbar`, `RecruitmentHero`, `ProgramFacts`, `AboutProgram`, `CommunityPillars`, `VolunteerOpportunities`, `ProgramBenefits`, `RecruitmentProcess`, `RecruitmentFAQ`, `RecruitmentCTA`, `Footer`) composed in `src/pages/HomePage.tsx`.
- Gated `/design-system` behind `import.meta.env.DEV` and code-split secondary routes with `React.lazy`.
- Added comprehensive Playwright tests (`tests/landing.spec.ts`) covering all eleven sections, five approved roles, local font loading, image loading, seven responsive viewports (`320px`–`1920px`), FAQ keyboard navigation, mobile menu Escape/focus return, reduced motion, and axe-core accessibility scans.
- Documented Phase 1 architecture and decisions in `design/01-landing-page/README.md`, `docs/DESIGN-DECISIONS.md`, and `docs/COMPONENTS.md`.

## Phase 2 — Volunteer Opportunities Experience (Completed)

- Audited Phase 0 and Phase 1 implementations, preserving global tokens, shared layouts, and reusable primitives.
- Extended `Opportunity` in `src/types/recruitment.ts` and `src/mocks/opportunities.ts` with stable Phase 2 slugs (`marketing-community-engagement`, `finance-research`, `graphics-designer`, `content-creator`, `videographer`), `displayOrder`, interface-level `category`/`categoryLabel`, concise editorial summaries, `contributionAreas`, `relevantSkills`, `whatToExpect`, and `availabilityStatus`.
- Added pure filter/query helpers (`parseOpportunityFilter`, `filterOpportunities`) with unit tests in `src/mocks/opportunities.test.ts`.
- Enhanced shared `Navbar` so `Opportunities` routes to `/opportunities` with accessible active indication (`aria-current="page"` + bottom indicator) while preserving cross-route home section links (`/#about`, `/#process`).
- Implemented `src/pages/OpportunitiesPage.tsx` and eight modular editorial components in `src/components/recruitment/opportunities/` (`OpportunitiesHero`, `OpportunityProgramFacts`, `OpportunityFilters`, `OpportunityList`, `OpportunityListItem`, `OpportunityPreview`, `ApplicantGuidance`, `OpportunitiesCTA`).
- Added URL query synchronization (`?category=`), safe fallback for invalid query values, browser Back/Forward support, filter preservation when returning from `/opportunities/:slug`, and automatic clearing of invalid expanded previews upon filtering.
- Added comprehensive Playwright E2E, responsive (`320px`–`1920px`), keyboard, reduced-motion, and axe-core tests in `tests/opportunities.spec.ts`.
- Updated `design/02-opportunities/README.md`, `docs/DESIGN-DECISIONS.md`, `docs/COMPONENTS.md`, and `docs/API-HANDOFF.md`.

## Phase 3 — Dynamic Volunteer Role Details Experience (Completed)

- Audited Phase 0–2 implementations and extended the centralized `Opportunity` schema (`src/types/recruitment.ts`, `src/mocks/opportunities.ts`) with full role detail fields (`tagline`, `purpose`, `overview`, `responsibilities`, `preferredBackgrounds`, `mandatoryExpectations`, `portfolioPreference`, `expectedContributions`, `learningOutcomes`, `targetAudience`, and `'unavailable'` status support).
- Implemented one reusable dynamic template (`src/pages/OpportunityDetailsPage.tsx`) and twelve modular components in `src/components/recruitment/role-details/` serving all five approved slugs (`marketing-community-engagement`, `finance-research`, `graphics-designer`, `content-creator`, `videographer`).
- Reused `RecruitmentProcess` (in embedded mode for `"What happens next?"`) and `OpportunityListItem` (for `"Discover other possibilities."` related roles).
- Implemented desktop sticky `"Opportunity at a glance"` sidebar (with automatic `static` fallback on short viewport heights `< 680px`) and a contextual safe-area-aware mobile bottom application bar that appears after scrolling past the Hero CTA and hides when the Final CTA enters view.
- Implemented `/apply?role={slug}` preselection contract (`buildRoleApplicationHref`) with dataset validation, closed/unavailable action suppression, and in-memory preselection banner on the `/apply` placeholder without locking the applicant's choice or collecting real data.
- Added unit/component tests (`src/mocks/opportunities.test.ts`, `src/pages/OpportunityDetailsPage.test.tsx`) and Playwright E2E, responsive (`320px`–`1920px`), sticky sidebar, mobile bar, keyboard, reduced-motion, and axe-core tests (`tests/role-details.spec.ts`).
- Documented Phase 3 in `design/03-role-details/README.md` and updated `docs/DESIGN-DECISIONS.md`, `docs/COMPONENTS.md`, and `docs/API-HANDOFF.md`.

## Phase 4 — Interactive Multi-Step Application Experience (Completed)

- Audited Phase 0–3 foundations, user flows, schemas, and UI primitives; preserved backward compatibility for the dev-only `/design-system` showcase while replacing the Phase 0 `/apply` and `/apply/review` placeholders.
- Implemented dedicated centered `ApplicationLayout` (`80px`/`64px` header, `640px` measure, Brand Neutral `#F8F8FF` canvas without outer floating card, accessible `ExitApplicationDialog`, and transparent in-memory draft notice).
- Implemented pre-questionnaire `ApplicationIntroduction` (`"Your next chapter starts here."`, 6 program conditions, provisional `10–15 minutes` completion estimate, validated `?role={slug}` preselection notices, and `Begin application` entry).
- Implemented six-stage `ApplicationProgress` (`role="progressbar"`, `Step 01–06 of 06`) and five React Hook Form + Zod steps (`PersonalInformationStep`, `EducationStep`, `OpportunitySelectionStep`, `ExperienceStep`, `MotivationStep`) with operator-agnostic Tanzanian E.164 phone normalization (`phone.utils.ts`).
- Implemented centralized conditional role configurations (`roleQuestions.config.ts`) across all five approved slugs, custom skill/tool entry, explicit `"no experience with these tools yet"` toggle, primary/alternative conflict clearing, and per-role Step 04 memory (`roleExperienceBySlug`) that recovers previous role answers if switched back while emitting only the active role in the normalized payload.
- Implemented protected `/apply/review` Stage 06 boundary (`ApplicationReviewPage.tsx`) that guards against incomplete direct access and previews validated normalized responses without simulating submission or collecting real applicant data.
- Added unit/component tests (`src/features/application/application.test.tsx`) and Playwright E2E, responsive (`320px`–`1920px`), exit-dialog focus, storage-privacy, reduced-motion, and axe-core tests (`tests/application.spec.ts`).
- Created `design/04-application/README.md` and updated `docs/DESIGN-DECISIONS.md`, `docs/COMPONENTS.md`, `docs/USER-FLOWS.md`, and `docs/API-HANDOFF.md`.

## Remaining blockers / decisions before Phase 5

- Official Steward Companion logo SVG asset (to replace `SC` placeholder slot in `BrandMark.tsx`).
- Approved real Steward Companion photography (to replace illustrative WebP placeholders in `public/images/`).
- Owner review of proposed landing page copy, role summaries, and FAQ text.
- Legal/organizational approval of privacy notice and consent wording.
- Backend API handoff confirmation with Tamimu (`docs/API-HANDOFF.md`).

## Phase 5 — Application review, submission and confirmation

- Audited Phase 0–4 docs, feature provider, legacy showcase compatibility, five RHF/Zod steps, role configuration, review boundary and application layout. Reused the working foundations.
- Replaced the boundary summary with a complete 720px editorial review: all five normalized sections, full multiline answers, optional fallbacks and active role-specific content.
- Added transactional contextual edits with Save/Cancel, snapshot restoration, affected-step validation on role change, and declaration reset after saves.
- Added proposed native participation/accuracy/privacy acknowledgements with validation and a working privacy-status link. Public submission remains explicitly unavailable.
- Added typed service/request/receipt contracts, consolidated validation, stable field mapping, explicit submission states, synchronous duplicate protection, in-memory attempt-key reuse and conservative uncertain outcomes.
- Added DEV-only opt-in synthetic submission scenarios for acceptance, delay, validation, confirmed-not-sent network error, uncertainty, closed recruitment, rejection and unexpected error. No actual applications are sent.
- Replaced the success placeholder with a receipt-protected confirmation, minimal receipt/copy interaction, established recruitment guidance and neutral direct-access/refresh fallback. Confirmed acceptance clears all sensitive draft/attempt data.
- Added Phase 5 unit/component and browser tests, production guard checks and desktop/mobile screenshot capture. Actual final results and acceptance checklist are recorded in `design/05-review-confirmation/REPORT.md`.
- Updated design decisions, components, flows and proposed API handoff. `design/05-review-confirmation/README.md` records architecture and unresolved decisions.
- At Phase 5 completion, production readiness still depended on an approved privacy notice/declarations, backend contracts/integration, live availability and brand/content approval. Phase 6 work is recorded below.

## Phase 6 — Frontend QA and backend handoff

- Created an initial evidence-based audit before remediation, then isolated the DEV showcase and submission mock from production chunks. Updated stale root/design-system documentation.
- Added the Phase 6 route/responsive/accessibility audit suite and five role-specific application journeys using synthetic data.
- Created the 12-file Tamimu handoff package plus synthetic JSON contract examples, field dictionary, environment guide and readiness gates.
- Measured token contrast and local Chromium laboratory loading metrics; documented browser/device/Lighthouse limitations and formatting drift rather than claiming unmeasured results.
- Final command results, issue classifications and readiness verdicts are in `design/06-quality-assurance/README.md` and `handoff/09-TESTING-REPORT.md`. Production recruitment remains disabled pending backend and organizational approval.
