# Component Guidelines

## 1. Buttons

- **Primary (on dark)**: Background `#B9F54B`, hover `#CCFA75`, text `#052017`, `rounded-xl`, `min-h-[44px]`, `font-semibold`, `whitespace-nowrap`.
- **Primary (on light)**: Background `#051F16`, hover `#0B3325`, text `#B9F54B`, `rounded-lg` or `rounded-xl`, `min-h-[44px]`, `font-semibold`.
- **Secondary (on dark)**: Background `white/6`, hover `white/11`, hairline border `white/15`, text `#FFFFFF`.
- **Quiet Text Link**: Underlined typography with `underline-offset-4` and hover transition to `#B9F54B` (dark) or `#153D2C` (light).

## 2. Top Navigation Bar

- Single row, three zones: **Brand lockup** (`TorkqMark` + `TorkqWordmark`), **primary single-line text links**, and **one primary action** (`Request a Demo`).
- Adapts automatically to scroll surface (`data-nav-surface="dark"` vs light surfaces) with frosted backdrop transition after 24px scroll.

## 3. Metadata & Filter Controls

- **Static metadata**: Render as quiet inline text separated by `·` (never rounded pill boxes or bordered capsules).
- **Interactive filters**: Segmented button bars (`role="tablist"`) with sliding lime (`#B9F54B`) active indicator and dark forest text (`#052017`).

## 4. Sections & Elevation

- Alternate full-bleed dark bands (`#051F16`) with crisp white/soft-tint bands (`#FFFFFF`, `#FAFDFB`, `#F7FAF8`) for clear visual pacing.
- Prefer hairline borders (`border-white/10` on dark, `border-slate-200/80` on light) and generous whitespace over nested bordered cards.
- Reserve dot-grid (`hero-grid-pattern hero-grid-fade`) and subtle lime/emerald radial ambient glows for dark hero, endpoint detection, 404, and footer surfaces.

## 5. Forms & Modals

- Single centered modal card (`max-w-md`), crisp white surface with hairline border, explicit field labels above inputs, inline validation errors (`role="alert"`), and clear confirmation state after submission.

## 6. Footer

- Full-bleed dark `#051F16` `HalftoneWordmarkFooter` featuring the interactive halftone `torkq` wordmark, three navigation columns (Platform, Use Cases, Enterprise), and verified social links:
  - LinkedIn: `https://www.linkedin.com/company/torkq`
  - Instagram: `https://www.instagram.com/torkq.ai`
  - Medium: `https://medium.com/@torkqtechnologies`
  - X: `https://x.com/torkqai`
