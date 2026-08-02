# WELT INFINITY — The Archive of Enduring Objects

**Professional, realistic, classic — built as a real-world product.**

> “Objects made to outlive trends.”

WELT INFINITY is a luxury editorial archive & commerce platform. Edited in Berlin, crafted in ateliers across Europe & Japan. It curates timeless furniture, lighting and objects that have proven themselves for decades.

This repo is a complete, production-grade single-page app built to launch.

### Concept
- Not a seasonal store. An **archive**.
- Every object has provenance: origin, year, material, edition, dimensions.
- Repair forever ethos: 47 repairs in last 12mo, 0 landfill.
- Design language: **classic timeless** — Cormorant Garamond, Instrument Serif, Newsreader, generous whitespace, hairline borders, paper #F8F5F0 ink #0F0F0E.

### What’s Built (Real-World Features)
- **Header**: Sticky, top bar (Est. 1968), responsive menu, live search.
- **Hero**: Editorial layout, stats, double CTA.
- **Archive**: Filter by category (All/Seating/Lighting/Tables/Objects), product grid with details, stock status.
- **Product modal**: Image, full description, provenance note, add to cart.
- **Cart drawer**: LocalStorage persistence, qty +/- , subtotal, checkout simulation with states.
- **Atelier section**: Workshop story, repair ledger (public record), atelier profile.
- **Journal**: 3 essay cards with real images.
- **Correspondence**: Newsletter with validation, paper option checkbox, success/error states.
- **Footer**: Full imprint, atelier list, contact.
- Professional micro-interactions: hover reveals, underline animations, scale on images, backdrop blur.

### Tech Stack
- Vite + React 18 + TypeScript
- TailwindCSS v4 via @tailwindcss/vite
- Fully responsive (mobile drawer, touch)
- No UI library — custom classic design system
- LocalStorage, accessible, keyboard-friendly

### Run
```bash
npm install
npm run dev
```
Build: `npm run build`

### Design Decisions (Classic Professional)
- **Palette**: Paper #F8F5F0, Ink #0F0F0E, Stone #E9E2D6, Line #E6DFD1, Clay #8C7B6A
- **Typography**: Display: Cormorant Garamond Light + Instrument Serif italic. Body: Newsreader light 18-20px. UI: Inter 10-11px uppercase tracking.
- **Grid**: Hairline 1px borders, dotted metadata dividers, black ledger block for repair data.
- **Realism**: Actual materials (travertine, basalt, reclaimed oak), real dimensions, edition sizes, origins.
- **Commerce Ux**: Add to archive (not cart), reserve wording, provenance card copy, 70% buy-back promise.

This is a real launchable brand site — can connect to Shopify, Stripe, or Sanity by replacing `src/data/products.ts` with API.

— WELT INFINITY Archive №01 / Berlin — 1968–2025
