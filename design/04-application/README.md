# Phase 4 — Interactive Multi-Step Application Experience

## Application Objectives

Provide a calm, human-centered, accessible onboarding experience at `/apply` for prospective Steward Companion volunteers in Arusha, Tanzania — combining Framer-grade editorial typography and whitespace with modern digital onboarding ergonomics, conditional role adaptation, per-role response preservation in memory, and a protected transition boundary to `/apply/review` ahead of Phase 5.

## User Journey

1. **Entry:** Visitor arrives directly at `/apply` (via `Apply now` / `Start your application`) or with role preselection via `/apply?role={slug}` from a Phase 3 role details page.
2. **Introduction (pre-step):** Reviews essential program conditions (Arusha hybrid arrangement, three months initially, voluntary and unpaid, flexible mutually agreed weekly commitment, primary + optional alternative role), provisional `10–15 minutes` completion estimate, and transparent in-memory draft notice before clicking **Begin application**.
3. **Steps 01–05:** Completes five focused, validated steps with bidirectional `Previous` / `Continue` navigation, step-heading focus transfer, and an accurate six-stage progress bar.
4. **Review Boundary (`/apply/review`):** Reaches Stage 06 (`Step 06 of 06 · Review and consent`), previews the normalized application summary (with direct `Edit Step 01–05` controls), and sees the explicit Phase 5 boundary notice confirming that nothing has been submitted.
5. **Interrupted Exit:** Clicking `Exit application` or the header wordmark while unsaved responses exist opens `ExitApplicationDialog` (`<dialog>`) with focus return on cancel.

## Step Architecture & Question Inventory

### Introduction (Not counted as a step)
- Heading: `"Your next chapter starts here."`
- Preselection notice (if `?role={slug}` supplied), 6 program conditions ledger, provisional `10–15 minutes` estimate, in-memory draft notice, **Begin application** action.

### Step 01 — Personal Information (`"Let's get to know you."`)
1. `fullName` — Full name (required, Unicode letters/spaces/apostrophes/hyphens, 2–120 chars)
2. `email` — Email address (required, RFC/Zod email validation, max 254 chars)
3. `phone` — Phone number (required, supports all Tanzanian prefixes `07XX`, `06XX`, `02XX` with spaces/hyphens or `+255`, normalized to E.164 `+255XXXXXXXXX` via `phone.utils.ts`)
4. `location` — Current residential location (required, 2–160 chars)

### Step 02 — Educational Background (`"Tell us about your journey."`)
1. `academicStatus` — Required radio cards (`Currently studying` | `Recent graduate`)
2. `institution` — Required text input with conditional label (`Current institution or university` vs `Most recent institution or university`)
3. `fieldOfStudy` — Required text input with conditional label (`Current course or field of study` vs `Completed course or field of study`)
4. `educationLevel` — Required select (`Certificate`, `Diploma`, `Bachelor's degree`, `Master's degree`, `Other`) with conditional label

### Step 03 — Opportunity Selection (`"Find where you belong."`)
1. `primaryRoleSlug` — Required `RoleSelectionCard` radio cards for the 5 open volunteer slugs (`marketing-community-engagement`, `finance-research`, `graphics-designer`, `content-creator`, `videographer`)
2. `alternativeRoleSlug` — Optional select dynamically excluding `primaryRoleSlug`
3. `primaryRoleReason` — Required textarea (`max 1,500 chars`, no punitive minimum essay length)

### Step 04 — Skills and Experience (`"Show us your potential."`)
1. `selectedSkills` + `customSkills` — Required `MultiSelectField` adapting to `primaryRoleSlug` + custom skill addition
2. `experienceLevel` — Required `ExperienceSelectionCard` radio cards (`I'm just getting started.`, `I've been learning and practicing.`, `I've completed some projects.`, `I have practical working experience.`)
3. `selectedTools` + `customTools` + `noToolsExperience` — Required `MultiSelectField` adapting to `primaryRoleSlug` + custom tool addition + explicit `"I don't have experience with these tools yet — I'm eager to learn."` checkbox
4. `portfolioUrl` — Optional `http://` or `https://` URL (`max 500 chars`)
5. `roleQuestionAnswer` — Required open-ended textarea (`max 2,000 chars`) rendering the centralized prompt for `primaryRoleSlug`

