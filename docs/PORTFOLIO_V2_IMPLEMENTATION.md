# Portfolio V2 Implementation Record

## Phase 0 — Repository inspection and baseline

- **Date:** 2026-12-12 (Asia/Karachi)
- **Branch:** `feat/portfolio-v2`, created from clean `main` at `a18fbed`.
- **Working tree before implementation:** clean; no user changes to preserve.
- **Stack:** React 19, Vite 8, React Router 7, Tailwind CSS v4, GSAP/ScrollTrigger, Motion for React, Locomotive Scroll 5; JavaScript/JSX; npm lockfile and installed dependencies.
- **Routes:** `/` homepage and wildcard custom 404. Vercel rewrites all requests to `index.html`.
- **Architecture:** Profile/expertise in `src/data/profile.js`; three projects in `src/data/projects.js`; homepage sections are separate components. Existing project renderer supports responsive WebP screenshots and interaction-loaded MP4 previews.
- **Motion/scroll:** `useScroll` owns anchor scrolling and optional Locomotive Scroll for desktop. `usePageMotion` handles GSAP reveals. Router is currently only used for wildcard 404; there are no project case-study routes.
- **SEO:** `index.html` has static homepage metadata. `vite.config.js` injects semantic homepage fallback HTML and JSON-LD. `public/sitemap.xml` is currently single-page. `vercel.json` provides SPA fallback.
- **Assets:** Existing project screenshots/videos only cover High Grade Inspection, GitScout, and Rick Owens. No ZIBBO, Raindance, résumé, or current preview image asset exists. Existing `public/share.png` is present but needs replacement review.
- **Accessibility/responsiveness:** skip link, descriptive project image alternatives, focus styles, native modal mobile navigation with focus containment, reduced-motion/resource-aware animation behavior, responsive breakpoints at 1024/768px.
- **Testing:** baseline package scripts provided `npm run lint` and `npm run build`; there was no browser or unit test framework. Playwright and browser coverage were added during implementation.
- **Potential risks:** Adding routed case studies must coexist with the homepage's persistent smooth-scroll hook and GSAP cleanup. Static HTML fallback is currently homepage-specific; social crawler metadata for nested routes needs build-time route output. Existing site canonical URLs use a different Vercel project URL than the portfolio link in the README.

### Baseline verification

- `npm run lint`: passed.
- `npm run build`: passed with the pre-existing Vite warning for a JavaScript chunk above 500 kB.
- Baseline screenshot and runtime performance measurements were unavailable; no scores are claimed.

Phase 0 is complete. Phase-by-phase implementation status and final checks are recorded below.

## Decisions and limitations

- Keep JavaScript and existing dependency stack.
- Do not access unrelated private repositories or invent screenshots, video demos, résumé, benchmarks, production status, or unverifiable project outcomes.
- The project brief's supplied ZIBBO and Raindance context is available as owner-provided project information; implementation specifics not verifiable in this repository will be phrased conservatively.

### Baseline results

- `npm run lint`: passed.
- `npm run build`: passed. Vite 8.3.1 emitted a 586.72 kB JavaScript chunk (194.00 kB gzip) and warned that the minified chunk exceeded 500 kB.
- Baseline screenshot/performance tooling: no browser automation package or local Chromium, Chrome, or Firefox executable was available. No baseline screenshot or Core Web Vitals score is claimed.

## Phase progress and implementation record

### Phase 1 — Positioning and content: completed

Updated the public role, hero headline, supporting copy, remote/freelance availability, about content, education and shared structured data. The profile now describes Intermediate Computer Science (HSC) as in progress.

### Phase 2 — Project data and selected work: completed

Expanded project data to five projects in the requested order. ZIBBO and Raindance are featured with shared case-study content. Existing image/video behavior and links remain data-driven; projects without verified media do not render fabricated screenshots or empty links. Project spacing was tightened, and the selected-work subtitle now matches the approved copy.

