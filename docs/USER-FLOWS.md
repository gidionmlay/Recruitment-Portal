# User flow map

## Public discovery & evaluation (Phases 1–3)

1. **Landing (`/`):** Visitor explores Steward Companion's Fintech Innovation and Learning Community (`Learn. Explore. Build.`), program terms, five volunteer roles, selection stages, and FAQs, then navigates to `/opportunities`, `/opportunities/:slug`, or `/apply`.
2. **Opportunity Discovery (`/opportunities`):** Visitor reviews unhidden voluntary/unpaid terms, filters roles by interest category (`?category=`), expands concise inline role previews, and opens role details or starts an application.
3. **Role Details (`/opportunities/:slug`):** Visitor evaluates role purpose, six responsibilities, candidate profile, tangible contributions, learning outcomes, and four selection stages, then initiates a role-specific application via `/apply?role={slug}` (suppressed if a role is closed or unavailable).

## Interactive multi-step application (Phase 4)

1. **Entry & Preselection (`/apply` or `/apply?role={slug}`):**
   - Validates `?role={slug}` against open opportunities. Valid open slugs preselect `primaryRoleSlug` unless the applicant already chose a role in their active draft; closed or invalid slugs show a calm notice without preselecting.
2. **Introduction (pre-step):**
   - Communicates Arusha location, three-month initial duration, hybrid arrangement, voluntary/unpaid terms, flexible mutually agreed commitment, primary + optional alternative role choice, provisional `10–15 minutes` completion estimate, and in-memory-only draft behavior before **Begin application**.
3. **Five Validated Data-Entry Stages (`Step 01–05 of 06`):**
   - **Step 01 — Personal information:** Full name, email, Tanzanian/E.164 normalized phone number, residential location.
   - **Step 02 — Educational background:** Academic status (`Currently studying` vs `Recent graduate` with adaptive field labels), institution, field of study, qualification level.
   - **Step 03 — Opportunity selection:** Primary role card (5 open tracks), optional alternative role (excluding primary; auto-cleared with notice on conflict), and primary role reason.
   - **Step 04 — Skills and experience:** Conditional suggested + custom skills, experience level, conditional suggested + custom tools (or explicit `"no experience with these tools yet"` option), optional `http/https` portfolio URL, and conditional role-specific essay. Per-role memory preserves answers if the applicant switches roles and returns, while keeping inactive role answers out of the normalized payload.
   - **Step 05 — Motivation and availability:** Why join, what to learn/develop, how to contribute, mutually agreed weekly availability, Arusha hybrid participation ability, optional referral source → **Review application**.
4. **Stage 06 Review Boundary (`/apply/review`):**
   - Direct access without a valid 5-step draft shows an incomplete-draft guard linking to the first incomplete step.
   - Complete drafts render Stage 06 (`Step 06 of 06 · Review and consent` — active, not completed), a normalized read-only summary with `Edit Step 01–05` actions, and an explicit Phase 5 boundary notice confirming no application has been submitted.

## Interruption, privacy, and accessibility

- **Exit confirmation:** Attempting to exit via `Exit application` or the header wordmark with unsaved changes opens `ExitApplicationDialog` (`<dialog>`) and restores trigger focus if cancelled.
- **Memory-only privacy:** Zero personal data is written to `localStorage`, `sessionStorage`, URL query parameters, or console logs. Refreshing clears the draft.
- **Keyboard & reduced motion:** Skip link, step-heading focus transfer, inline error association (`aria-invalid` + `aria-describedby`), native radio/checkbox cards, and `0ms` transitions under `prefers-reduced-motion: reduce`.

## Phase 5 — Complete review and honest confirmation (supersedes the Phase 4 boundary above)

1. Complete draft → `/apply/review`: “One final look.”, Step 06 / 06, five actual normalized response sections. Missing/invalid/unavailable selections show a guard to the first affected step.
2. Edit a section → explicit review-edit mode on `/apply`. Save validates and returns directly to review; a role change requests only invalid dependent answers. Cancel restores the entire reviewed snapshot. Saved edits reset declarations.
3. Review three proposed declarations and privacy status. Public submission stays unavailable until organizational and backend approval. Development-only opt-in permits synthetic simulations.
4. Submit → consolidated validation → pending locked request. Validation/rejection retains the draft; recognized server field links return to the affected step. Closed recruitment requires an opportunity change. Uncertain outcome retains the draft/key and prevents another request; no recovery guarantee is invented.
5. Accepted service receipt → replace review with `/application/success`, clear all sensitive draft/attempt data and show only a minimal receipt and next steps. Demo acceptance is prominently distinguished from real receipt. Browser Back cannot resubmit.
6. Refresh/direct confirmation access → neutral no-receipt fallback. Receipt recovery and persistence are not implemented or implied.

## Phase 6 route verification notes

All public entry routes support direct navigation under a static host with SPA fallback. Refresh intentionally resets in-memory application drafts and receipts. `/application/success` without an accepted in-session receipt shows neutral status; `/apply/review` without a valid draft guides to the affected step. Development-only `/design-system` and mock controls are absent from production. Actual route/viewport and accessibility results are in `design/06-quality-assurance/README.md`.
