# Design specification — Engineered Elegance

## Art direction
A contemporary editorial CV with architectural precision and cinematic pacing. The reference is a carefully typeset design studio site, not a SaaS landing page, dashboard or developer template. The feeling is calm, confident and technically literate. One light chapter amid dark chapters gives the page a deliberate visual climax. No generic stock photos, emoji, terminal simulations, particle fields, skill meters, glassmorphism, gratuitous gradients, oversized rounded cards or artificial award labels. No external inspirational assets required. Draw simple geometry with CSS/SVG and use the actual portrait. Every visual element should serve hierarchy, narrative or navigation.

## Arctic Intelligence color system

The palette lives in `src/styles/site.css`. Semantic aliases let the light chapter and its dark figure define local text, rule, focus and selection roles.

| Role | Token | Value |
| --- | --- | --- |
| Page canvas | `--canvas` | `#091219` |
| Elevated surface | `--surface` | `#142630` |
| Primary text | `--primary-text` | `#EDF8FA` |
| Secondary text | `--secondary-text` | `#91ABB8` |
| Primary accent | `--cyan` | `#42C6DA` |
| Secondary accent | `--ice` | `#A5E8FF` |
| Light chapter | `--light` | `#EDF6F8` |

Cyan carries primary actions, progress and diagram connections. Ice supports the hero statement, focus rings and selected interaction states. The hero and contact use low-opacity radial lighting. Dark structural rules use `#2B4551` and stronger edges use `#50717E`. A sticky navigation surface deepens from the canvas to `#0E1E27` while scrolled. Hover and pressed fills use `#1B323E` and `#77D7E5` in their respective contexts.

The light chapter uses canvas-colored headings, `#354F59` reading text, `#246A79` for small accents, links and focus, and subtle `#B6CDD3` separators. The matrix sits on the elevated dark surface with local light text and cyan connectors. This keeps contrast stable at the chapter boundary and inside the figure. On the flat palette colors, the light accent measures 5.61:1 against the chapter background and canvas-colored text measures 9.28:1 against the cyan button fill.

- Headings Manrope (variable 400–800; generally 550–650); body Inter (400–600); labels IBM Plex Mono (400–500). Self-host subset Latin WOFF2 under license; system fallback if obtaining fonts fails. Avoid 3 remote requests per visit. Letter spacing: headline -0.045em, body -0.01em, label +0.09em. Text rendering crisp, no all-uppercase paragraphs.
- H1 clamp(3rem, 7.4vw, 7.25rem), line-height .98–1.04. Chapter H2 clamp(2.4rem, 5vw, 5rem), line-height 1.04; H3 1.35–2.25rem; lead 1.15–1.5rem; body 1–1.0625rem at 1.65 line-height; metadata .75–.875rem, never unreadably faint. Max reading width 62–68ch. Use balanced wrapping selectively; allow long name to wrap at space only.
- 4/8px spacing rhythm: 8, 12, 16, 24, 32, 48, 64, 96, 128. Section padding desktop 112–144px, tablet 72–96px, mobile 64–80px. Keep content close enough for a CV, not one viewport of blank space per paragraph.
- Outer gutter clamp(20px, 5.5vw, 96px); max container 1320px; desktop 12-column grid gap 24–32px, tablet 8, mobile 4 gap 16px. Hero can be wider (1440px max). Borders 1px, square edges or 2–6px radius, no pill containers except where genuinely useful. Buttons: primary solid cyan with dark text, secondary text link with directional arrow and underline on hover; 44px minimum interactive area.

## Page frame / navigation
Desktop: sticky 72px header, monogram left, 5 anchor links right of center, Download CV at far right (quiet outlined). Use an opaque or near-opaque dark background; do not let light content reduce contrast. Hairline bottom border and thin 2px progress line across header. Active section uses visible underline plus aria-current=location; anchor scrolling offsets header via scroll-margin. No nav link for home except wordmark. Header should never obscure focused targets. Mobile: compact header with AH, Download CV and menu toggle; native accessible disclosure or button with aria-expanded, escape closes, selecting anchor closes; no modal if inline disclosure sufficient. Avoid scroll lock. At all widths visible skip link on focus. Footer repeats back-to-top link. No theme toggle, chatbot, analytics, share widget or search.

## Desktop composition, chapter by chapter
### Hero: the first impression
At 1440×900 aim for header + approximately 750–800px hero, with next chapter cue visible near bottom. Avoid hard 100vh causing overflow in short windows. Left 7 columns, right 5. Small role label with a fine horizontal rule, giant two-line name (Amirhossein / Hazrati if needed), position line in ice blue, supporting copy, two actions and compact stack metadata. No extra slogans. Right portrait in a clean rectangular 4:5-ish editorial frame (natural image is square; use object-fit: cover with head and arms intact, object-position center; choose 1:1 if cropping harms the image). Approximately 380–470px width on wide desktop; slightly offset down from top headline. Use grayscale or subtle cool desaturation only if visually beneficial; preserve natural face, black shirt and neutral background. Do not generate or replace face, use circles, heavy color overlays, or cutout processing. Add a thin offset outline or two small corner marks; no fake coordinates. A quiet figure caption with real role or name is acceptable but not mandatory. Add a subtle bottom scroll cue. Hero background can use a faint grid confined to portrait zone at very low contrast. Main first paint must be complete and legible, with portrait LCP eager loaded, dimensions reserved.

