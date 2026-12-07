# Frontend API handoff — proposed contract

**Status: Proposal for Tamimu and the project team to confirm.** No endpoint exists in this frontend and no backend integration has been completed. Examples use illustrative paths, field names, statuses and errors only.

## Integration boundary

For the current applicant flow, add an HTTP adapter behind `src/features/application/submission/submission.types.ts` only after Tamimu confirms transport, paths, authentication expectations (if any), limits, fields, availability and response semantics. `src/services/mock-recruitment.ts` is a legacy development-showcase fixture and is not the active application service. Keep requests out of UI components. `src/services/config.ts` reads an optional public base URL for handoff planning only; the frontend deliberately has no HTTP adapter. Never put secrets in `VITE_*` variables.

All mock operations are local and explicit. `DEMO-NOT-SUBMITTED` is not a valid recruitment reference. The preview never writes responses to `localStorage` or `sessionStorage`; draft state is in memory only. A production form requires an approved backend contract and reviewed privacy/consent wording.

## Proposed operations

Paths below are examples only, not claims about an existing service.

### List current opportunities

```http
GET /api/v1/opportunities
Accept: application/json
```

```json
{
  "data": [
    {
      "id": "marketing-community",
      "slug": "marketing-community-engagement",
      "displayOrder": 1,
      "title": "Marketing & Community Engagement Volunteer",
      "category": "marketing",
      "categoryLabel": "Marketing",
      "summary": "[Placeholder] Confirm concise editorial summary.",
      "contributionAreas": [
        "Outreach",
        "Marketing campaigns",
        "Community engagement",
        "Brand awareness"
      ],
      "relevantSkills": ["[Placeholder] Confirm relevant skills list."],
      "whatToExpect": "[Placeholder] Confirm brief role preview expectation note.",
      "location": "Arusha, Tanzania",
      "arrangement": "hybrid",
      "durationMonths": 3,
      "commitmentLabel": "Flexible and mutually agreed",
      "compensation": "voluntary-unpaid",
      "status": "open"
    }
  ]
}
```

Confirm with Tamimu:

- Which discovery/preview fields (`category`, `summary`, `contributionAreas`, `relevantSkills`, `whatToExpect`, `displayOrder`) will be returned by `GET /api/v1/opportunities` versus maintained in a frontend editorial mapping keyed by `id`/`slug`.
- Stable public slugs (`marketing-community-engagement`, `finance-research`, `graphics-designer`, `content-creator`, `videographer`) versus internal `opportunityId` values (`marketing-community`, etc.).
- Role status vocabulary (`open`, `closed`, `preview-only`), whether closed roles remain visible, localization, cache duration, and ordering guarantees (note: only 5 opportunities exist in the initial cohort, so server-side pagination and search endpoints are unnecessary).

### Get role details

```http
GET /api/v1/opportunities/{slug}
Accept: application/json
```

```json
{
  "data": {
    "id": "finance-research",
    "slug": "finance-research",
    "displayOrder": 2,
    "title": "Finance & Research Volunteer",
    "category": "finance-research",
    "categoryLabel": "Finance & Research",
    "tagline": "[Placeholder] Confirm concise editorial tagline.",
    "purpose": "[Placeholder] Confirm approved role purpose.",
    "overview": ["[Placeholder] Confirm editorial overview paragraphs."],
    "responsibilities": ["[Placeholder] Confirm 6 role responsibilities."],
    "relevantSkills": [
      "Research",
      "Analytical thinking",
      "Written communication",
      "Basic data analysis",
      "Attention to detail"
    ],
    "preferredBackgrounds": [
      "Finance",
      "Economics",
      "Accounting",
      "Banking",
      "Statistics",
      "Business"
    ],
    "mandatoryExpectations": [
      "[Placeholder] Confirm required participation expectations."
    ],
    "portfolioPreference": {
      "recommended": false,
      "note": "[Placeholder] Confirm optional work-sample guidance."
    },
    "expectedContributions": [
      "Research briefs",
      "Financial education resources",
      "Market insights",
      "Recommendations"
    ],
    "learningOutcomes": [
      "[Placeholder] Confirm role-specific learning outcomes."
    ],
    "location": "Arusha, Tanzania",
    "arrangement": "hybrid",
    "durationMonths": 3,
    "durationLabel": "Three months initially",
    "commitmentLabel": "Flexible and mutually agreed",
    "compensation": "voluntary-unpaid",
    "targetAudience": "Students and recent graduates",
    "status": "open"
  }
}
```

