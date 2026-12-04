# emilieefendy.com

My personal site. React + TypeScript, built with Vite, deployed to GitHub Pages.

This is the `minimal` branch: a quiet, typographic layout (a white sheet on dotted paper,
a mono nav, and serif text in black-ruled boxes). The pixel-art campus lives on `main`.

```sh
npm install
npm run dev      # localhost:5173
npm test
npm run lint     # eslint + prettier
npm run build    # → dist/
```

## Where things are

- `src/content/` – everything the site says, as typed data. Edit this, not the components.
  The home page's bio, highlights and nav are in `site.ts`; research and work positions in
  `positions.ts`; the rest of the CV in `cv.ts` and `education.ts`.
- `src/pages/` – `Home`, the three list pages (`Lists.tsx`: research, projects, cv) and
  the detail pages (`Details.tsx`: one per position, project and school).
- `src/components/` – the header (`Layout`), titled list boxes and research cards (`Box`, `Row`,
  `Entry`), the detail page frame (`Article`, `Pager`), slide strips and the slide viewer.
- `src/routes.ts` – which path shows which page (tested). `src/router.tsx` – links and history.
- `public/` – images, slide decks, `CNAME`.

Every page has a real URL (`/projects/alsf`). GitHub Pages has no rewrites, so the build
writes a copy of `index.html` at each page's path, plus a `404.html` (see `vite.config.ts`).
Build with `VITE_HASH_ROUTER=1` to get `#/projects/alsf` URLs instead, for a host that
serves a single file.

Pushing to `main` lints, tests, builds and deploys (`.github/workflows/deploy.yml`).
Pushing this branch doesn't deploy anything.

## Fonts

Azeret Mono and Libre Baskerville (both SIL OFL), from `@fontsource`.