### Phase 3 — Case-study architecture: completed

Added reusable `/projects/:slug` rendering, data-backed sections, native React Router navigation, focus and scroll initialization, lightweight accessible SVG architecture diagrams, and the existing 404 experience for unknown slugs. Build output includes route-specific HTML and metadata; Vercel rewrites are defined. Playwright verified direct route loads, refresh, in-app navigation, and back/forward behavior in Chromium against the local preview server; route-specific static output and Vercel rewrites were also checked.

### Phase 4 — Zibbo case study: completed with supplied captures

Added the project overview, role/status, owner-provided stack and engineering context, high-level system diagram, privacy/security summary, current limitations and roadmap. Numerical interaction performance claims were omitted because benchmark evidence was not provided. The supplied walkthrough, dark-mode capture and light-mode capture are now in the shared gallery. No public demo or source link is presented.

### Phase 5 — Project Raindance case study: completed with supplied captures

Added the original gift context, separate editor/recipient experiences, high-level architecture, media/publishing/security summary and privacy notes. A status request to the supplied deployment URL returned HTTP 200. Based on the supplied screen, the current entry point is a passcode-gated recipient flow; it is not exposed as a portfolio demo. The supplied recipient sign-in capture, extracted review frames and two supplied recordings are now in one gallery. No credentials or private URLs are included.

### Phase 6 — Expertise and services: completed

Updated the five numbered expertise rows and added the requested three service descriptions. The existing philosophy section and editorial visual system remain.

### Phase 7 — Résumé and contact: partial

Added an accessible copy-email interaction with success/failure feedback. Existing email, GitHub and LinkedIn links remain. Resume integration is conditional on `profile.resume`; no link is shown because no approved PDF exists.

### Phase 8 — Media: completed for supplied captures

Added `docs/MEDIA_ASSET_MANIFEST.md` with required captures, formats, dimensions, size targets and privacy requirements. Existing media remains responsive and interaction-loaded; supplied Zibbo and Raindance captures are integrated. The refreshed Open Graph art and résumé PDF remain missing.

### Phase 9 — Performance, accessibility and interaction: partial

Added session-based intro suppression with storage-failure handling, retained reduced-motion/resource checks, increased sticky-header opacity, added route focus management, skip link and email live feedback, and deferred case-study JavaScript into a route chunk. The homepage JavaScript went from 586.72 kB / 194.00 kB gzip at baseline to 596.36 kB / 197.35 kB gzip; the case-study route chunk is separately loaded at 6.47 kB / 2.13 kB gzip. This is a bundle-size comparison only, not a runtime performance benchmark. The >500 kB warning remains.

### Phase 10 — SEO and discovery: implemented; hosting behavior unverified

Updated homepage canonical and social metadata, person/website/project JSON-LD, sitemap and robots file. The build emits distinct route HTML with title, description, canonical, Open Graph/Twitter metadata, structured data and semantic case-study fallback content. Local output and rewrite configuration were checked; no preview deployment was created.

### Phase 11 — Regression verification: completed locally; production hosting remains unverified

- `npm run lint`: passed.
- `npm run build`: passed; Vite retained the pre-existing >500 kB chunk warning.
- `git diff --check`: passed.
- Local preview HTTP checks: homepage, both generated case-study HTML files, sitemap and robots returned HTTP 200 and contained expected content.
- Vercel rewrites were inspected and confirmed to place exact case-study routes before the SPA fallback.
- Playwright 1.56.1 with Chromium 141 ran 10 focused checks: project order, direct case-study route loads and refresh, in-app history, unknown-slug 404, uncaught browser/first-party request errors, mobile Escape and focus loop, reduced motion, clipboard feedback, intro session behavior, and horizontal overflow at 1920×1080, 1440×900, 1024×768, 768×1024, 390×844, and 360×800. All passed.
- Captured local review images under `docs/screenshots/`. Browser checks ran on Chromium only; no Safari-specific run or real Vercel rewrite request was made because deployment is out of scope.

