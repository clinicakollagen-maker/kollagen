# Project memory

## Product intent & audience

- Russian-language clinic website (`vite-react`). Primary UI strings in Russian: "Услуги и цены", "О клинике", "Контакты".
- Likely purpose: patient acquisition + appointment booking (a booking calendar is referenced).
- Desktop-pointer-first interaction (custom cursor only runs on fine pointers).

## Brand personality & voice

- Clinical, minimal, high-contrast. No decorative chrome around navigation.

## Visual design & UX direction

- Navbar: solid black surface; links sit directly on it (gray recessed pill removed). Link hover = soft gray fill only.
- Page sections alternate black (navbar) and white backgrounds; cursor must stay legible on both.
- Custom cursor: pure white circle `#FFFFFF` with `mix-blend-mode: difference` → reads white on dark, black on light. Instant position tracking (no lerp/trailing). Retains smooth size-morph into a "Нажать" pill on hoverable elements.
- Global `cursor: none` on `html`, `body`, buttons, links, inputs (and calendar). Touch devices + `prefers-reduced-motion` keep the native arrow as fallback.
- Prefer targeted edits to existing components over rebuilds.

## Decisions, constraints & rationale

- Do not recreate the cursor or navbar components — apply surgical style/behavior updates only.
- Trailing/lerp removed so click alignment is exact; morph animation kept because it conveys affordance without harming accuracy.
- `mix-blend-mode: difference` chosen so a single cursor style adapts across all section colors automatically.

## Open questions & assumptions

- Clinic name/brand not yet captured.
- Assumed reduced-motion users prefer the native arrow (custom cursor suppressed); not user-confirmed.
- Booking calendar specifics (library, styling) not yet inspected.