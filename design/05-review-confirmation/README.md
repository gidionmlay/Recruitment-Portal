# Phase 5 — Application review, submission and confirmation

## Objective and scope

Finish the public frontend applicant journey without presenting a simulation as an actual received application. Phase 0–4 public pages retain their approved layouts. No backend, database, email delivery, authentication or applicant persistence has been added. Phase 6 has not started.

## Pre-implementation audit

Reviewed all seven project documents, routing, both application providers, the legacy showcase schema/service, five React Hook Form steps, consolidated Zod validation, role question configuration, primitives, tokens and existing tests. The actual questionnaire uses `features/application/ApplicationProvider.tsx`; the older `state/` provider and `schemas/application.ts` remain isolated compatibility foundations for the development showcase. The application layout already keeps the feature provider mounted across `/apply`, `/apply/review` and `/application/success`.

The Phase 4 review boundary was guarded and rendered real normalized responses, but edit actions resumed the sequential questionnaire. Success was an unprotected placeholder, with no live service. Existing per-role draft memory and normalization were reusable. Git repository metadata is unavailable in this workspace; no commit or diff claim is made.

Unresolved production blockers found: approved privacy notice and declaration wording; Tamimu's backend and API agreement; live recruitment availability; official logo artwork (the existing labeled wordmark placeholder is retained). Existing illustrative photography and editorial copy still need organizational approval.

## Review composition and visual rationale

`/apply/review` uses the existing minimal application header, progress, local Clash Grotesk and Inter, Neutral canvas and a maximum 720px reading measure. “One final look.” leads into five fully expanded numbered sections. A white surface, hairline border, 8px radius, 16–24px padding and 20px separation establish the hierarchy without a dashboard. Label/value pairs stack on mobile; selected short values use two columns on wider screens. Essay answers retain line breaks, wrap long tokens, and are never truncated. Optional empty values say “Not provided”. Only active role answers appear. Portfolio addresses are displayed as text, avoiding unnecessary requests to third-party websites.

`ApplicationReview`, `ReviewSection` and `ReviewField` compose the normalized application. Section actions have descriptive accessible names. The final action alone uses Brand Energy. A restrained Accent circle/check and Accent receipt surface mark confirmation. Immediate entry reveal prevents long pages from remaining invisible below an intersection threshold. Reduced motion disables reveals and the 500ms confirmation animation uses the existing motion token.

## Contextual editing and shared architecture changes

The existing feature provider adds an explicit review-edit transaction snapshot, cancellation, completion and the submission controller. Each Edit action starts at its corresponding step with saved values. Existing React Hook Form and Zod section validation is reused; `ApplicationActions` supplies “Save changes” and “Cancel edits”. Save returns directly to review after consolidated validation. A primary role change routes to Step 04 only when its responses need work. Unrelated completed steps are preserved. Cancel restores the entire snapshot, including a role change provisionally saved before dependent questions. Saving a review edit resets acknowledgements so changed information can be reviewed again.

If configured suggestions change, consolidated validation detects obsolete selected skills/tools and guides the applicant to Step 04. That form filters obsolete suggestions from its defaults so they can be replaced; custom skills/tools remain supported. Closed/unavailable identifiers and matching primary/alternative selections fail existing opportunity validation. Unknown/incomplete direct review access shows the first affected step; no empty summary is presented as complete.

## Declarations and privacy

Three unchecked native checkboxes present proposed voluntary/unpaid three-month participation, information accuracy and privacy acknowledgement wording. The complete explanatory text labels each control. Missing acknowledgements receive associated inline errors and a navigable summary. No marketing permissions are included.

The existing `/privacy` route is a clearly labeled draft-status page, not an approved privacy policy. It opens separately to preserve in-memory review state. Public submission and acknowledgements are disabled with an explanation until the notice and backend are approved. Development reviewers explicitly enable a synthetic-data simulation before exercising declarations. Its notice version is `DEMO-NOTICE-UNAPPROVED`, never a production legal version.

No storage, analytics, error-tracking or network calls were added. Applicant data, edit snapshots, normalized attempt data and receipts remain in React/ref memory. Confirmed acceptance removes the draft, role history, edit snapshot, declarations and request fingerprint. Only source, service-issued reference, primary role, received date and status remain for the current mounted application session. Refresh/unmount loses the receipt and shows a neutral fallback. No receipt persistence/recovery is approved.