### Phase 12 — Review and deployment preparation: partial

Updated README, implementation record and media manifest, added the Playwright setup and captured desktop/mobile/case-study screenshots. Work remains uncommitted on `feat/portfolio-v2`; nothing was pushed or deployed. Human review should focus on the missing sanitized project assets and current real-hosting routes.

## Final status

- **Branch:** `feat/portfolio-v2`, based on `main` at `a18fbed`.
- **Current working tree:** implementation changes are uncommitted; no unrelated changes were present at start.
- **Known limitations:** missing refreshed share image and résumé; Raindance hosted entry point is passcode-gated; private project implementation details were not independently inspected; real-user performance and actual Vercel route behavior remain unmeasured.
- **Privacy review:** no credentials, passcodes, recipient names/messages/media, private trading history or proprietary indicator logic were added. The Raindance URL and numerical ZIBBO benchmarks are omitted from public actions/claims.
- **Dependency check:** `npm audit` reported zero vulnerabilities after in-range dependency updates; Playwright is pinned to 1.56.1 so its Chromium build runs on the macOS 13 implementation host.
- **Screenshots:** `docs/screenshots/portfolio-desktop.png`, `portfolio-mobile.png`, `selected-work-desktop.png`, `selected-work-mobile.png`, `zibbo-case-study.png`.
- **Deployment:** local review only. No commit, push, preview deployment, merge or production deployment was performed.

## Corrective implementation — 2026-12-12

This section supersedes the earlier status entries where they describe two case studies, homepage media previews or SVG diagrams. All work remains uncommitted on `feat/portfolio-v2`.

| Reported issue | Root cause | Change and files | Rendered verification | Result / limitation |
| --- | --- | --- | --- | --- |
| Project hover faded siblings | `Projects.jsx` shared `hoveredIndex`; `ProjectItem.jsx` animated every non-hovered article to 0.48 opacity. | Removed shared hover state and inline media preview logic. All five rows now use the same local title underline/offset and one `View case study` link. Cleaned obsolete selectors in `src/index.css`. | Chromium hover each row, pointer exit and keyboard focus test; Safari selected-work screenshot. | Unrelated rows retain their opacity. Touch has no stored hover state. |
| Smooth scroll and mobile Work anchor | Homepage Locomotive used a separate GSAP ticker and delayed start; native scrolling was not smooth on non-desktop. Closing the mobile dialog cancelled a smooth scroll started in the same close cycle. | `src/hooks/useScroll.js` uses Locomotive's own frame loop with responsive interpolation and native smooth anchors where the engine is inactive. `src/components/NavBar.jsx` starts the mobile anchor after dialog closure. | Chromium wheel and desktop/mobile anchor test, direct route/back checks; Safari Work anchor landed ~108 px below the top with the fixed header. | Wheel remains responsive; native touch/keyboard scroll and reduced-motion fallback remain. Safari WebDriver wheel action moved the page by 600 px; physical trackpad latency was not measured. |
| Homepage project design and media placement | Existing rows mixed large inline screenshots, hover video and duplicated stack labels; only two projects had case-study routes. | `src/components/Projects.jsx`, `ProjectItem.jsx` and `src/data/projects.js` provide five uniform text-led rows, one stack list per row and five reusable case studies. `ProjectCaseStudy.jsx` places existing verified WebP and MP4 assets after metadata in the three cases that have them. `vite.config.js`, `vercel.json`, `public/sitemap.xml` and `README.md` include all five routes. | Chromium route, layout, media asset and navigation checks; Safari direct loads of all five routes. | ZIBBO and Raindance have no sanitized repository media, so their pages show no fabricated images. Actual GitScout MP4 advanced to ~1.9 s in Safari. |
| Architecture diagrams | Fixed 440×350 SVG positioned nodes by list length, used crossing dashed curves, and included Playwright in the runtime diagram. | `ProjectCaseStudy.jsx` renders accessible HTML layers; `src/data/projects.js` defines verified high-level flows, with Playwright discussed only as testing. `src/index.css` provides width-filling desktop flow and vertical mobile flow, with readable labels and no redundant visible node list. | Chromium layout/no-overflow checks for all five at 1440 and 390 px; Safari desktop screenshots for all five diagrams. | High-level diagrams intentionally omit private implementation details. Architecture beyond provided project context was not independently verified against private repositories. |
| CSS, animation and copy | Semi-transparent sticky header could bleed; stale project media selectors remained; GSAP title entrance transform visibly overlapped row content before it completed; internal-source phrasing appeared in public case copy. | `src/index.css` makes the header solid and consolidates row/diagram layout; `src/hooks/usePageMotion.js` removes the unstable row entrance timeline; `src/data/projects.js` uses developer-perspective case copy. Removed stale cursor media mode. | Inspected Chromium and Safari screenshots; computed Safari header background is `rgb(10, 10, 10)`; no overflow in Chromium test widths. | No public-facing internal-document phrases found in source copy. |

