# Wesmarc site (Next.js)

The production build of the redesign, ported from `design/mockups/`. Next.js 16 App Router; plain CSS, no UI framework.

```bash
npm install
npm run dev               # http://localhost:3000
npm run build && npm start
npm run check:redirects   # self-check of the old-site redirects
npm run lint
```

## How it is put together
- `src/app/globals.css`: design tokens (colours, the five-step type scale, spacing) and base styles.
- `src/app/home.css`, `src/app/entrance.css`: each page's styles, scoped under `.p-home` / `.p-entrance` so pages never clash. They were generated from the mockups; edit them directly from now on.
- `src/components/`: only the parts that move or respond are client components: `DoorTabs`, `WallSlider`, `RebateScene` (scroll-scrubbed Blender frames), `FinishPicker` and `Motion` (reveal on scroll). Everything else renders on the server.
- Fonts: Bodoni Moda + Jost through `next/font`, self-hosted at build time.
- Redirects: `next.config.ts` reads `../docs/redirect-map.csv` and turns every `301` row into a permanent redirect. `trailingSlash: true` keeps WordPress's URLs, so the 231 `/blogs/<slug>/` posts keep their exact URLs.
- `robots: noindex` in `src/app/layout.tsx` is deliberate until launch on wesmarcdoors.com.

## Pages so far
`/` and `/doors/entrance/`. Most redirect destinations (`/doors/`, `/engineering/`, `/frame/`, `/finishes/`, `/partners/`, `/blogs/…`) are not built yet and return 404 until they are.