Proposed Phase 3 role-details & preselection contract items for Tamimu to confirm:

- **Approved public slugs vs internal IDs:** Public routes use exact slugs (`marketing-community-engagement`, `finance-research`, `graphics-designer`, `content-creator`, `videographer`), while `applicationSchema` currently uses `RoleId` (`marketing-community` for Marketing). Confirm whether the backend will standardize on one identifier or accept `slug` on `GET /opportunities/{slug}` and `id` on `POST /applications`.
- **Unknown, closed, and unavailable role semantics:**
  - Unknown slug: `404 Not Found` → frontend renders `OpportunityNotFound` (`not-found`) and never substitutes another role.
  - Closed role (`status: "closed"`): `200 OK` with `status: "closed"` → frontend displays role details transparently with an `Applications closed` badge and suppresses all `/apply?role={slug}` actions (server must also reject `POST /applications` targeting a closed primary or alternative role).
  - Unavailable / unpublished role (`status: "unavailable"` or `404`/`410`): confirm whether unavailable roles return `404` or `200` with `status: "unavailable"`; frontend handles both safely without exposing application CTAs.
- **Rich role content ownership:** Confirm which detail arrays (`overview`, `responsibilities`, `relevantSkills`, `preferredBackgrounds`, `mandatoryExpectations`, `portfolioPreference`, `expectedContributions`, `learningOutcomes`) will come from the API versus live in versioned frontend editorial data.
- **Application preselection (`/apply?role={slug}`):** Role-specific CTAs pass `?role={slug}` in the browser URL only. Confirm that preselection remains a client-side UX convenience (applicants remain free to change primary/alternative roles before submission) and that the submission payload sends the final chosen `opportunityId` and optional `alternativeOpportunityId`.

### Recruitment availability

Proposed endpoint: `GET /api/v1/recruitment/availability`. A proposed response could include `{ "status": "open", "closesAt": null }`. Confirm whether availability is global or per-role, its time-zone semantics, and expected cache duration. The current static preview status means nothing about real recruitment.

### Submit application

```http
POST /api/v1/applications
Content-Type: application/json
Accept: application/json
Idempotency-Key: <client-generated-request-token>
```

Proposed Phase 4 normalized payload shape (produced by `validateCompleteApplicationDraft` in `src/features/application/application.schemas.ts`, plus Phase 5 `consent` block):

```json
{
  "personal": {
    "fullName": "[Placeholder] Synthetic Applicant",
    "email": "applicant@example.test",
    "phone": "+255754123456",
    "location": "Njiro, Arusha"
  },
  "education": {
    "academicStatus": "currently-studying",
    "institution": "[Placeholder] University or college",
    "fieldOfStudy": "[Placeholder] Field of study",
    "educationLevel": "bachelors-degree"
  },
  "opportunity": {
    "primaryRoleSlug": "finance-research",
    "alternativeRoleSlug": "content-creator",
    "primaryRoleReason": "[Placeholder] Concise reason for primary choice"
  },
  "experience": {
    "skills": ["Financial literacy", "Research"],
    "experienceLevel": "learning-practicing",
    "tools": ["Microsoft Excel", "Google Sheets"],
    "noToolsExperience": false,
    "portfolioUrl": null,
    "roleQuestionId": "finance-research",
    "roleQuestionPrompt": "Which financial challenge affecting young people interests you, and why?",
    "roleQuestionAnswer": "[Placeholder] Role-specific response for active primaryRoleSlug only"
  },
  "motivation": {
    "whyJoin": "[Placeholder] Synthetic response",
    "learnDevelop": "[Placeholder] Synthetic response",
    "contribute": "[Placeholder] Synthetic response",
    "weeklyAvailability": "5-to-10-hours",
    "hybridAvailability": "yes",
    "referralSource": "university-college"
  },
  "consent": {
    "accepted": true,
    "noticeVersion": "[Placeholder: Phase 5 approved notice version]",
    "acceptedAt": "[Placeholder: ISO 8601 timestamp]"
  }
}
```