### Corrective validation

- `npm run lint`: passed after the corrective edits.
- `npm run test:e2e`: 13/13 Chromium tests passed, including all five case layouts, hover isolation, wheel and anchor navigation, route history, reduced motion, mobile dialog behavior, responsive overflow and screenshot capture.
- `npm run build`: passed. The existing >500 kB JavaScript chunk warning remains; no runtime performance score is claimed.
- `git diff --check`: passed.
- Safari 18.6 on macOS: directly loaded all five case studies, confirmed diagrams and no horizontal overflow, checked a 600 px wheel action, the Work anchor and solid header, and played the GitScout MP4. Safari screenshots are under `docs/screenshots/safari-*`.
- Updated Chromium screenshots cover desktop/mobile homepage and selected work plus all five case-study introductions. Safari screenshots cover the index and all five architecture sections.
- No commit, push, deployment or publication was performed.

## Critical runtime, gallery and motion correction — 2026-12-12

This section supersedes the preceding scrolling and media implementation notes.

### Runtime root cause and recovery

The failing URL was `http://localhost:5174/`, not the separate `127.0.0.1:5173` server used in the earlier verification. A long-running Vite process on `localhost:5174` served an inconsistent optimized React module graph. Chromium reported `Invalid hook call` and `Cannot read properties of null (reading 'useRef')` from `motion/react` inside `CustomCursor`; Safari showed the same failed route state. When dependencies changed during this work, the old process also served `504 Outdated Optimize Dep`, confirming the stale optimizer path. The page's early `html.js #seo-fallback { display: none }` rule hid the static content before React mounted, so a mount failure appeared as an entirely black viewport.

I stopped the stale Vite process and started a clean server with forced optimization at the exact review address. `package.json` now uses a fixed `localhost:5174` port, `--strictPort` and `--force`, preventing a silent port change or reuse of an old dependency scan. `index.html` leaves semantic fallback content visible until React replaces it. `AppErrorBoundary.jsx` presents a visible recovery view if React rendering fails after mounting. `Preloader.jsx` has a 2.6-second timeout; optional scroll and section motion initialization are caught so they cannot take down the page. Safari subsequently rendered fresh loads, repeat visits, hard refreshes and direct case-study URLs at the exact address. The local development server remains running for review.

### Media gallery and recording motion

`ProjectMediaGallery.jsx` replaces the separate screenshot and recording figures in `ProjectCaseStudy.jsx`. Supplied Zibbo and Raindance recordings and screenshots now join the same stable viewport as the three existing project galleries. The gallery has contextual captions, count, previous/next controls, progress buttons, keyboard arrows and horizontal touch gestures. Motion for React supplies 520 ms directional transitions with opacity; reduced motion uses an immediate transition. `src/index.css` contains media within its original aspect ratio and applies the requested 1.025 scale / -6 px hover only to video frames on hover-capable fine pointers. Navigation controls stay outside the moving frame. Videos do not autoplay, and inactive videos pause before changing slides. The media manifest above records the active assets and their order.

