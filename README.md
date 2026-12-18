# August KC website

Marketing site for August KC: custom kitchens, countertops and closets in Toronto and the GTA.

Static [Astro](https://astro.build) build. No UI framework and no animation library: the page is HTML and CSS, plus one small script (about 4 KB gzipped) for the menu, the contact form and a fallback for the scroll transition.

## Commands

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm install`     | Install dependencies (Node 22.23.4 or newer)  |
| `npm run dev`     | Dev server at http://localhost:4390           |
| `npm run build`   | Production build into `dist/`                 |
| `npm run preview` | Serve the production build locally            |

## Structure

```text
src/
  pages/        index, privacy, terms
  layouts/      Base (head, meta, preloads) and Legal
  components/   Header, Hero, Jobs (Our work), Work (Our mission), Services, CtaBand, Contact, Footer
  data/site.js  Business details, services, nav: edit content here
  lib/          Hero and slab image markup
  scripts/      site.js, the only client script
  styles/       global.css: fonts, tokens, buttons, shared type
public/
  fonts/        Self-hosted WOFF2 (Instrument Serif, Manrope, Corinthia subset)
  img/          AVIF + WebP images
```

## How the hero works

The kitchen photo, the real `<h1>` and a cut-out of the island share one "stage" sized like `object-fit: cover`, using container query units. The island covers the lower part of "Kitchens" at every viewport size without JavaScript.

The countertop slab that rises over the hero on scroll is a CSS scroll-driven animation (`view-timeline`). It animates only `transform` and `opacity`. It is off when the visitor prefers reduced motion and on devices with 2 or fewer cores or 2 GB or less of memory. Browsers without scroll-driven animations get a small `requestAnimationFrame` fallback.

## Before going live

- [ ] Replace the placeholder phone, email and domain in `src/data/site.js` and `astro.config.mjs` (`site`).
- [ ] Add a Web3Forms access key as `PUBLIC_WEB3FORMS_KEY` (see `.env.example`). Without it the form says it is not connected.
- [ ] Replace the Job 1–3 placeholders (`src/components/Jobs.astro`) and the concept renderings (`WORK` in `src/data/site.js`) with real project photos.
- [ ] Update `public/sitemap.xml` and `public/robots.txt` with the real domain.

## Deploy

Vercel, static output. `vercel.json` sets long cache headers for fonts, images and hashed assets.
