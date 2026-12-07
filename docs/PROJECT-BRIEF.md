# Steward Companion recruitment portal — project brief

## Approved project context

A frontend-only public recruitment experience for a Fintech Innovation and Learning Community, organized around Learn, Explore and Build. The initial volunteer program targets 3–5 students and recent graduates based in Arusha, Tanzania. Supplied program terms are a three-month, hybrid, flexible and mutually agreed, voluntary and unpaid commitment, with training, mentorship, networking and practical exposure. The described selection process is application, interview and practical assessment.

The five supplied volunteer roles are Marketing & Community Engagement Volunteer, Finance & Research Volunteer, Graphics Designer, Content Creator and Videographer. Software Development and UI/UX & Product Design are not recruitment openings.

## Original Phase 0 objective (historical)

Build the design foundation, shared components, route and service boundaries, development-only showcase, mock data and backend handoff. That was the original Phase 0 boundary. Phases 1–5 now implement the public pages and in-memory application flow. Live submission remains disabled.

## Brand and design

The approved light-only palette is recorded in `src/design/tokens.css`. Display: Clash Grotesk. UI: Inter. Editorial minimalism, readable type, spacious alignment, responsive 12/8/4-column layout, 4px base unit, visible keyboard focus and reduced-motion support. No official logo was present in the inspected project directory; the preview labels its mark `[Placeholder]`.

## Data and privacy boundary

This repository contains no backend, database, authentication, email service, administrative system or persistent applicant storage. The typed mock service uses a synthetic `.test` fixture. Application draft state lives in React memory and clears on refresh. Privacy and consent text is explicitly a draft for review, not legal text. Mock references are marked as demonstrations and never represent a received application.

## Implementation categories

- **Approved:** supplied brand colors, fonts and program facts above.
- **Implementation choices for review:** component arrangements, spacing/type scale, routing shells and sample conditional form schema.
- **[Placeholder]:** official mark, full role copy, legal/privacy text, and any unsupplied organizational detail.
- **Proposal for confirmation:** all API examples in `docs/API-HANDOFF.md`.
