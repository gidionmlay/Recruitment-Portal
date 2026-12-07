# Foundation preview

**Route:** `http://localhost:5173/design-system` while the Vite development server runs.

## Rationale

The page uses the supplied light palette and local Clash Grotesk/Inter assets to establish an editorial rhythm, spacious type and restrained color. Sections present palette, type, spacing, responsive grid, controls, fields, progress, alerts, role samples, navigation, motion and mock service states.

## Status

Phase 0 foundation, ready for visual review after verification. Color values, font families and light mode are approved. Layout and control compositions are proposals. The logo, detailed organization copy, role descriptions and legal/privacy content remain visibly `[Placeholder]`.

## Implementation

Tokens: `src/design/tokens.css`. Global responsive/accessibility styles: `src/design/global.css`. Showcase: `src/pages/DesignSystemPage.tsx`. TypeScript mock boundary: `src/services/mock-recruitment.ts`. Responses remain in memory only. Preview submission is synthetic, never makes a network request and cannot represent an actual application.

## Open decisions

See `docs/DESIGN-DECISIONS.md`. In particular, approve the visual foundation and confirm how the development showcase is gated before production routing is exposed.
