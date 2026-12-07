# Component inventory

## Shared primitives

- **Button:** 48px minimum; primary, secondary, quiet, highlight, destructive, disabled and loading. Highlight is reserved for key actions. Motion is restrained.
- **Input / Textarea / Select:** visible labels, optional hint, inline validation with associated ID, invalid state and keyboard focus.
- **Choice / SelectionCard:** native checkbox/radio, keyboard-operable, visible selected styling.
- **Alert:** information, success, warning, destructive; icons and text identify states without relying on color.
- **Progress:** six named stages, current step and native `<progress>` value.
- **Accordion:** native details/summary behavior.
- **Dialog:** native `<dialog>`, accessible name/description and focus return.
- **LoadingState / EmptyState:** distinguish pending work from absent results.
- **SectionHeading / RoleListing:** consistent editorial hierarchy (`SectionHeading` supports both Phase 0 foundation headings and Phase 1 editorial `eyebrow`/`heading`/`tone` variants) and typed mock-role display.
- **Container (`src/components/shared/Container.tsx`):** polymorphic max-width (`1280px`) layout container with responsive page padding (`20px`/`32px`/`64px`).
- **BrandMark (`src/components/shared/BrandMark.tsx`):** Steward Companion typographic wordmark with explicit `SC` slot pending official logo supply; supports `light` and `dark` tones.
- **Reveal (`src/components/shared/Reveal.tsx`):** restrained Motion for React entrance wrapper that bypasses animation when `prefers-reduced-motion` is enabled.
- **Navbar (`src/components/shared/Navbar.tsx`):** sticky editorial navigation (`80px` desktop / `64px` mobile), anchor scrolling, `/apply` CTA, and accessible keyboard-operable mobile drawer.
- **Footer (`src/components/shared/Footer.tsx`):** Brand Dark (`#1A1A3E`) editorial footer with wordmark, `Learn. Explore. Build.`, section links, Opportunities and draft Privacy links, and Arusha location.

## Phase 1 landing page sections (`src/components/recruitment/landing/`)

- **RecruitmentHero:** Brand Primary (`#CCCCFF`) editorial hero with fluid Clash Grotesk `<h1>`, asymmetrical copy/CTA rail, and wide responsive WebP photography.
- **ProgramFacts:** four typography-driven facts (`03 months`, dynamically derived `05 roles`, `Arusha`, `Hybrid`).
- **AboutProgram:** `01 / Why we exist` asymmetrical portrait + editorial narrative section.
- **CommunityPillars:** `02 / Our philosophy` Brand Dark (`#1A1A3E`) editorial section for Learn, Explore, and Build.
- **VolunteerOpportunities:** `03 / Find your place` five hairline-ruled editorial rows sourced from `src/mocks/opportunities.ts`, routing to `/opportunities/:slug`.
- **ProgramBenefits:** `04 / Your development` Brand Accent (`#B2F0E8`) surface with mentorship imagery and 2×2 hairline ledger (Training, Mentorship, Networking, Practical exposure).
- **RecruitmentProcess:** `05 / The process` four-stage horizontal desktop / vertical mobile editorial timeline.
- **RecruitmentFAQ:** `06 / Good to know` sticky two-column layout with WAI-ARIA accordion and Arrow/Home/End keyboard navigation.
- **RecruitmentCTA:** Brand Primary (`#CCCCFF`) closing conversion band with Brand Energy (`#FFD580`) CTA routing to `/apply`.

## Phase 2 volunteer opportunities components (`src/components/recruitment/opportunities/`)

