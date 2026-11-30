# stjepanerdeljac.com

My portfolio site: a single page in Vue 3, TypeScript and Sass, built with Vite.

- **Prerendered at build time.** `scripts/prerender.mjs` renders the app to HTML, so crawlers and link previews get the full page without running JavaScript. The browser then hydrates it.
- **Content in one place.** Projects and skills live in `src/lib/library.ts`.
- **Résumé from source.** `resume/resume.html` is the résumé; `npm run resume` prints it to PDF with headless Edge.

## Run it

```bash
npm install
npm run dev
```

`npm run build` type-checks, builds and prerenders into `dist/`.