Proposed Phase 4 frontend field contracts and questions for Tamimu to confirm:

- **Stable field identifiers & enums:**
  - `opportunity.primaryRoleSlug` / `alternativeRoleSlug`: `'marketing-community-engagement' | 'finance-research' | 'graphics-designer' | 'content-creator' | 'videographer'` (`alternativeRoleSlug` is `null` when unselected and guaranteed `!== primaryRoleSlug`).
  - `education.academicStatus`: `'currently-studying' | 'recent-graduate'`.
  - `education.educationLevel`: `'certificate' | 'diploma' | 'bachelors-degree' | 'masters-degree' | 'other'`.
  - `experience.experienceLevel`: `'getting-started' | 'learning-practicing' | 'completed-projects' | 'practical-experience'`.
  - `motivation.weeklyAvailability`: `'under-5-hours' | '5-to-10-hours' | 'over-10-hours' | 'flexible-discuss'`.
  - `motivation.hybridAvailability`: `'yes' | 'discuss' | 'no'`.
  - `motivation.referralSource`: `'whatsapp' | 'instagram' | 'linkedin' | 'university-college' | 'friend-referral' | 'other' | null`.
- **Role-specific response isolation:** Even if an applicant switches primary roles while drafting in memory, the normalized payload strips inactive role answers and emits only `experience.roleQuestionId === opportunity.primaryRoleSlug`, `skills`, and `tools` for the final primary role. When `noToolsExperience` is `true`, `tools` is `[]`.
- **Telephone normalization:** Frontend normalizes Tanzanian local (`0[267]XXXXXXXX`, `255[267]XXXXXXXX`) and international inputs into E.164 (`+255XXXXXXXXX` or `+[country][digits]`) without carrier restriction; backend should perform authoritative E.164 validation.
- **Optional portfolio URL:** Validated client-side as `http://` or `https://` (`<= 500` chars) or `null` when blank. No file uploads are used in Phase 4.
- **Draft identifiers (optional future scope):** Current drafts are strictly in-tab React memory with zero server draft endpoints. Confirm whether Phase 5+ remains stateless single-POST submission or if server-issued draft tokens are ever desired.

Potential success shape, only after confirmation:

```json
{
  "data": {
    "reference": "[Placeholder: server-issued reference]",
    "receivedAt": "[Placeholder: ISO 8601 timestamp]"
  }
}
```

Do not treat a client-generated reference as proof of receipt. Confirm whether the service should issue an opaque reference, how it should be returned safely, retention/deletion responsibilities, duplicate-submission handling, size/rate limits, email verification needs, accessibility of server validation, optional portfolio link handling and consent version capture. Avoid returning applicant data beyond what the client needs.

### Validation errors

Illustrative 422 response:

```json
{
  "error": {
    "code": "VALIDATION_FAILED",
    "message": "[Placeholder] Review the highlighted fields.",
    "fieldErrors": {
      "applicant.email": ["[Placeholder] Enter a valid email address."]
    },
    "requestId": "[Placeholder]"
  }
}
```

Agree status codes and a stable field-error format. The client should associate errors with labels, announce the summary, and retain the draft in memory while applicants correct errors.

## Cross-cutting contract questions

