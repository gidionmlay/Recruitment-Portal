# Phase 6 — Final frontend QA and backend handoff report

Date: 7 December 2026. Frontend scope only. See [initial audit](INITIAL-AUDIT.md) for the pre-remediation snapshot, [handoff index](../../handoff/00-HANDOFF-SUMMARY.md) for Tamimu, and [testing detail](../../handoff/09-TESTING-REPORT.md) for commands. All example applicants and receipts are synthetic.

## A. Executive summary

The public frontend is implemented through Phase 5 and has been audited for Phase 6. Current production builds keep the public submission gate closed. Phase 6 removed unused showcase context from public routes, excluded development showcase and submission mock chunks from the production bundle, corrected stale root documentation, and assembled a typed backend handoff. Frontend and production recruitment readiness are separate decisions below.

## B. Initial implementation inventory

Vite 8, React 19, TypeScript 6 strict mode, Tailwind 4, React Router, RHF/Zod, Motion and Lucide. Landing, opportunities, five details, application intro/five steps/review, guarded confirmation, privacy-status and fallback routes are implemented. Development-only `/design-system` exists in dev. Local role configuration, memory-only draft and a typed submission service boundary exist; no real HTTP adapter, backend, database, email or approved privacy notice exists. Phase 0–5 docs and tests were inspected rather than assumed current.

## C. Visual design audit

Desktop and mobile public pages plus Phase 5 review/confirmation captures were inspected. Existing editorial layouts, Clash Grotesk/Inter, semantic palette, hairline separators, restrained icons/motion and explicit illustrative photography labels remain coherent. No verified visual issue required a redesign. Brand logo art is still a labeled placeholder; role photography is illustrative. Significant Phase 6 visual modification: none. Route and screenshot evidence below.

## D. Responsive audit

Chromium checks passed at 320, 360, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px. The ten-width matrix checked home, opportunities and application intro at every width, and all public/guarded routes at 320 and 1440px. Existing Phase 1–5 suites cover long responses, short heights, sticky role sidebars and mobile application bars. No horizontal overflow or clipped main heading was found. Browser viewport emulation is not physical device testing. Virtual keyboard opening was not available in headless Playwright.

## E. Functional audit

Phase 6 direct entry passed for `/`, opportunities, five exact role slugs, application intro, guarded review/confirmation, privacy and fallback. All five detail slugs survived a browser refresh. Empty review redirected to a safe explanation; a forged confirmation URL displayed no receipt. Existing suites also check filtering/history, navigation, edits/cancel, exit confirmation and submission errors. The development showcase remains accessible only in development; the production build and browser tests exclude it.

## F. Application state and validation audit

Five RHF/Zod steps and a consolidated normalizer enforce required/optional fields, current preview role eligibility, distinct primary/alternative roles, active conditional question/skills/tools, Tanzanian/E.164 phone normalization, portfolio URL syntax and three declarations. Per-role draft memory is excluded from the normalized request; no applicant data is put in URL or browser storage. Review edits snapshot and restore answers; acceptance clears sensitive data. Synchronous submission lock and in-memory UUID guard duplicate activation; uncertain transport results remain locked. These are usability checks, not authoritative backend validation. No arbitrary applicant rejection rule was added.

## G. Accessibility findings

Phase 6 axe-core scans of the public/guarded routes reported zero automated violations in the focused Chromium run. Existing browser tests exercise keyboard FAQ, mobile menu and dialog behavior, focus restoration, reduced motion and form/review controls. Semantic landmarks/headings, native fieldsets/checkboxes, error association and text-plus-icon status were inspected. This is automated plus targeted keyboard verification, not a full WCAG 2.2 AA certification. No screen reader test was available.

## H. Performance baseline and final measurements

Baseline (local Vite server, Chromium desktop, unthrottled, Playwright Performance API): `/` DOMContentLoaded 1225ms, load 1414ms, observed LCP 1708ms, CLS 0.0007. Opportunity list: 733/739/1420ms, CLS 0.0005. Finance detail: 941/945/1396ms, CLS 0.0005. Application intro: 490/492/1164ms, CLS 0.0001. Raw readings are in [`metrics/baseline-chromium.json`](metrics/baseline-chromium.json). These single-run laboratory observations are not field Core Web Vitals. Lighthouse CLI is unavailable, so no Lighthouse score or INP is claimed. Proposed targets (LCP ≤2.5s, CLS ≤0.1, INP ≤200ms field, Lighthouse ≥90) remain targets, not guarantees.

Build baseline: initial JS asset 404,239 bytes raw, CSS 95,584 bytes raw, combined local font assets 1.9 MiB and seven responsive WebP photos 424 KiB. After isolation, initial JS asset 403,630 bytes raw and the DEV-only showcase (~24 KiB) and submission mock chunk are absent from `dist/assets`. Vite re-grouped shared dependencies, so individual lazy chunk sizes changed; no broad speed claim follows from the 609-byte initial asset difference. Hero uses responsive WebP/srcset, explicit dimensions and high fetch priority; below-the-fold images are lazy. Local fonts use `font-display: swap`. Further font conversion or major bundling changes were deferred without a measured user impact. The final isolated run measured `/` DOMContentLoaded 678ms, load 711ms, observed LCP 876ms, CLS 0.0007; opportunities 297/459/1004ms, CLS 0.0005; finance detail 376/379/836ms, CLS 0.0005; application intro 468/474/960ms, CLS 0.0001. See [`metrics/final-chromium.json`](metrics/final-chromium.json). The emulated mobile project's home observation was LCP 1860ms, CLS 0; see [`metrics/final-mobile-chromium.json`](metrics/final-mobile-chromium.json). Single observations vary with machine load and do not prove a speed improvement; all observed LCP/CLS values were within the proposed local targets.