- **OpportunitiesHero:** Brand Primary (`#CCCCFF`) editorial hero with semantic breadcrumb (`Home / Opportunities`), fluid Clash Grotesk `<h1>`, restrained brand geometric composition, dataset-derived opportunity count (`05`), and `3–5` initial cohort note.
- **OpportunityProgramFacts:** Brand Neutral (`#F8F8FF`) 4-column desktop / 2-column mobile program terms ledger (`Arusha, Tanzania`, `Three months`, `Hybrid`, `Flexible weekly commitment`) plus an unhidden voluntary/unpaid participation notice.
- **OpportunityFilters:** interface-level category filter buttons (`All opportunities`, `Marketing`, `Finance & Research`, `Creative & Media`) with `aria-pressed`, visual dot indicator, per-category counts, and `aria-live="polite"` result status.
- **OpportunityList / OpportunityListItem:** hairline-separated editorial rows displaying stable `displayOrder` index (`01`–`05`), category, Clash Grotesk `<h3>` title, summary, metadata, and separate sibling controls for inline preview (`<button>`) and role details (`<Link>`).
- **OpportunityPreview:** restrained `AnimatePresence` inline drawer revealing concise **Contribution areas**, **Relevant skills**, and **What to expect** (`0ms` under `prefers-reduced-motion`).
- **ApplicantGuidance:** Brand Accent (`#B2F0E8`) sticky two-column editorial guidance section explaining fintech experience expectations, curiosity + practical assessment balance, and primary/optional alternative role selection.
- **OpportunitiesCTA:** Brand Dark (`#1A1A3E`) closing conversion section with Brand Energy (`#FFD580`) CTA routing to `/apply`.

## Phase 3 dynamic role details components (`src/components/recruitment/role-details/`)

- **RoleBreadcrumb:** semantic 3-level breadcrumb (`Home / Opportunities / {Role Title}`) preserving Phase 2 `?category=` filter state on return.
- **RoleHero:** Brand Primary (`#CCCCFF`) editorial hero with category eyebrow, closed-role badge support, fluid Clash Grotesk `<h1>` (up to `80px`), tagline, participation terms, primary `Apply for this role` CTA, and category-harmonized brand geometric motif.
- **OpportunitySummary:** "Opportunity at a glance" white hairline-bordered summary (`<aside>`) with Brand Energy (`#FFD580`) CTA; sticky within `.rd-body__grid` on desktop (`static` on short viewports `< 680px` high) and integrated into top document flow on mobile.
- **RoleOverview / RoleResponsibilities / CandidateProfile / RoleContributions / RoleLearningOutcomes:** editorial content sections covering `01 / The opportunity` through `05 / Your growth` (including Brand Accent `#B2F0E8` learning surface, explicit fintech-experience reassurance, mandatory vs preferred distinction, and optional portfolio guidance).
- **RelatedOpportunities:** reuses `OpportunityListItem` to display the remaining open opportunities (dynamically excluding the current role and any closed/unavailable roles) with filter-preserving navigation.
- **RoleApplicationCTA:** Brand Dark (`#1A1A3E`) closing conversion section with Brand Energy (`#FFD580`) `/apply?role={slug}` CTA (or closed notice).
- **MobileApplicationBar:** contextual safe-area-aware mobile sticky bottom bar visible only after scrolling past the Hero CTA and hidden when `RoleApplicationCTA` enters view.
- **OpportunityNotFound:** handles `not-found`, `unavailable`, and `error` (with retry) states on `/opportunities/:slug`.

## Phase 4 multi-step application components (`src/components/application/` & `src/features/application/`)

- **ApplicationProvider (`src/features/application/ApplicationProvider.tsx`):** in-memory React Context store managing introduction state, Steps 01–05 values, per-role Step 04 response memory (`roleExperienceBySlug`), safe `?role={slug}` preselection, unsaved-change detection, and consolidated Zod draft validation.
- **ApplicationHeader & ExitApplicationDialog:** minimal `80px`/`64px` header with Steward Companion `BrandMark`, program identity, and accessible native `<dialog>` exit confirmation with focus restoration when unsaved responses exist.
- **ApplicationIntroduction:** pre-questionnaire introduction presenting the 6 program conditions, provisional `10–15 minutes` completion estimate, preselection status banner, in-memory privacy notice, and `Begin application` CTA.
- **ApplicationProgress & ApplicationStepHeading:** six-stage progress bar (`role="progressbar"`, `Step 01–06 of 06`) and focus-managed step heading (`tabIndex={-1}`).
- **RoleSelectionCard & ExperienceSelectionCard:** native radio selection cards with role icons, descriptions, and non-color `Selected` badge indicators.
- **MultiSelectField:** accessible `<fieldset>` checkbox chips with custom skill/tool entry and optional `"I don't have experience with these tools yet"` toggle.
- **ConditionalQuestionGroup & FieldError & ApplicationActions:** restrained `240ms` conditional group wrapper (`0ms` under reduced motion), `role="alert"` inline field error, and `52px` step action bar.
- **Step forms (`src/features/application/steps/`):** `PersonalInformationStep`, `EducationStep`, `OpportunitySelectionStep`, `ExperienceStep`, and `MotivationStep`.
- **ApplicationPage & ApplicationReviewPage (`src/pages/`):** orchestrate `/apply` (intro + Steps 01–05) and the protected `/apply/review` Stage 06 boundary.

