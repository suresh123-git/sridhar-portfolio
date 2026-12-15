# Illa Bala Sridhar portfolio

React, TypeScript and Vite. The page is pre-rendered at build time.

```
npm install
npm run dev       # local development
npm run build     # type-check, build and pre-render into dist/
npm run preview   # serve dist/ locally
```

## Updating content

All copy lives in `src/content/`. The resume PDF in `public/` is the source of truth: do not add figures or claims it does not contain. To replace the resume, overwrite the PDF with the same filename.

## Publishing

`render.yaml` sets up hosting on Render. In Render, choose New > Blueprint and pick this repository. Every push to `main` then rebuilds the site.

For a custom domain, set `VITE_SITE_URL` in Render to the full address with a trailing slash, so link previews can find their image.

To host it elsewhere, set `VITE_SITE_URL` in `.env`, run `npm run build` and upload `dist/` to any static host.