### Profile: editorial contrast within dark
Alternate dark canvas. 4-column chapter heading and 8-column content. Lead statement large and readable with restrained emphasis on 'systems problem'. Below, three numbered horizontal principle rows separated by rules, with title and explanation aligned on a grid. Not three generic cards. The page should feel like a cohesive argument, not stacked landing-page widgets. On mobile place headings and rows in reading order.

### Experience: a career narrative
Dark canvas, heading and short intro. Small career progression rail left, main current role right; vertical rule and three actual date nodes, current role emphasized. Main role date and company visible at top; four contribution rows under it with label on left and text on right, avoiding repetitive cards. On desktop keep rail sticky only within experience if natural and accessible; no additional pinning. On tablet and mobile use ordinary vertical chronology with current role detail immediately after the final marker. No invented roles between dates, no exaggerated trajectory graph.

### Engineering: the signature light chapter
Transition via a crisp full-bleed porcelain canvas, with ample top whitespace and a small dark chapter number. Heading and concise intro. Featured cost accounting work deserves more visual space than the other three items. Desktop: main narrative 5 columns, technical figure 7 columns. The figure uses an elevated petrol surface within the Arctic-white chapter. Use one visually compelling 4-row routing matrix (CSS grid or simple responsive SVG + actual HTML labels): left workload, horizontal connector, right selected mechanism. Include understated rule lines, small index labels, no icons that imply a real data pipeline, no invented benchmarks. Title figure 'Data access by workload'. A separate quiet note identifies the trade-off. Native details/summary reveals extra text, not a route or modal. Below it, three further projects as editorial rows, number / headline / description / focus; subtle background hover or arrow only for actual interactive items. Noninteractive rows have no arrow or pointer. If using desktop scroll pinning, pin only the figure alongside the featured narrative for a short distance (max ~300–400px additional scroll); do not pin the entire chapter or hide the three additional projects. Prefer a simple sticky figure if it reads better. Mobile: figure stacks after narrative, matrix wraps into four labeled rows, no horizontal overflow or pinning. The light chapter must look intentional in its own right; not merely inverted colors.

### Expertise: ordered matrix, not a skill cloud
Return to dark with a clean divider. Left 4 columns for header/intro; right 8 for six expertise rows, each label + compact comma/semicolon-separated skills with comfortable wrapping. Make backend and database prominent without arbitrary scoring. Use small category numbering and thin rules. Education follows in a distinct horizontal band: degree/institution on one side, business perspective and language details on the other. On mobile one column with labels above lists; no hidden skill content. Keep foundations explicitly marked. No school logo needed.

### Contact: calm, confident finish
Darkest canvas. Large heading across 8–10 columns, brief body, primary email link visually distinct, LinkedIn and Download CV secondary. Show actual email text and location. Use one restrained oversized AH outline motif only if it does not compete with heading or reduce contrast. Footer thin rule, copyright and back to top. Final section should not be an empty full-height CTA screen; comfortable 400–650px desktop depending on content.

## Arctic Flow motion system

Five scroll-linked sequences share GSAP and ScrollTrigger. The hero begins at its static composition. As the page moves, the copy, portrait frame and image travel at different rates. The profile title settles as its chapter arrives. The career rail fills through the actual milestone positions and follows reverse scroll on desktop and mobile. The light engineering boundary draws as its heading settles, and the decision matrix moves into place while its connectors illuminate in workload order. The browser handles scrolling and anchor links. Supporting chapters and reading copy stay still.

ScrollTrigger follows user input with a short scrub of 240 ms on desktop and 180 ms on mobile. Mobile uses shorter travel and a matrix scroll range sized to its stacked composition. The rail and connector paths retain their shapes throughout. Navigation and native disclosures use short CSS feedback. Reduced motion, print and JavaScript-disabled views keep reading content and navigation available in a static presentation.

## Responsive reference and review criteria
- 1440×900: polished hero, comfortable side gutters, portrait balanced with typography; no orphan headline words. Review all chapters at this size and 1280×720.
- 1024×768: reduce heading sizes and gaps; use 8-column grid; avoid sticky/pinned work if insufficient width/height.
- 768×1024: stacked hero if text and portrait compete; keep 2-column detail rows only if readable.
- 390×844 and 320×700: 20px minimum gutter; name wraps at whitespace; portrait below text/actions, sized to available width; links and menu fit; no clipped matrix or overflowing email. Use dynamic viewport units only when needed. Content should read naturally without gestures. Test landscape and 200% zoom.
- Use focus-visible outlines, semantic heading hierarchy, alt text and real labels. Aim WCAG 2.2 AA contrast; 44px hit areas when practical. Print: white background, black text, no sticky elements/motion, hide nav/controls, avoid clipping and unnecessary page breaks.

## Visual review questions
Does the hero look like a bespoke editorial composition? Does the portrait complement the name rather than dominate? Can a recruiter identify the role and download CV without scrolling? Is the cost-accounting decision intelligible without expanding details? Is every chapter recognizably different while sharing a grid and typography? Is the experience readable on a phone without excessive whitespace? Are all interactions useful? If not, revise. Do not confuse passing build with visual completion.