## Layouts and routes

`PublicLayout` provides skip link, sticky `Navbar` (with active `<NavLink>` state across `/opportunities` and `/opportunities/:slug`), main landmark, and `Footer`. `ApplicationLayout` provides a distraction-free centered `640px` application shell with `ApplicationHeader` and in-memory draft footer notice. Routes include `/` (`HomePage`), `/opportunities` (`OpportunitiesPage`), `/opportunities/:slug` (`OpportunityDetailsPage`), `/apply` (`ApplicationPage` with optional validated `?role={slug}`), `/apply/review` (`ApplicationReviewPage` Stage 06 boundary), `/design-system` (dev-only via `import.meta.env.DEV`), `/application/success`, `/privacy` and a fallback.

Final consent capture, submission simulation/adapter, `/application/success` confirmation, and `/privacy` legal text remain scheduled for Phase 5.

## Data behavior

Five supplied roles are typed in `src/mocks/opportunities.ts`. Structured landing page datasets (program info, navigation links, community pillars, benefits, recruitment stages, FAQs) are centralized in `src/data/` so backend configuration can be integrated later without redesigning presentation components. `createMockRecruitmentService` is network-free and exposes explicit simulation states. The application schema in `src/schemas/application.ts` is proposed UI validation, not a confirmed API contract. Form responses live in the React state provider only.

## Phase 5 review and confirmation

- **ApplicationReview / ReviewSection / ReviewField:** five normalized, labeled, fully expanded response sections with optional fallbacks, full essays and contextual edit actions.
- **ApplicationDeclarations:** three unchecked native controls, proposed wording, privacy-status link and associated validation errors.
- **SubmissionFeedback:** pending announcements, navigable validation summary, confirmed rejection, closed recruitment and non-retryable uncertain state using existing Alert/LoadingState primitives.
- **ApplicationReceipt:** minimal accepted service receipt, explicit demo labels, EAT date and capability-checked copy interaction.
- **ConfirmationIllustration / RecruitmentNextSteps:** restrained Accent success motif with reduced-motion support and established four-stage recruitment guidance.
- **ApplicationReviewPage / ConfirmationPage:** guarded routes within the existing ApplicationLayout; no query-string receipts.
- **useApplicationSubmission:** discriminated state, synchronous request lock, unchanged-payload key reuse, conservative transport-error handling and acceptance cleanup.
- **submission.service / submission.mock / submission.types:** consolidated schema adapter, stable field mapping, runtime receipt validation, typed request/response interfaces and development-only scenarios. The old Phase 0 mock is retained only for the showcase.
- **Extended existing provider/actions:** explicit review-edit snapshot, Cancel/Save, affected-step navigation, shared submission state. Existing Button, Alert, LoadingState, Reveal, ApplicationHeader, ApplicationProgress, StepHeading, all five forms and design tokens are reused.

## Phase 6 inventory clarification

The development-only `DesignSystemPage` uses `LegacyApplicationProvider`, `src/schemas/application.ts` and `src/services/mock-recruitment.ts` as specimen components; these are not the application submission architecture. The actual application uses `features/application/ApplicationProvider.tsx` and the typed `submission/` modules. The production build now excludes the showcase route/chunk and the submission mock chunk. No visual component was redesigned in Phase 6.
