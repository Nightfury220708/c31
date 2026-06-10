# YORCH — Private Yacht Club

A luxury private yacht club marketing site, built to the exact specification provided.

## Tech stack

- React 19 + Vite 8 + TypeScript
- Tailwind CSS v4 (via `@import "tailwindcss"`) + `tw-animate-css`
- `motion/react` (Framer Motion v12) for all animation except the menu
- `gsap` for the staggered slide-in menu
- Google Font: Instrument Serif

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build
npm run lint     # eslint
npm run preview  # preview the production build
```

## Video assets

The nine background videos live in `public/videos/`. The committed files are
lightweight ocean-toned placeholders generated locally so the site renders out
of the box — replace them with the production footage using the same file names:

```
hero-bg.mp4  manifesto-bg.mp4  experiences-bg.mp4
fleet-ocean-eclipse.mp4  fleet-black-sovereign.mp4  fleet-azure-horizon.mp4
academy-bg.mp4  interior-tour.mp4  hull-cutting.mp4
```

## Structure

- `src/App.tsx` — composition root / overlay state
- `src/components/` — all UI components and page overlays
- `src/data/` — yacht and testimonial data
- `src/index.css` — design tokens, glass/card utilities, navbar & menu styles
