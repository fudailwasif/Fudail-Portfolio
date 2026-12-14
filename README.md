# Fudail Wasif — Frontend-focused Full-Stack Developer

An editorial, monochrome portfolio built with React 19, Vite 8, React Router 7, Tailwind CSS v4, GSAP, Motion for React, and Lenis 1. The portfolio presents selected work, with a shared case-study design for all five featured projects.

[View the portfolio](https://fudailwasif.vercel.app/)

## Run locally

Use Node 20.19+ (or a supported newer release) and npm:

```sh
npm ci
npm run dev
```

```sh
npm run lint
npm run build
npm run preview
```

The dev server uses `http://localhost:5174/` with a fixed port and a fresh Vite dependency scan. Stop an older server on that port before starting a new one.

Run `npm run test:e2e` for the focused Playwright browser suite. Install the supported browser once with `npx playwright install chromium` if it is not already cached. The suite covers routes, browser history, mobile navigation, clipboard feedback, intro repeat visits and responsive overflow.

## Selected work

1. Zibbo Trading Terminal — `/projects/zibbo`; personal trading terminal in active development. No public demo or source link is provided.
2. Project Raindance — `/projects/raindance`; personalized editor and recipient experience. The hosted entry point is passcode-gated, so it is not presented as a review demo.
3. High Grade Inspection — `/projects/high-grade`; responsive business website.
4. Rick Owens frontend recreation — `/projects/rick-owens`; unofficial educational storefront recreation.
5. GitScout — `/projects/gitscout`; GitHub profile and repository search application.

## Routes

- `/` — portfolio homepage with in-document section navigation.
- `/projects/zibbo` — Zibbo Trading Terminal case study.
- `/projects/raindance` — Project Raindance case study.
- `/projects/high-grade`, `/projects/rick-owens`, `/projects/gitscout` — remaining project case studies.
- Other paths — custom 404 experience.

Vercel serves static, build-generated HTML files for the five case-study routes and rewrites those paths to their generated files. Other requests fall back to `index.html`. Route pages include unique metadata and semantic HTML before JavaScript loads.

## Content and media

- `src/data/profile.js` — professional profile, navigation, expertise and services.
- `src/data/projects.js` — ordered project details, links, stack and case-study content.
- `src/components/` — homepage sections, project rows and shared case-study renderer.
- `src/index.css` — typography, layout, breakpoints and interaction styling.
- `vite.config.js` — semantic fallback HTML and JSON-LD generation.
- `docs/MEDIA_ASSET_MANIFEST.md` — required project captures, social preview and résumé details.

Authentic screenshots and user-controlled recordings for Zibbo Trading Terminal, Project Raindance, High Grade Inspection, Rick Owens and GitScout appear inside their case studies. No résumé PDF is included, so the site does not show a broken résumé link.

## Motion and scrolling

`src/hooks/usePageMotion.js` manages GSAP section reveals and heading motion. `src/hooks/useScroll.js` is shared above all routes and handles anchors, scroll refresh and scroll locking. Lenis is used on eligible desktop fine-pointer devices; touch and reduced-motion layouts use native scrolling. Route changes keep one scroll controller alive and refresh it when the page size changes.

Motion for React powers the mobile menu, magnetic links and custom cursor. Each available case study has one gallery with a recording first and screenshot second; videos never autoplay. Reduced-motion, limited-resource and constrained-connection preferences reduce heavier effects.

## Accessibility, performance and discovery

The homepage includes a skip link, semantic sections, visible focus styles, descriptive image alternatives and a native modal mobile menu with Escape handling, focus containment and restoration. Reduced-motion behavior and native mobile scrolling are preserved.

The Vite build inserts semantic fallback content and JSON-LD. It also emits case-study HTML with unique title, description, canonical, social metadata and structured data. `public/sitemap.xml` lists the homepage and all five case studies.

No Lighthouse, Core Web Vitals or Zibbo interaction benchmarks are claimed. The build currently reports a large JavaScript chunk warning; see `docs/PORTFOLIO_V2_IMPLEMENTATION.md` for baseline and final verification notes.