- Confirm the API base URL, deployment environments, transport, CORS, TLS, rate limits and any anti-abuse mechanisms.
- Confirm whether anonymous submission is supported, any verification or eligibility rules, field limits and conditional questions.
- Confirm whether reference identifiers are safe to show and whether they can retrieve status.
- Confirm treatment of optional portfolio information and accepted schemes.
- Confirm privacy notice, data controller, purpose, lawful basis, retention, contact and consent wording with the responsible team; frontend copy is a review draft, not legal text.
- Confirm monitoring identifiers and error shape without exposing applicant data in logs.
- Confirm closed or withdrawn recruitment behavior and server-side availability checks at submission time.
- Confirm whether the voluntary, unpaid, hybrid and three-month program statements remain approved.

## Frontend contracts in this repository

`RecruitmentService` and the discriminated `SubmissionResult` live in `src/types/recruitment.ts`. `applicationSchema` in `src/schemas/application.ts` is a proposed frontend validation baseline, not the authoritative backend contract. Both must be reconciled with Tamimu's API before production use.

## Phase 5 proposed contract — subject to Tamimu's confirmation

This section supersedes earlier illustrative consent and success shapes for the implemented Phase 5 frontend. It does **not** confirm any endpoint, HTTP status semantics or transport. `submission.types.ts` is the canonical frontend proposal; the existing Phase 0 `RecruitmentService` remains a development-showcase contract, not the final submission adapter.

```ts
interface SubmissionRequest {
  application: NormalizedApplicationPayload; // all five validated sections, active role only
  declarations: {
    voluntary: true;
    accurate: true;
    privacy: true;
    noticeVersion: string; // organizationally approved immutable version required in production
  };
}
interface AcceptedReceipt {
  source: 'production' | 'mock'; // adapter provenance, never inferred from URL input
  reference: string; // nonempty, server-issued for production
  primaryRoleSlug: ApprovedOpportunitySlug;
  receivedAt: string; // ISO 8601 timestamp, issued by service
  status: 'received'; // receipt is not selection
}
interface ValidationIssue {
  field: string; // stable identifier from the list below
  code: string; // proposed safe allowlisted code, not a raw exception
}
type ProposedResponse =
  | { status: 'accepted'; receipt: AcceptedReceipt }
  | { status: 'validation-error'; issues: ValidationIssue[] }
  | { status: 'rejected'; code: 'DECLINED' | 'NOT_SENT' | 'UNAVAILABLE' }
  | { status: 'recruitment-closed' }
  | { status: 'uncertain' };
```

The current internal service maps errors into `{ field, message, step }`; approved error codes and transport response parsing still need an adapter. `mapServerFields` recognizes exact known fields, maps them to safe frontend copy, and never displays raw exception/message bodies. Future response parsing must preserve this boundary. A timeout, malformed acceptance response, missing reference or unexpected transport exception becomes **uncertain**, never automatically rejected or accepted. Do not classify a generic network failure as `NOT_SENT` unless transport guarantees it. The network-not-sent scenario is explicitly a mock guarantee.

### Request data and stable field identifiers

- `personal.fullName`, `personal.email`, `personal.phone`, `personal.location` → Step 01. Telephone normalized to E.164.
- `education.academicStatus`, `education.institution`, `education.fieldOfStudy`, `education.educationLevel` → Step 02.
- `opportunity.primaryRoleSlug`, `opportunity.alternativeRoleSlug`, `opportunity.primaryRoleReason` → Step 03. Alternative is `null` or a different approved, eligible role.
- `experience.skills`, `experience.experienceLevel`, `experience.tools`, `experience.noToolsExperience`, `experience.portfolioUrl`, `experience.roleQuestionId`, `experience.roleQuestionAnswer` → Step 04. The frontend also recognizes selected/custom skills/tools identifiers for its own draft errors. Only the final active role is emitted; `noToolsExperience` emits an empty tools array; optional portfolio is `null`. Prompt text is currently included for readable handoff but the backend must identify/version questions independently and must not trust a client prompt.
- `motivation.whyJoin`, `motivation.learnDevelop`, `motivation.contribute`, `motivation.weeklyAvailability`, `motivation.hybridAvailability`, `motivation.referralSource` → Step 05; empty referral becomes `null`.
- `declarations.voluntary`, `declarations.accurate`, `declarations.privacy`, `declarations.noticeVersion` → Step 06. No optional marketing permission is sent. The only current version is `DEMO-NOTICE-UNAPPROVED` in development; production has no valid notice version. Backend should timestamp acceptance authoritatively, validate the approved notice version and reject stale wording/version.