## I. Frontend security and privacy findings

Source scan found no hardcoded credentials, applicant storage, sensitive console logs, `dangerouslySetInnerHTML`, analytics or live network request in the application flow. The only public environment key is a proposed base URL with no adapter; Vite variables must never contain secrets. Applicant fields do not request identity documents, bank details or personal finances. Review displays optional portfolio as text rather than fetching third-party URLs. DEV controls are explicitly gated; production build now excludes mock/showcase chunks and rejects real submission. Accepted demo receipts remain labeled. `npm audit` returned zero known advisories for the pinned dependency tree on 7 December 2026; this does not establish that the app is secure. Privacy notice, retention and legal basis remain organizational blockers.

## J. Dependency and code quality findings

Pinned lockfile, strict TypeScript, zero-warning ESLint and coherent typed service boundary were verified. `format:check` reported 106 historical files with style differences before Phase 6 changes; mass formatting was deferred to avoid unrelated churn. Phase 6 files were formatted. The older Phase 0 schema/mock/provider are development-showcase specimens, not the active application API; they now sit outside production routing. No speculative dependency upgrade was made. Git metadata is unavailable in this workspace, so a diff/commit cannot be reported.

## K. Issues identified by severity

| ID    | Severity | Description and reproduction                                           | Expected / actual before fix                                                                    | Status and verification                                                             |
| ----- | -------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| QA-01 | P2       | Open root README/design-system notes: stale Phase 0 claims.            | Docs should reflect public landing and current route guards; previously said root was showcase. | Resolved; source docs updated.                                                      |
| QA-02 | P2       | Inspect prior production assets: mock and DEV showcase chunks present. | DEV simulation should be absent; runtime was guarded but chunks shipped.                        | Resolved; current build excludes both.                                              |
| QA-03 | P2       | Look for an integration package: none.                                 | One coherent proposed contract and field dictionary needed.                                     | Resolved; `handoff/` created.                                                       |
| QA-04 | P3       | No final responsive/route QA record.                                   | Representative widths/routes should be checked.                                                 | Resolved; ten widths and guarded/direct routes passed in Chromium.                  |
| QA-05 | P3       | Prior contrast record did not cover current pairings.                  | Measure foreground/background tokens and inspect usage.                                         | Resolved; values below.                                                             |
| QA-06 | P3       | Run `npm run format:check` on checkout.                                | Repo-wide style check should pass; 106 legacy files differ.                                     | Open; no functional effect; owner can schedule isolated formatting change.          |
| QA-07 | P3       | Run `npm run test:e2e` with development server.                        | Production-only specs should run against preview mode; Playwright selected them in dev.         | Resolved; config excludes production spec in dev; explicit production suite passed. |
| QA-08 | P3       | Run legacy mobile landing checks with two workers.                     | Seven-width and navigation checks should complete; two hit the 30s runner limit.                | Resolved; 60s runner budget and both cases passed alone.                            |

No verified P0/P1 frontend defect was identified. Organizational/backend blockers are tracked separately.

## L. Issues resolved

QA-01–05 and QA-07–08 as above. No prior page was redesigned. Explicit production submission guard remains in place. Verification includes build artifact inspection and regression tests.

## M. Outstanding issues

QA-06 formatting drift; no Lighthouse, Firefox/WebKit, physical device or screen-reader run in this environment; backend and privacy decisions listed in T/V.

## N. Actual verification commands and results

`npm run check` (lint, strict typecheck, 40 Vitest tests and production build) passed. `npm audit --json` returned zero advisories. `npm run format:check` failed on 106 pre-existing style differences; Phase 6 files received targeted formatting. `npx playwright test tests/qa-audit.spec.ts --project=chromium --workers=2` passed 10/10; the mobile project passed 10/10 separately. `npm run test:production -- --workers=1` passed 6/6. The all-project `npm run test:e2e -- --workers=2` emitted 48/48 desktop passes before its runner exited with signal 143 during mobile; it has no successful aggregate exit. All 48 mobile tests were completed in clean bounded runs (22 core, 7 role details, 9 review, 10 Phase 6). Two mobile landing cases first hit the 30s runner limit and passed on isolated rerun; the runner default is now 60s. See [testing report](../../handoff/09-TESTING-REPORT.md) for exact commands and interruptions.

## O. Unit, component and end-to-end test results

