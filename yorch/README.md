# YORCH — Private Yacht Club

A luxury private yacht club marketing site built to the YORCH one-shot spec.

## Tech stack

- React 19 + Vite 8 + TypeScript
- Tailwind CSS v4 (via `@import "tailwindcss"` + `@tailwindcss/vite`)
- `tw-animate-css`
- `motion/react` (Framer Motion v12) for all animations except the menu
- `gsap` for the staggered slide-in menu
- Google Font: Instrument Serif

## Getting started

```bash
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # type-check + production build
npm run lint     # eslint
```

## Video assets

The site references 9 MP4 files in `public/videos/`:

```
hero-bg.mp4              manifesto-bg.mp4         experiences-bg.mp4
fleet-ocean-eclipse.mp4  fleet-black-sovereign.mp4 fleet-azure-horizon.mp4
academy-bg.mp4           interior-tour.mp4        hull-cutting.mp4
```

> The committed clips are lightweight navy-toned **placeholders** generated so
> the layout renders end-to-end. Replace them with the real footage using the
> same file names — no code changes required.

## Structure

```
src/
  App.tsx                 # render tree + overlay state
  index.css               # design tokens + global / glass / card / menu styles
  data/                   # yachts.ts, testimonials.ts
  components/             # Header, Hero, StaggeredMenu, FleetOverlay, sections,
                          # page overlays (Blog, Journeys, Membership, About), etc.
```
