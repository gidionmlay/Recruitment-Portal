# Separate readiness gates

## Frontend review gate

Check direct public routes and five roles; form/preselection/conditional questions; edits and cancellation; validation; pending/error/uncertain/accepted states; mock isolation; confirmation guard; viewport and accessibility audits; type/lint/tests/build; complete handoff. The Phase 6 report records verified status and remaining P2/P3 issues. A frontend PASS does not authorize recruitment.

## Production recruitment gate — currently NOT READY

- [ ] Tamimu confirms exact contract, implements and verifies real submission, authoritative validation, live availability, persistence, reference generation, idempotency and duplicate policy.
- [ ] Safe uncertain-result/receipt recovery is agreed and tested where required.
- [ ] Organization approves privacy notice, retention, legal basis, declarations and recruitment copy.
- [ ] Gidion implements reviewed HTTP/configuration adapters, removes the production gate intentionally, and verifies staging integration with synthetic data.
- [ ] Production CORS/TLS/hosting/SPA fallback/monitoring and sensitive-data handling are verified.
- [ ] Integrated accessibility, cross-browser, performance and operational checks are complete.
- [ ] Explicit deployment/recruitment authorization is recorded.

Do not enable the public submit action, treat demo receipts as real, or claim readiness before these conditions are evidenced.
