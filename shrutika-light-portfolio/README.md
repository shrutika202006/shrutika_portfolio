# Shrutika Kakade portfolio

The existing portfolio content and layout are served by Vite. A small React layer in `src/ts/main.tsx` adds Motion for React animations without replacing the page's personal information or sections. `src/css/motion.css` contains the matching visual refinements. Lucide icons and Google Fonts load from their existing CDN links.

## Run locally

```sh
npm install
npm run dev
```

## Verify and build

```sh
npm run typecheck
npm run build
```

The production site is written to `dist/`. Motion effects respect `prefers-reduced-motion`.
