# Implementation — fast, reliable delivery

## Scope and stack
Single English-language static page at `/`. Astro static output, TypeScript strict, custom CSS, GSAP + ScrollTrigger, optional Lucide icons only for a few functional controls (inline SVG is fine), locally hosted licensed fonts, Playwright for browser evidence. No React/Vue/Angular runtime, database, API, CMS, routing system, contact form, auth, analytics, blog or separate case studies. No paid resources. Use the existing package manager/lockfile when sensible; otherwise npm. Verify Node compatibility with chosen Astro version and install stable compatible packages rather than guessing latest version numbers. Prefer reusing a clean existing Astro setup if appropriate. Do not spend time on unnecessary abstraction.

## Suggested repository structure (adapt to actual repo)
```
AGENTS.md
specs/{CONTENT,DESIGN,IMPLEMENTATION}.md
assets/portrait.webp                  # source, outside public
assets/Amirhossein-Hazrati-CV.pdf      # sanitized source
src/pages/index.astro
src/layouts/BaseLayout.astro
src/components/{Header,Hero,Profile,Experience,Engineering,Expertise,Contact}.astro
src/data/cv.ts                       # single typed public content source
src/styles/{global,sections}.css
src/scripts/motion.ts
src/assets/portrait.webp             # copy or import original from assets
public/Amirhossein-Hazrati-CV.pdf      # copy sanitized source
public/fonts/                        # WOFF2 and license files
public/favicon.svg
public/og-image.png
public/robots.txt
public/sitemap.xml                   # or Astro sitemap generation, one canonical URL
tests/site.spec.ts                   # browser tests
artifacts/                           # screenshots/review evidence, ignored in public output
```
Use only structure needed, avoid duplicated content strings. Import portrait for optimization or serve source if already small; preserve proportions/dimensions. The supplied 800×800 WebP is already lightweight; do not upscale. Generate simple monogram favicon, local OG image from portrait and typeset name if feasible, fallback to portrait with truthful OG metadata. Ensure public assets exactly match links. No source specs or original private CV copied to dist. Keep `dist/` deployable; no secrets, localhost URLs, dependency caches or test files included. Use canonical site URL and relative same-site links as appropriate; no base-path assumptions beyond root deployment.

## Execution order (not a time budget)
1. Inspect repo and git status, read all specs and assets; establish package manager and tool availability. If old portfolio exists, replace its public surface with new page while preserving unrelated changes and history. Keep user-owned files safe. No long planning-only response.
2. Scaffold static layout/data/styles and actual content; copy sanitized PDF; build functional navigation, details and responsive hero early. Implement all sections before perfecting effects. Launch dev server and capture first desktop/mobile screenshots.
3. Refine editorial composition, typography, spacing, portrait and featured decision matrix. Compare screenshots to DESIGN.md, correct generic appearance, excessive whitespace, cramped text, bad alignment, weak contrast, repetitive cards. Add motion only after static composition works. Check all anchors with sticky header; mobile menu, keyboard and reduced motion.
4. Add SEO, local fonts/licenses, favicon, OG asset, print styles and production checks. Use semantic elements and `aria-current` only for actual current section. Avoid duplicated IDs. Use one H1, ordered headings, no invisible focusable controls.
5. Run checks and browser tests against production preview; visually inspect actual screenshots (not just capture). Iterate until satisfactory. If limited by environment, deliver best working implementation and disclose failed/unverified gates. No need to wait or pad work to one day.

## Testing contract
Arctic Flow regression coverage includes reversible career-rail and matrix progress and live changes to reduced motion. Keep prior-design frames under `artifacts/screenshots/baseline/`, updated screenshots under `artifacts/screenshots/`, and local recordings under `artifacts/`.

Add package scripts for dev, build, preview, check (Astro type check), test (Playwright or equivalent). Use `npm ci` on clean installs where lockfile exists. Run `npm run check`, `npm run build`, `npm run test` (or actual equivalents). Inspect `dist` and server preview. Test Chromium; Firefox/WebKit if installed without major overhead. Use a configured local webServer or launch preview on a known port. Avoid fragile animation-dependent timing; test visibility after settling, reduced-motion contexts and no-JS contexts. Check browser console/page errors and failed same-origin requests. No runtime external requests for fonts/assets/analytics. External LinkedIn link is user-initiated only; don't claim it was verified live if not tested.

Required checks:
- `/` HTTP success, exact title, one H1 with name, valid meta description/canonical, six chapters, all expected anchor targets unique. No lorem ipsum, generic template copy, stale Works/Thoughts routes or dangling links.
- Actual PDF link returns nonempty PDF with correct content type or valid PDF signature. Test download and ensure public PDF/source output contains no phone number; inspect annotation links and metadata too. Email and LinkedIn match CONTENT.md. No fake availability or unapproved data.
- At 1440×900, 1280×720, 768×1024, 390×844, 320×700, assert no horizontal overflow, clipped name, overlapping nav, unusable controls or offscreen focused elements. Check menu opens/closes, anchors move to target, back-to-top works, disclosure expands/collapses. Test keyboard tab, focus ring, Escape menu close. Test 200% zoom or equivalent narrow layout.
- Test scrolling through entire page at normal speed and fast jumps, resize while scrolled, return to top, load with deep-link hash, navigate back/forward. Ensure no permanent invisible content, pin spacing gaps, layout jump or scroll lock. Reduced motion disables pin/scrub. JS disabled still shows all core content, links and navigation (mobile nav fallback always visible or native details).
- Inspect visual screenshot evidence: desktop hero, full page static/settled, featured work at normal viewport, mobile hero/full page, mobile menu open, reduced-motion state. Save with descriptive names under `artifacts/screenshots/`. Use browser screenshot inspection capability if available. Full-page screenshot alone is insufficient to evaluate pinned/sticky states; capture viewport screenshots at scroll positions. Check portrait crop and text contrast visually.
- Accessibility: semantic landmarks, heading order, accessible names, contrast, keyboard access, alt text, native disclosure, no focus trap. Use axe or available audit if practical, fix serious/critical issues. Aim Lighthouse >=95 each for performance/accessibility/best practices/SEO on production where available; record actual measured scores with environment and do not invent. A score below target is a reason to investigate, not to sacrifice essential content or claim compliance. If audits unavailable, report it. Avoid adding large test dependencies to production runtime.
- Performance: eager LCP portrait, no oversized images, font-display swap, reserve intrinsic dimensions, minimal blocking JS, no unnecessary preload, compress assets. Target LCP <=2.5s, CLS <=0.1 and responsive interactions under reasonable test conditions; these are targets not measured field claims. Favor lighter implementations. Verify CSS/JS behavior without network after local site loads; all asset requests must be same-origin. No runtime internet dependency except visiting external links.

## Release and handoff
Static output `dist/` suitable for root of ordinary HTTPS web hosting. Include exact local start, check, build, preview and test commands in README. Provide short deployment notes: upload contents of dist to site document root, use HTTPS and correct MIME types, ensure canonical domain, cache hashed assets long-term and HTML modestly, avoid SPA fallback requirement. Do not actually deploy/push or change DNS without user permission. No assumptions about hosting provider. Check public filenames, link casing and no accidental private files. Report what changed, test results, visual evidence, any unverified issues, and exact preview/build commands. If new dependencies could not be installed, choose a minimal native fallback and explain. Completion means functioning website and inspected visual result; not just plans or code generation.
