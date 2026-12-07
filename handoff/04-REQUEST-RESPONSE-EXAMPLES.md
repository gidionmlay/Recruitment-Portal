# Synthetic request and response examples

All files in [`examples/`](examples/) are proposed JSON shapes, not actual backend responses. They contain invented data only. No endpoint has been agreed; any illustrative path in older docs is nonbinding. The canonical frontend submission types live in `src/features/application/submission/submission.types.ts`.

- [`opportunity-list.json`](examples/opportunity-list.json): proposed list envelope with exact slugs and availability. It shows one synthetic role to keep the example short; production listing must cover the approved set.
- [`opportunity-details.json`](examples/opportunity-details.json): proposed detail envelope, editorial content ownership still undecided.
- [`recruitment-availability.json`](examples/recruitment-availability.json): global and per-role status proposal. `preview-only` must never be interpreted as live open.
- [`application-request.json`](examples/application-request.json): current normalized five-section frontend payload plus proposed declarations. Notice version is an illustrative approved-version marker, not an approved value.
- [`accepted.json`](examples/accepted.json): proposed production acceptance envelope with server-issued reference and timestamp. The sample reference is synthetic and cannot prove receipt.
- [`validation-error.json`](examples/validation-error.json): stable field identifiers and safe error codes.
- [`recruitment-closed.json`](examples/recruitment-closed.json): proposed closed state.
- [`uncertain.json`](examples/uncertain.json): **client-side interpretation** of an unknown transport result; it is not a response the backend necessarily sends.

The frontend currently consumes a `SubmissionResult` discriminated union. Tamimu and Gidion should agree transport envelopes and status codes, then implement a parsing adapter. The adapter must validate response shape, map only recognized field identifiers to safe copy and treat malformed acceptance as uncertain.
