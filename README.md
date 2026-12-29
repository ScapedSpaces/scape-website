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

## Decking, pergolas, lighting and the Eva-Last range

- Pages: `/decking`, `/pergolas`, `/lighting`, `/products`. The old `/services/composite-decking`, `/services/pergolas` and `/services/garden-lighting` URLs redirect to them (see `src/App.jsx`).
- **All prices, specs, colours, warranties and FAQs live in `src/data/evalast.js`.** To change a decking rate, edit `rate` on the option there; the price strip, comparison table, estimator and the home page all read from it. Lighting prices are in `lightingPrices` in the same file.
- Photos for these pages are in `src/assets/eva-last/`. Supplier photos are credited "Photo: Eva-Last" on the page.
- The decking estimator and the "Quote me…" buttons link to `/contact?service=…&details=…`, which pre-fills the quote form.

## Layout system

Sections run edge to edge; only the content is capped. `src/styles/site.css` defines `--edge`, a side gutter that stays at the page margin on normal screens and grows on very wide ones, so photography bleeds to the screen edges while text and grids stay readable. Use `padding: … var(--edge)` on a full-width section (or the `.sx-sec` class) rather than a fixed pixel gutter, and never wrap the whole page in a `max-width` box.

## Known deviations from the prototype

- **About**: the nav includes an "About" link (present in the original design's header) but no About page was ever designed. `/about` renders a plain "coming soon" stub — kept only so the 5-item nav layout matches the source; replace with a real page once one is designed.
- **Photography**: real project photography is now wired in for Homepage (hero + recent work), Project Gallery (all 6 real projects), and Services (HardScape/AquaScape/LightScape), sourced from `~ Scape/Scaped Spaces/` and copied into `src/assets/projects/`. LandScape and FireScape still use the design system's tone-gradient placeholders — no real photos exist yet for those disciplines. The homepage testimonial quote still cites a fictional "Constantia residence" — needs a real client quote/attribution before shipping.
- **Icons**: Lucide, a flagged substitution for a real SCAPE icon system (see design system readme).
- The quote form has working local state (step transitions, controlled inputs, a submitted confirmation) but doesn't call a real backend — wire up an actual submission endpoint before shipping.
