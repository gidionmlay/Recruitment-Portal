# Design system

## Status

Current frontend design foundation, established in Phase 0. Brand colors and typography are approved by the project owner. Component composition, size scale, sample interactions and responsive patterns in the preview are implementation proposals. Light mode only.

## Tokens

Single source: `src/design/tokens.css`, Tailwind CSS 4 `@theme static`.

| Token                           | Value                             | Use                                       |
| ------------------------------- | --------------------------------- | ----------------------------------------- |
| primary / on-primary            | `#6666CC` / `#FFFFFF`             | Primary actions; 5.37:1 measured contrast |
| foreground                      | `#1A1A3E`                         | Main text                                 |
| background / surface            | `#F8F8FF` / `#FFFFFF`             | Page / controls                           |
| accent / accent-2               | `#CCCCFF` / `#B2F0E8`             | Selected / positive                       |
| highlight                       | `#FFD580`                         | Key action only                           |
| muted foreground / border       | `#4A4A7A` / `#E3E3F2`             | Supporting text / separation              |
| success / warning / destructive | `#1F7567` / `#8A5A00` / `#B3261E` | Each always paired with icon and text     |
| focus                           | `#6666CC`                         | 2px outline with 2px offset               |

Spacing is based on 4px (common rhythm multiples of 8px). Content max 1280px, application max 640px; desktop/tablet/mobile page padding 64/32/20px. Responsive grid target: 12/8/4 columns. Motion tokens: 100/150/250/350/500ms; reduced-motion preference is respected.

## Typography

Local Clash Grotesk variable WOFF2 for display and Inter regular/medium/semibold OTF for UI, with local license notices in `public/fonts/`. Fluid display, heading, section, title, body and caption tokens are in `src/design/tokens.css`. No remote font loading.

## Primitive inventory

`src/components/ui`: Button (primary, secondary, quiet, highlight, destructive, disabled, loading), Input, Textarea, Select, Choice, SelectionCard, Alert (info/success/warning/destructive with icon and copy), LoadingState, EmptyState, Progress, Accordion, Dialog. Shared pieces include SectionHeading and typed RoleListing. Native controls and dialog behavior retain keyboard interaction.

## Showcase

Use `npm run dev`, then open `/design-system` for the development-only showcase. `/` serves the public recruitment landing page. Production routing excludes the showcase.

## Accessibility evidence and limits

Semantic landmarks, skip link, visible focus, label/hint/error associations, native form controls, text-plus-icon status, dialog name/description and focus return, reduced-motion CSS and an adequate primary text contrast ratio are implemented. Run the automated axe checks and keyboard walkthrough before claiming accessibility conformance. The project does not claim full WCAG 2.2 AA compliance.
