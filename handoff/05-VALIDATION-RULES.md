# Current validation and proposed server checks

Frontend rules are implemented in `src/features/application/application.schemas.ts` and `submission/submission.service.ts`. They improve form usability, but are not a security boundary. The data dictionary lists individual types, enums and limits. The backend must independently validate every field, length, enum and relationship, and return stable field IDs for corrections.

1. Accept only an approved, currently available primary role. Alternative role is null or an approved, available, different role. Local preview `open`/`preview-only` flags are not authoritative.
2. Require one or more relevant skills; require tools unless `noToolsExperience` is true. Reject unexpected inactive-role suggested options. Normalize/dedupe selected and custom values; emit only the active role's response. Enforce array/string limits on server. Confirm how custom input and outdated suggestions should be treated when configurations change.
3. Require one role-specific answer and bind its ID to the selected primary role and an agreed question version. Do not trust client-sent prompt text.
4. Normalize phone to E.164 after accepting valid Tanzanian local or supported international input; validate again on server. Email syntax is not proof of mailbox ownership. An applicant choosing `hybridAvailability: 'no'` is not rejected by the frontend.
5. Portfolio is optional and http/https only, or null. The frontend displays it as text during review; backend must decide URL handling and abuse limits. No upload exists.
6. Require true voluntary, accuracy and privacy acknowledgements and a current approved notice version, then timestamp acknowledgement on the server. The current DEV-only version is not valid production consent.
7. Trim applicable strings, enforce field and request limits, and avoid applying new eligibility restrictions without organizational approval.
8. Validate idempotency and duplicate policy independently of client UX checks. A repeated key with the same canonical request should replay the same receipt; same key with changed content needs a specified conflict response.

Unit tests cover normalization, conditional answer exclusion, role separation, declarations, field mapping and duplicate-state behavior. See `09-TESTING-REPORT.md` for final verification. Tamimu should add server contract tests with the synthetic examples and adversarial inputs, then Gidion should add adapter and integrated browser tests before enabling live submission.
