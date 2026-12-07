# Frontend to backend handoff — proposal for Tamimu

**Status:** Frontend QA handoff, 7 December 2026. No API endpoint, status code, backend behavior or production deployment has been confirmed. Gidion owns frontend integration; Tamimu owns backend implementation and authoritative validation. The organization owns privacy and recruitment policy approval.

The public frontend presents five volunteer opportunities and a six-stage in-memory application. `/apply/review` validates and summarizes the active draft. `/application/success` requires a validated accepted receipt. Production submission is disabled; development simulation uses synthetic data and conspicuous demo receipts. No backend, persistence, email or authentication exists in this repository.

Start with [architecture](01-FRONTEND-ARCHITECTURE.md), [API requirements](02-API-REQUIREMENTS.md), [field dictionary](03-APPLICATION-DATA-DICTIONARY.md), [examples](04-REQUEST-RESPONSE-EXAMPLES.md), [validation](05-VALIDATION-RULES.md), [errors](06-ERROR-HANDLING.md), [environment guide](07-ENVIRONMENT-CONFIGURATION.md), [integration steps](08-INTEGRATION-GUIDE.md), [test report](09-TESTING-REPORT.md), [limitations](10-KNOWN-LIMITATIONS.md) and [readiness gate](11-PRODUCTION-READINESS.md).

Decisions needed before implementation: stable opportunity ID and question/version mapping; live availability response; exact request/response/error envelopes and status codes; notice/declaration version; idempotency lifetime and conflict rules; duplicate applications; uncertain result and receipt recovery; reference format; notification semantics; retention and access controls. Synthetic JSON examples are in `examples/`.
