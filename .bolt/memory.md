# Project memory

## Product intent & audience

- Multi-theme, editorial-style marketing/portfolio website (Vite + React + Tailwind), built as a production-quality showcase.
- Four distinct themed "worlds" selectable via a theme switcher: Maison Solène, Villa Terra, The Monolith, and a coastal theme.
- Page sections include hero, navbar, gallery (with lightbox), and a calculator/demo bar with a budget status pill.

## Brand personality & voice

- Editorial, warm, craft-led; anti-"cookie cutter" — distinctive per-theme character over generic template feel.
- Each theme has its own world/atmosphere: warm cream/sand interiors, marine/coastal, monolithic minimalism.

## Visual design & UX direction

- Typography: characterful body faces per theme (Jost for Maison Solène & Villa Terra, Space Grotesk for The Monolith, Manrope for coastal). Distinct display faces retained (Cormorant, Fraunces, Syne, DM Serif). Inter is avoided as a "generated/template" tell.
- Colour grading: theme ink/dark ramps are temperature-tinted to match their palette (bronze-black, marine navy, umber, clay-brown) so UI and photography sit under one light; warm cream/sand surfaces across themes. Avoid stock Tailwind accent colours (e.g. emerald/rose) on warm palettes — use theme accents instead.
- Animation principles: respect `prefers-reduced-motion` throughout; reveals ~0.7s with small (~20px) lift; hover zooms ~700ms; lightbox uses 250ms fade+scale entrance; primary buttons scale to 0.97 on `:active` (pressed state, not hover).
- Accessibility: visible accent-coloured focus ring site-wide; no nested interactive elements (fixed button-in-button in gallery); screen-reader-friendly markup.
- Icons come from lucide-react (e.g. logo); no extra UI/icon packages installed.

## Decisions, constraints & rationale

- Skills used as design playbooks: charles-unslop, charles-ux-animation, charles-color-analysis, charles-design-principles — audits are run against these.
- Theme configuration centralises per-theme fonts, colour ramps, and keyframes (lightbox entrance keyframes live in theme config).
- Build and type checks verified passing after changes; visual rendering not yet inspected in-environment.

## Open questions & assumptions

- Rendered result of all four themes not yet visually verified — needs preview review via the theme switcher.
- Whether the four themes represent separate client brands or demo variants is unconfirmed.