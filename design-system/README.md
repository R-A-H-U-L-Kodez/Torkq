# Torkq Design System

Visual foundations, tokens, typography rules, and component patterns for the Torkq web application.

## Brand Identity & Direction

Torkq pairs an authoritative deep forest-green canvas with a high-contrast luminous lime accent and crisp white editorial bands. Surfaces rely on clean hairline rules, balanced typography, and restrained single-level elevation rather than nested borders or decorative badge clutter.

- **Dark Surface Ratio**: Deep forest green (`#051F16`, `#062118`, `#041711`) for hero bands, endpoint detection views, FAQ, 404, and footer.
- **Light Surface Ratio**: Crisp white (`#FFFFFF`) and subtle cool-green tints (`#FAFDFB`, `#F7FAF8`, `#F5F8F6`) for structural platform and content sections.
- **Accent Budget**: Luminous lime (`#B9F54B` / hover `#CCFA75`) reserved strictly for primary actions, active segmented tabs, key serif emphasis, and brand marks on dark surfaces.

## Folder Structure

- `README.md` — Core principles, layout rhythm, and usage guidelines.
- `tokens.json` — Machine-readable color, typography, spacing, radius, and motion tokens.
- `tokens.css` — Drop-in CSS custom properties matching the live Tailwind v4 `@theme` configuration.
- `components.md` — Pattern specifications for buttons, navigation, cards, forms, interactive tabs, and data tables.

## Typography

| Role | Font Family | Usage |
| --- | --- | --- |
| Sans / Display & Body | `Plus Jakarta Sans` | Headings, navigation, buttons, body prose |
| Serif Accent | `Playfair Display` (italic, medium 500) | Single-phrase editorial emphasis inside display headlines |
| Monospace | `JetBrains Mono` (`tabular-nums`) | Process paths, provider/model identifiers, index numbers, metrics |

### Type Scale Guidelines

- Hero headline: `clamp(2.25rem, 4.4vw, 3.75rem)`, tracking `-0.03em`, line-height `1.06`, `text-wrap: balance`.
- Section headline: `clamp(1.85rem, 3.6vw, 3rem)`, tracking `-0.025em`, line-height `1.12`.
- Body prose: `15px–17px`, line-height `1.6–1.72`.
- Metadata & labels: `12px–13px`, unboxed text separated by `·` rather than pill capsules.

## Accessibility & Motion

- Target WCAG AA contrast (`>= 4.5:1` body text, `>= 3:1` large text).
- Never signal state by color alone; pair semantic colors with explicit text and icons.
- Minimum interactive touch targets: `40px` desktop, `44px` mobile.
- Respect `prefers-reduced-motion`; animate only `transform` and `opacity` using `[0.16, 1, 0.3, 1]` settling curves.
