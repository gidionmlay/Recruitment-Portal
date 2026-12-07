# Phase 6 verification record

Run date: 7 December 2026. Test data uses synthetic names, `.test` email addresses and simulated receipts. Tests target the local Vite development or preview server; no real backend or applicant record is involved.

## Environment and commands

Node 24.13.1, npm 11.8.0, Playwright 1.65.2, bundled Chromium. `npm run check` passed: zero-warning ESLint, strict TypeScript, 40 Vitest unit/component tests in five files, and a Vite production build. `npm audit --json` returned zero known advisories. `npm run format:check` reported 106 existing files with formatting drift; the Phase 6 edits were formatted independently.

`npx playwright test tests/qa-audit.spec.ts --project=chromium --workers=2` passed 10/10. The mobile Chromium Phase 6 run passed 10/10. These cover direct routes and refresh, guarded review/confirmation, ten representative viewport widths, all five role journeys, invalid role preselection, axe scans of 12 public/guarded routes, representative captures and local navigation metrics. The screenshot capture waits for below-the-fold lazy images; 16 public/guarded screenshots were produced at desktop and mobile widths, with representative captures visually inspected.

`npm run test:production -- --workers=1` passed 6/6 across desktop and mobile Chromium. The production preview omits the development showcase and simulation controls, disables live submission and does not manufacture a receipt from a URL parameter.

Development `npm run test:e2e -- --workers=2` enumerated 96 tests after configuration correction. All 48 desktop Chromium cases emitted passing results before the runner was terminated during the mobile project; this command has no aggregate successful exit. The 48 mobile cases were then verified in bounded, clean runs: application/foundation/landing/opportunities **22/22**, role details **7/7**, review/confirmation **9/9**, and Phase 6 audit **10/10**. Two legacy mobile landing cases initially exceeded Playwright's 30-second default while two workers competed for resources; each passed alone in 5.2s and 3.0s. The project default is now 60 seconds, while the long audit matrix/scans have their own longer budgets. No assertion failure remained after rerun.

The first combined run was stopped after discovering that development `test:e2e` selected `production.spec.ts`. `playwright.config.ts` now excludes that file in development mode; explicit `test:production` retains it. A simultaneous development/production attempt shared Playwright's `test-results` directory and produced an artifact `ENOENT`; it was replaced by sequential runs. The later full run was externally terminated with signal 143 after its desktop portion. These interrupted commands are recorded as interrupted, not counted as completed suite passes.

## Scenario coverage

- Route rendering, exact role slugs, filters, query/history behavior, navigation, refresh and not-found handling.
- Application preselection, five steps, role switching, active role questions, conditional skills/tools, review edit/cancel, exit confirmation, declarations, validation and in-memory draft cleanup.
- Mock acceptance, rejected/validation/closed/uncertain outcomes, pending and duplicate submission protection, reference copy and guarded confirmation.
- Accessibility automation with axe, keyboard menu/dialog/focus checks, reduced motion and horizontal overflow at specified widths. Browser automation cannot establish complete WCAG 2.2 AA conformance.

## Environment limits

Chromium engine and viewport emulation were available. Firefox/WebKit engine binaries, actual Chrome/Safari/Edge, physical phones, virtual keyboard automation and a screen reader were unavailable. Lighthouse CLI and field INP data were unavailable. The local Performance API readings in `design/06-quality-assurance/metrics/` are single unthrottled laboratory observations, not field Core Web Vitals or a production performance guarantee.
