# Known limitations

- No live backend, applicant storage, email, authentication, approved notice or actual submission. Current public form is a frontend preview and cannot receive applications.
- Role availability and editorial details are local preview configuration. Backend source, live cache policy and authoritative eligibility are undecided.
- Development mocks are synthetic. Mock acceptance is not a real receipt. The in-memory draft, attempt key and receipt disappear on refresh. Secure receipt/status recovery is absent; uncertainty intentionally blocks retry in the current tab.
- Official logo SVG and real approved photography are missing. Labeled/illustrative placeholders remain; content and role wording need organizational sign-off.
- Full WCAG 2.2 AA conformance and physical-device/screen-reader testing have not been established. Firefox/WebKit engines are not installed in the current Playwright cache.
- Lighthouse CLI and field INP data are unavailable. Local Chromium lab metrics are not production performance. No public hosting configuration has been verified.
- Repository-wide formatting verification reports historical style drift; targeted Phase 6 files are formatted, but bulk formatting was deferred to avoid unrelated changes. Git metadata is unavailable in this workspace.
- Dependency audit depends on npm registry access; record final status in `09-TESTING-REPORT.md`. Do not infer a clean audit if registry access fails.
