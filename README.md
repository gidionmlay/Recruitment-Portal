# Steward Companion Recruitment Portal

A frontend-only public recruitment portal for Steward Companion's Fintech Innovation and Learning Community in Arusha. Visitors can explore five volunteer roles and complete a six-stage application draft. **Live application submission is disabled** until the privacy notice and backend integration are approved. Development simulations use synthetic information and show demo receipts only.

The approved identity uses Clash Grotesk, Inter and the Steward Companion palette. The site is built with Vite, React, TypeScript, Tailwind CSS, React Router, React Hook Form, Zod, Motion and Lucide.

## Run locally

Node.js `>=24.13.0 <25`, npm 11 and the pinned `package-lock.json` are required.

```sh
npm ci
npm run dev
```

Open the printed Vite URL. Public routes are `/`, `/opportunities`, `/opportunities/:slug`, `/apply`, `/apply/review`, `/application/success` and `/privacy`. Unknown paths show a fallback. The development-only `/design-system` route and mock submission controls are hidden in production builds. The five approved slugs are `marketing-community-engagement`, `finance-research`, `graphics-designer`, `content-creator` and `videographer`.

Use invented `.test` applicant details for development. Drafts live in React memory; refresh clears them. Review requires a valid five-step draft. Confirmation requires an accepted in-memory receipt and falls back to a neutral status page after refresh or direct navigation. Demo acceptance does not submit an application to Steward Companion.

## Verify

```sh
npm run typecheck
npm run lint
npm run format:check
npm run test
npm run test:e2e
npm run build
npm run test:production
```

`npm run test:production` requires the built `dist/` and a local loopback preview port. The existing repository-wide formatting check has legacy differences; see [Phase 6 QA findings](design/06-quality-assurance/README.md). The Phase 6 handoff starts at [handoff summary](handoff/00-HANDOFF-SUMMARY.md); proposed API details are in [API handoff](docs/API-HANDOFF.md). No endpoint is confirmed.

## Deployment and privacy boundary

Serve `dist/` as a static SPA and rewrite unknown non-asset requests to `index.html` so nested routes survive direct navigation/refresh. Return actual assets normally. Configure HTTPS, cache headers and production monitoring in the deployment environment; do not place secrets in `VITE_*` variables. `VITE_API_BASE_URL` in `.env.example` is a proposed public URL only and does not enable submission. No applicant data is persisted in browser storage, sent to a backend, logged, or placed in a URL. The privacy notice and declarations still need organizational approval. Live recruitment requires Tamimu's backend and integrated validation, availability, idempotency and receipt recovery checks.
