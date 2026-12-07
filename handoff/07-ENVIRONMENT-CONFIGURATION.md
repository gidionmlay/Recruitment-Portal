# Environment and deployment configuration

| Environment                        | Current implementation                                                                        | Submission behavior                                                                           |
| ---------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Local development (`npm run dev`)  | Vite, public routes plus `/design-system`; optional explicit mock scenario controls on review | Synthetic mock only after user opt-in; no network submission.                                 |
| Automated tests                    | Vitest + Playwright on local Vite server; synthetic fixtures and `.test` addresses            | Mock state/guard checks.                                                                      |
| Staging                            | No separate staging configuration or backend adapter exists                                   | Treat as production build: disabled until integration is explicitly implemented and verified. |
| Production build (`npm run build`) | Static `dist/`; showcase and mock submission chunks excluded                                  | Public submit disabled, no mock success or fabricated receipt.                                |

Install with Node 24.13.0–24.x and npm 11: `npm ci`. Start with `npm run dev`; verify with `npm run typecheck`, `npm run lint`, `npm run test`, `npm run test:e2e`, `npm run build`, `npm run test:production`. A full repository `npm run format:check` currently reports legacy formatting differences; see QA report. `npm run preview` serves built assets locally.

`.env.example` contains `VITE_API_BASE_URL` as a **proposal only**; `src/services/config.ts` does not connect an HTTP service. Vite `VITE_*` values are shipped to browsers: never put API keys, tokens or secrets in them. Confirm public base URL, CORS, TLS, allowed origins and observability before an adapter is created. Avoid sensitive payloads in logs, URLs, analytics, error tracking and browser storage.

Hosting must serve existing assets normally and rewrite unknown application route requests to `/index.html`, with HTTP 200 for valid deep links. Do not rewrite missing static assets into HTML. Set secure HTTPS, appropriate cache policies (hashed assets immutable; HTML refreshable) and operational headers in the deployment environment after review. No public deployment or live recruitment switch is authorized by this handoff.
