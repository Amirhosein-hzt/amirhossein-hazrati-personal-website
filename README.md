# Amirhossein Hazrati — professional CV

A single English-language CV with an enterprise engineering case study, public résumé download and contact links. Astro produces the static site. GSAP and ScrollTrigger enhance motion in browsers that allow it.

## Local development

Use Node.js 22.23.4+ on the Node 22 line, or Node.js 24+, with npm.

```sh
npm ci
npm run dev
```

Open [the dev site](http://127.0.0.1:4321/).

## Production validation

```sh
npm run check
npm run check:pdf
npm run build
npm run check:pdf -- dist/Amirhossein-Hazrati-CV.pdf
npm run test
npm run audit
```

Playwright runs the built site in installed Chrome and saves screenshots to `artifacts/screenshots/`. Set `PLAYWRIGHT_CHROMIUM_CHANNEL=chromium` to use Playwright Chromium after running `npx playwright install chromium`. The Lighthouse command uses local Chrome and saves its mobile and desktop JSON reports in `artifacts/lighthouse/`.

To manually review the exact static build, run `npm run preview` and open [the production preview](http://127.0.0.1:4321/). Stop the development server before starting preview on the same port.

## Deployment

Upload the contents of `dist/` to the document root of `amirhoseinhazrati.ir` when authorized. Serve the root over HTTPS and redirect alternate hosts to the canonical hostname. Configure the host to send `application/pdf` for the CV, `font/woff2` for fonts, and the correct MIME types for CSS, JavaScript and images. Long-lived immutable caching suits hashed files under `_astro/`. Use short-lived or revalidated caching for HTML and unversioned assets. A regular static-file host with `index.html` at the root is sufficient.

The public CV is copied from the supplied phone-redacted PDF. The portrait is bundled from `assets/portrait.webp`. Font license notices ship under `font-licenses/`.
