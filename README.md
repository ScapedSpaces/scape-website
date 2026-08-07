# SCAPE — Marketing Website

Production React + Vite implementation of the SCAPE marketing site, built from the design system in `../.claude/skills/scape-design/` (also mirrored at `../project/`).

## Run

```
npm install
npm run dev
```

## Structure

- `src/styles/` — `global.css` (base reset + font application) importing the four SCAPE token files (`tokens/colors.css`, `typography.css`, `spacing.css`, `fonts.css`), copied verbatim from the design system.
- `src/assets/fonts/`, `src/assets/logos/` — Supera Gothic webfonts and logo lockups, copied from the design system.
- `src/components/ui/` — the 14 core primitives (Button, Input, Card, Dialog, etc.) ported from the design system's prototype JSX.
- `src/components/layout/` — `Header` and `Footer`, shared across all pages.
- `src/components/Icon.jsx` — maps the prototype's Lucide icon names to `lucide-react` components (the CDN + `data-lucide` attribute approach in the prototype doesn't apply to a real React build).
- `src/pages/` — `Homepage`, `Services`, `ProjectGallery`, `Quote` (2-step form with working local state), ported pixel-for-pixel from `ui_kits/website/index.html` in the design system.
- Routing is `react-router-dom` (`/`, `/services`, `/projects`, `/contact`) instead of the prototype's floating dev page-switcher, which was removed as non-production UI chrome.

## Known deviations from the prototype

- **About**: the nav includes an "About" link (present in the original design's header) but no About page was ever designed. `/about` renders a plain "coming soon" stub — kept only so the 5-item nav layout matches the source; replace with a real page once one is designed.
- **Photography**: real project photography is now wired in for Homepage (hero + recent work), Project Gallery (all 6 real projects), and Services (HardScape/AquaScape/LightScape), sourced from `~ Scape/Scaped Spaces/` and copied into `src/assets/projects/`. LandScape and FireScape still use the design system's tone-gradient placeholders — no real photos exist yet for those disciplines. The homepage testimonial quote still cites a fictional "Constantia residence" — needs a real client quote/attribution before shipping.
- **Icons**: Lucide, a flagged substitution for a real SCAPE icon system (see design system readme).
- The quote form has working local state (step transitions, controlled inputs, a submitted confirmation) but doesn't call a real backend — wire up an actual submission endpoint before shipping.