## Validation and submission state model

`validateSubmission` composes the existing five Zod schemas with `declarationSchema`, gathers field/step issues and calls the existing complete-draft normalizer. It validates availability against current frontend configuration, conditional selections, optional URLs, role separation and declaration/notice requirements. Backend validation remains authoritative; client validation is not a security boundary.

The discriminated submission union supports `idle`, `validating`, `submitting`, `validation-error`, `rejected`, `uncertain`, `recruitment-closed` and `accepted`. A synchronous ref lock prevents repeated activation before React updates. Pending UI announces “Submitting application...”, disables edits and submission and preserves the layout. Browser Back cannot expose an editable pending or uncertain questionnaire. Accepted navigation replaces review and blocks resubmission.

`crypto.randomUUID()` creates an in-memory attempt key. Confirmed non-acceptance can retry unchanged normalized payloads with the same key; changed payloads receive a new key. Both snapshot and key are retained through uncertainty, which locks further submission. No status polling, automatic retry or changed-payload retry is available after uncertainty. Server-side idempotency and recovery guarantees remain unconfirmed dependencies.

## Mock scenarios and recovery

Development-only controls on a completed review offer accepted, delayed acceptance (1.8 seconds only in the mock), server validation error, confirmed-not-sent network error, uncertain, recruitment closed, confirmed rejection, and unexpected transport exception scenarios. No synthetic form is injected into the production review. Fill the five steps with invented details, expand “Development simulation”, explicitly enable it, select a scenario, acknowledge the declarations and submit.

The mock accepts the normalized draft in memory without a transport. Its accepted reference starts `DEMO-`; all confirmation/receipt labels distinguish simulation from live recruitment. Production has no active adapter and never falls back to a mock.

Recognized server fields map to the relevant step and remain visible when editing that section. Unknown field identifiers become a generic application issue, without echoing internal messages. Confirmed non-acceptance preserves responses. Closed recruitment disables further submissions until the applicant changes opportunity. A thrown transport exception or malformed accepted receipt is uncertain, because neither proves the server failed to receive a request. Uncertainty gives an honest explanation, retains responses and blocks unsafe retry.

## Confirmation and receipt

`/application/success` requires an accepted, runtime-validated receipt in the shared provider. Reference, timestamp, role and response source are validated; a missing reference is uncertain, never fabricated. The production adapter is deliberately blocked pending approval. Direct navigation and refresh show “No receipt is available in this tab.”

`ApplicationReceipt` exposes no contact details. It displays a copy action only when a reference and clipboard capability exist, handles copying failures accessibly, and formats dates explicitly in Africa/Dar_es_Salaam. `RecruitmentNextSteps` describes review, shortlisted interview, role-specific assessment, and selection/onboarding. There are no invented dates, guarantees or live tracking claims. Simulations explicitly say that no follow-up will occur.

## Responsive and accessibility approach

Widths 320–1920px, natural document flow, full-width final action, safe-area footer inherited from the application layout, wrapping reference/URLs, native controls, visible focus, heading focus after navigation, linked validation errors, status announcements, icon plus text feedback and reduced-motion support. The privacy link announces a new tab. No sticky action obscures focused controls. Automated axe, keyboard and viewport verification results are recorded below and in the completion report; these do not establish full WCAG conformance.

## Backend dependencies and outstanding decisions

All contract proposals live in `docs/API-HANDOFF.md`. Tamimu must confirm payload/field identifiers, authoritative eligibility/availability, reference generation, idempotency behavior and TTL, changed-payload rules, error semantics, duplicate policy, secure receipt/status recovery, and optional notification status. The organization must approve the notice/version and declaration text, supply brand artwork, and approve recruitment copy. Frontend review readiness is separate from production launch readiness.

## Verification and previews

Start `npm run dev`, complete `/apply?role=finance-research` with synthetic information, then review `/apply/review`. Accepted development service responses navigate to `/application/success`. Neither route accepts query parameters carrying applicant data or invented receipt identifiers. See `REPORT.md` for actual test results, acceptance checklist and screenshot links.