### Step 05 — Motivation and Availability (`"What inspires you?"`)
1. `whyJoin` — Required textarea (`Why do you want to join Steward Companion?`, max 2,000 chars)
2. `learnDevelop` — Required textarea (`What would you like to learn or develop?`, max 2,000 chars)
3. `contribute` — Required textarea (`How would you like to contribute?`, max 2,000 chars)
4. `weeklyAvailability` — Required radio cards (`Less than five hours`, `Five to ten hours`, `More than ten hours`, `Flexible — let's discuss`)
5. `hybridAvailability` — Required radio cards (`Yes`, `I would like to discuss my availability`, `No`)
6. `referralSource` — Optional select (`WhatsApp`, `Instagram`, `LinkedIn`, `University or college`, `Friend or referral`, `Other`)

## Conditional Question Rules & Per-Role Memory

- Configured centrally in `src/features/application/roleQuestions.config.ts` across all five approved slugs.
- Step 04 role-specific responses (`selectedSkills`, `customSkills`, `selectedTools`, `customTools`, `noToolsExperience`, `roleQuestionAnswer`) are stored per role slug in `roleExperienceBySlug`.
- Common Step 04 responses (`experienceLevel`, `portfolioUrl`) persist across role changes.
- When switching `primaryRoleSlug` in Step 03:
  1. If `primaryRoleSlug === alternativeRoleSlug`, the conflicting alternative role is cleared automatically with an inline status notice.
  2. If the previous role had substantial Step 04 responses, an informational notice confirms Step 04 updated for the new role while keeping earlier answers safely recoverable in memory if the applicant switches back.
  3. `validateCompleteApplicationDraft` includes **only** the active `primaryRoleSlug`'s Step 04 responses in the normalized payload.

## Form Validation Rules

- Built with React Hook Form (`mode: 'onSubmit'`, `reValidateMode: 'onChange'`) and modular Zod schemas (`personalStepSchema`, `educationStepSchema`, `opportunityStepSchema`, `experienceStepSchema`, `motivationStepSchema`).
- Avoids premature error display before step submission, clears errors immediately as corrected, focuses the first invalid control, and validates role identifiers against live open status (`isOpportunityAcceptingApplications`).

## Application State & Data Privacy Decisions

- Managed via `ApplicationProvider` (`src/features/application/ApplicationProvider.tsx`) in React memory only.
- **Zero personal data persistence:** Never writes to `localStorage`, `sessionStorage`, URL query parameters, analytics events, or `console.log`.
- Refreshing or closing the browser tab clears the draft completely; this limitation is communicated transparently on the Introduction screen, in the `ApplicationLayout` footer, in `ExitApplicationDialog`, and on `/apply/review`.

## Responsive Layouts & Motion

- Dedicated `ApplicationLayout` on Brand Neutral (`#F8F8FF`) without marketing chrome or an outer floating card.
- Header: `80px` desktop / `64px` mobile; centered content measure: `640px` max width (`32px` desktop / `20px` mobile horizontal padding); headings `30px–46px`; `16px` form text (prevents iOS auto-zoom); `54px` inputs; `52px` action buttons; `24px` vertical field rhythm; `8px` radius.
- Verified across `320px`–`1920px` with zero horizontal overflow.
- Restrained step (`260ms`) and conditional question (`240ms`) transitions via `Motion for React`, reduced to `0ms` under `prefers-reduced-motion: reduce`.

## Accessibility Considerations

- Semantic `<form>`, `<fieldset>` + `<legend>`, explicit `<label htmlFor>`, native radio/checkbox inputs inside selection cards and chips, `aria-invalid` + `aria-describedby` linking hints and inline `role="alert"` field errors.
- Non-color-only selection indicators (`Selected` badge + checkmark + inset border).
- Accessible `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and `aria-valuetext`, plus programmatic step-heading focus transfer (`tabIndex={-1}`).
- Native `<dialog>` for `ExitApplicationDialog` with Escape handling and trigger focus restoration.

## Review Route Boundary & Outstanding Decisions

- Direct navigation to `/apply/review` without a valid 5-step draft renders an incomplete-draft guard directing the visitor to the first incomplete step.
- Stage 06 (`Review and consent`) remains active — never marked completed or submitted — pending Phase 5 consent, submission simulation/adapter, and confirmation screens.
- **Outstanding items before Phase 5 / production:** Legal approval of privacy & consent wording, owner review of provisional `10–15 minutes` completion estimate and question wording, official Steward Companion SVG logo asset, and Tamimu's confirmation of the Phase 4 normalized payload contract in `docs/API-HANDOFF.md`.