All five sections reuse the prior normalized payload interfaces. UI state, per-role history, edit snapshots, scenario controls and attempt fingerprints are excluded from request bodies. Backend must independently validate identifiers, strings/enums, limits, conditional questions, eligibility, consent/acknowledgements and current recruitment availability. Client validation provides UX only.

### Idempotency, duplicates and recovery

Proposed transport metadata: `Idempotency-Key` using `crypto.randomUUID()` per logical normalized request. Frontend keeps the key/request only in memory and reuses them for unchanged retries after confirmed failure. Changed normalized data creates a new key only when no pending/uncertain submission exists. Server must bind keys to canonical payloads, handle concurrency atomically, replay accepted results, reject same-key/different-body conflicts and agree a key lifetime. These guarantees are **not implemented by the frontend**.

A closed response blocks repeat submission until opportunity selection changes. A rejected response preserves the draft. Uncertainty freezes submission/editing and does not create a new key or send automatically. Status checking/safe retry controls are deliberately absent until Tamimu confirms an authenticated or suitably scoped status-recovery contract, its authorization and enumeration protections, and behavior after tab/receipt loss. No recovery URL or endpoint is invented. Do not tell an applicant a refreshed tab proves failure.

Confirm business duplicate-application handling separately from request idempotency: same applicant across roles, amendments, time windows, response semantics and whether an existing receipt can be returned without disclosing another applicant's information. Do not infer these policies in the client.

### Receipt, availability and notifications

Production acceptance must contain a valid opaque reference, accepted primary role and service date. Missing/malformed data is uncertain; the frontend never invents a production reference. Minimal receipt data is retained only for the current mounted application flow. Secure receipt recovery, any persistence policy and retention period need approval. No personal contact information appears on confirmation.

Recruitment checks currently use preview role configuration. Backend must revalidate both primary and alternative roles against live availability, with a documented closed/unavailable response and a way to refresh client configuration. An acceptance receipt does not mean the applicant is shortlisted or selected.

Optional email notification delivery is a separate proposed field, e.g. `notification?: { email: 'queued' | 'sent' | 'failed' | 'not-requested' }`. It is not implemented, shown, promised or used to decide application acceptance. Backend owns delivery and approved privacy handling. Confirm whether this field is needed at all.

### Remaining integration work

No live submission endpoint is connected. `productionSubmissionService` returns unavailable without a network call. The hook also refuses production adapters until an explicit integration implementation replaces the launch gate. Mock controls and simulated accepted responses are DEV-only; there is no fallback to simulation. Before launch: approve notice/declarations, replace static availability, confirm contracts above, implement/verify backend validation and idempotency, add the transport adapter and contract tests, agree secure receipt recovery, and perform production accessibility/privacy/security review. Existing response fixtures use synthetic data only.

## Phase 6 integration package

The consolidated, current handoff is in `handoff/00-HANDOFF-SUMMARY.md` through `handoff/11-PRODUCTION-READINESS.md`, with synthetic JSON examples in `handoff/examples/`. The Phase 5 proposal above remains subject to Tamimu's confirmation. Current production builds exclude development showcase and submission mock chunks; the public action remains disabled until an approved adapter, notice/version and integrated verification exist. No API endpoint is confirmed.
