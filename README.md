# Tavernfolk marketing website

React + Vite one-page site for Tavernfolk. 3D hero with three.js
(react-three-fiber), scroll animations with framer-motion, smooth scrolling with Lenis.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/, can be hosted anywhere
```

## Private preview online (Cloudflare)
From the founder's PC (already logged in to Cloudflare with `wrangler`):

```bash
cd website
npm install
npm run build
npx --yes wrangler@4 deploy
```

The first deploy prints the link (`https://taj-site-....workers.dev`). Run the same steps
after every change. Settings are in `wrangler.jsonc`. The random name, `public/robots.txt`
and the `noindex` tag keep it out of search, but anyone with the link can open it, so share
it only with people you trust.

## Before going public
- `src/config.js` → `SHOW_SECRET_FEATURES`: shows the book-to-skill system, title
  strengths/evolution, menu-item effects, counter confirmation and the Grimoirists
  section, which are still confidential
  (`docs/public-description.md`). It is `false` now. Keep secret items in
  `SHOW_SECRET_FEATURES ? [...] : []` (not `.filter`) so the build leaves their text out.
- `src/config.js` → `SHOW_GRIMOIRISTS`: the "Become a Grimoirist" section for authors
  (on now). It never mentions spells unless `SHOW_SECRET_FEATURES` is on too.
- Remove `public/robots.txt` and the `noindex` tag in `index.html` so search engines can find it.
- `SIGNUP_ENDPOINT` in the same file: the join form does not send anything until this is set.

## Art
`public/art/` is exported from the app's own drawings (`app/lib/art/`).
- Characters (`hero-*.webp`, `portrait-*.webp`) are the "Patch Heroes" embroidered patches
  (D33). They are painted in code, so they are exported as transparent pictures: a small
  temporary Flutter test paints `figureScene` / `portraitScene` (from
  `lib/art/patch/patch_figure.dart`) at 2.5x to PNG, with a real serif font loaded so the
  banners show, and the PNGs are converted to WebP. Use them with `hero('name')` from
  `src/components/ui.jsx`. There are eight races (no Orc).
- Icons (`icon-*.svg`) and map markers (`venue-*.svg`) are still SVG, written from
  `iconSvg` / `venueSvg`. Use them with `art('name')`.