40 unit/component tests passed in five Vitest files. The development Playwright suite enumerates 96 tests (48 per desktop/mobile Chromium project); all desktop cases emitted passes, and mobile cases passed in clean bounded runs. Six production preview tests passed. Critical scenarios include all five role-specific applications, preselection and closed/invalid roles, conditional answers, editing/cancel, declaration and schema errors, pending/duplicate/uncertain states, receipt guards and sensitive cleanup. All fixtures use synthetic names and `.test` addresses. The monolithic development runner did not return a successful summary because it was terminated after desktop completion; no case remained failing after bounded reruns.

## P. Production build results

Production build passed after isolation and emits `dist/` static assets. `DesignSystemPage` and `submission.mock` chunks are absent. Direct nested-route refresh requires a host SPA rewrite to `index.html` for document requests while assets retain normal 404 handling. No production deployment was performed.

## Q. Representative screenshots

- [Desktop home](desktop-home.png), [opportunities](desktop-opportunities.png), [role detail](desktop-role.png), [application intro](desktop-apply.png).
- [Mobile home](mobile-home.png), [opportunities](mobile-opportunities.png), [role detail](mobile-role.png), [application intro](mobile-apply.png).
- Guarded and support routes: [desktop review guard](desktop-review-guard.png), [confirmation guard](desktop-confirmation-guard.png), [privacy](desktop-privacy.png), [fallback](desktop-fallback.png); [mobile review guard](mobile-review-guard.png), [confirmation guard](mobile-confirmation-guard.png), [privacy](mobile-privacy.png), [fallback](mobile-fallback.png).
- Phase 5 captures: [desktop review](../05-review-confirmation/chromium-review.png), [mobile review](../05-review-confirmation/mobile-chromium-review.png), [desktop demo confirmation](../05-review-confirmation/chromium-confirmation.png), [mobile demo confirmation](../05-review-confirmation/mobile-chromium-confirmation.png).

Screenshots use illustrative site photography and synthetic application data.

## R. Backend integration architecture

Presentation consumes normalized draft and `SubmissionResult`, not HTTP envelopes. Tamimu's backend should own authoritative opportunity/availability, full validation, persistence, opaque reference, duplicate/idempotency semantics and safe status recovery. Gidion should implement one reviewed HTTP adapter behind `SubmissionService`, map stable field IDs to steps, parse/validate receipts and retain conservative uncertainty handling. Exact endpoints and status codes remain proposals. See handoff files 01–08.

## S. Handoff package contents

`handoff/00` summary, `01` architecture, `02` API requirements, `03` full application data dictionary, `04` synthetic request/response examples, `05` validation, `06` error mapping, `07` environments/SPA hosting, `08` integration steps, `09` test evidence, `10` limitations and `11` readiness gates; eight synthetic JSON examples under `handoff/examples/`. All contracts are proposed for Tamimu's confirmation.

## T. Outstanding organizational decisions

Approved applicant privacy notice/version, retention and legal basis; declaration wording; final role/eligibility/copy/photography; official logo artwork; support/contact and recruitment operations. Backend decisions include API envelopes/status codes, identifier/question versions, rate limits, availability freshness, idempotency TTL/conflicts, duplicate handling and secure receipt/status recovery.

## U. Frontend readiness decision

**PASS WITH CONDITIONS for frontend review and backend integration.** No verified P0/P1 frontend defect remains. The route, role journey, guard, production isolation, build, unit and segmented browser checks passed. Conditions: resolve QA-06 repository formatting drift in a separate scoped change, complete Firefox/WebKit and manual screen-reader/physical-device checks in a suitable environment, and keep real submission disabled until Tamimu's backend and the organization's privacy/consent gates are verified. This verdict does not enable public application submission.

## V. Production recruitment readiness decision

**NOT READY.** There is no approved privacy notice/declaration version, integrated backend, authoritative validation, persistence, live availability, reference issuance, server idempotency/duplicate policy or secure recovery verification. The public submit action remains disabled.

## W. Recommended actions for Gidion and Tamimu

Gidion: review QA evidence, keep production gate closed, agree the proposed contract with Tamimu, add HTTP/configuration adapters only after approval, run staging integration/accessibility/browser/performance checks, and address isolated formatting drift. Tamimu: confirm payload/field IDs and error semantics, implement authoritative validation/availability/persistence/reference/idempotency/recovery, and provide synthetic staging test responses. Organization: approve privacy/retention/declarations and final brand/content. Deploy or enable recruitment only after explicit approval.

## Measured contrast pairs

WCAG contrast ratios computed from the actual semantic token hex values using sRGB relative luminance; pair usage was inspected in CSS. Dark on Neutral **15.75:1**, muted on Neutral **7.78:1**, Secondary on white **4.84:1**, white on Secondary **4.84:1**, Dark on Lavender **10.82:1**, Dark on Mint **13.10:1**, Dark on Energy **11.96:1**, warning on pale alert **5.60:1**, destructive on white **6.54:1**, success on white **5.53:1**. Secondary on Lavender is **3.15:1**: suitable for non-text focus outlines, not normal text, and the Lavender hero eyebrow uses Dark. The pale border token on white is **1.27:1**; it is a decorative separator, not a sole state indicator. Required input/focus states use labels and a stronger focus outline. These token measurements do not replace checking every rendered state.