### Shared smooth scroll and section motion

`ScrollLayout.jsx` owns one `useScroll` instance above the homepage and all five case-study routes. Locomotive Scroll's wrapper deferred its internal start after the page appeared, dropping an immediate wheel gesture on a direct case-study load. `useScroll.js` now initializes Lenis, the engine previously bundled inside Locomotive, directly in a layout effect with one internal frame loop. `ResizeObserver` and media load events refresh dimensions and ScrollTrigger. Touch, keyboard and reduced-motion modes retain native scrolling. `usePageMotion.js` now applies a subtle vertical section/heading reveal without starting content at zero opacity; a failed animation cannot leave text hidden. Case-study sections use the same hook, with cleanup on route changes.

### Verification and limits

- The exact failing `localhost:5174` URL was reproduced before the server restart, with the invalid-hook console error. After the restart, Safari loaded the homepage, repeat visit, refresh and direct ZIBBO/GitScout routes with visible content and no persistent intro overlay.
- Chromium and Safari case-study wheel measurements show intermediate positions, not just an eventual change. A 720 px Safari wheel gesture progressed through approximately 531, 676 and 720 px. Chromium also showed progressive intermediate values on an immediate direct-route gesture.
- In Safari, the GitScout MP4 played beyond one second and paused on slide change. Next/previous controls changed the displayed media and count; the hover transform reached `matrix(1.025, 0, 0, 1.025, 0, -6)` and returned to `none` on pointer exit.
- Updated Safari gallery screenshots are `docs/screenshots/safari-gallery-video.png` and `safari-gallery-image.png`; Chromium mobile gallery screenshot is `gallery-mobile.png`. A short Chromium transition recording is `docs/recordings/gallery-transition.webm`.
- Physical trackpad feel was not measured automatically. No production deployment or real hosting route was tested. The existing JavaScript chunk warning remains; the latest measured main chunk is 570.50 kB minified / 189.85 kB gzip, down from 593.92 kB / 196.79 kB before replacing the wrapper.
- All work remains uncommitted. Nothing was pushed or deployed.

Final corrective gate: `npm run lint` passed, `npm run test:e2e` passed 20/20 Chromium checks, `npm run build` passed with the known >500 kB chunk warning, and `git diff --check` passed. The additional Chromium check exercises a real touch swipe. Safari 18.6 was also checked at 390 px viewport width with no horizontal overflow, and Safari navigation from home to GitScout and back/forward retained visible content. Safari WebDriver does not expose the browser console in this environment; the invalid-hook stack was captured in Chromium against the same failing Vite server and matched Safari's failed render state.

## Supplied media integration — 2026-12-12

The two newly supplied screenshots are integrated without changing the homepage index:

- `public/projects/zibbo-terminal-light.png` — the supplied 1919 × 973 light-mode Zibbo Trading Terminal capture, following the dark-mode capture.
- `public/projects/raindance-recipient-auth.png` — the supplied 1920 × 1080 Project Raindance invitation-only sign-in capture, following the two recordings.

The resulting gallery order is:

- Zibbo Trading Terminal: recording, dark-mode terminal, light-mode terminal (3 slides).
- Project Raindance: recipient recording, editor/publication recording, invitation sign-in, recipient experience, editor setup, publication review (6 slides).

The gallery resolves media from `src/data/projects.js` and `ProjectMediaGallery.jsx`; the Raindance case-study media is read from its case-study data rather than rendered as a separate section. Rendered Chromium verification confirmed all six Raindance slides and all three Zibbo slides, with non-zero image dimensions and no failed local media requests. Focused route, gallery-control and responsive tests passed after the integration. No commit, push or deployment was performed.
