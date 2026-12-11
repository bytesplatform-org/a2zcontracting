# A2Z Contracting

One-page site for A2Z Contracting LLC, a family-run residential and commercial
contractor in Nelsonville, Ohio. Built with Next.js App Router, React,
Three.js, GSAP, Lenis and Tailwind CSS on a shared-WebGL-canvas scroll engine.

## Development

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Before shipping changes:

```sh
npm run typecheck
npm run build
npm test
```

`npm start` serves the production build.

## Where to edit

- **Business content lives in `src/data/`.** `site.ts` holds the facts (name,
  phone, address, service area, section index), `services.ts` the nine
  services, `projects.ts` the featured projects and gallery, `content.ts` the
  section copy and `meta.ts` the home title and description. Anything not
  confirmed by the client is marked `TODO(client)` and renders nothing.
- `src/lib/coverage.ts` fails the build if a service goes missing from the
  estimate form or the FAQ, or if "homes" / "businesses" drop out of the copy.
- `src/lib/estimate.ts` is the estimate form's server action. Set
  `ESTIMATE_WEBHOOK_URL` (server-only) to the inbox or CRM endpoint
  (TODO(client)). Without it, development returns a stub success and
  production tells visitors to call or text.
- `src/app/page.tsx` renders `IntroExperience`, which coordinates the shared
  WebGL canvas and scroll scenes: hero → job reel → services (A/B/C work tabs
  and the 3D service ring) → featured projects → the closing panel
  (`src/components/sections/panel/`) → footer.
- `src/lib/hero/`, `intro/`, `fluid/`, `services/` and `work/` implement the
  visuals and transitions. `src/lib/animation/` handles scroll and device preferences.
- `public/projects/`, `public/services/`, `public/gallery/`, `public/hero/` and
  `public/brand/` hold the job photos (webp, 2400px plus a 1200px version, EXIF
  stripped). `public/showreel/` holds the reel videos and posters.

## Project cards and case studies

`CASE_STUDIES_ENABLED` near the top of `src/lib/work/rootCardsScene.js` is
`true`: clicking the active card flies through the portal into a horizontal
case study built from `projects.ts`. The case-study colour tool is hidden; add
`?palette` to the URL to tune a project's `caseTheme`.

## Checks

After animation changes, check desktop and touch layouts, reduced motion,
WebGL disabled, menu navigation, reel playback and closing, card hover/click,
case study open/close, and returning to the top on refresh.
