# A2Z Contracting: plan (brief v2, BytesPlatform engine)

## Where things stand

- **Base:** this folder is the local BytesPlatform copy (`bytesplatform-org/bytesplatform-updated` at `f0ac03c`). It is the one serving localhost:3000: `next dev` is running from here. Its history was removed and a fresh repo initialised; nothing is committed.
- **Safety snapshot:** `../bytesplatform-backup-2026-12-11/` (92 MB, without `node_modules` and `.next`). Checked with `diff -rq`: identical to this folder.
- **Superseded v1 work:** the mowing-site base and the v1 plan are in the scratchpad (`v1-mowing-base/`), not in this folder.
- **Install:** `npm ci` succeeded.
- **Baseline on the untouched engine:** `npm run typecheck` passes, `npm run build` passes (prebuild `sitemap:check` included), and `node --test tests/*.mjs` passes 23/23.
- **Reading:** `README.md`, `AGENTS.md`, `CLAUDE.md` and `IntroExperience.tsx` I read in full myself. Every file in `src/lib`, plus every kept component, was read in full by four parallel read-only passes, which reported back each file's role, how it connects to the conductor, and every hard-coded colour by line.
- **README is out of date:** it says the homepage is the only route. In fact all 13 BytesPlatform routes are still there.

## 1. Section order (settled by the revised brief's §1 table)

The revised §1 table maps every current slot on localhost:3000 to an A2Z section in the engine's own order:

- hero, then the reel, then services, then featured work;
- the Story slot becomes Philosophy/Approach;
- the Stats slot becomes Stats;
- the Gov CTA slot becomes Let's Talk;
- then the footer.

That is Option A below, so I'm building it. The §6 sections the table doesn't place (project grid, A/B/C panels, Who We Build For, Process, Gallery, Crew, Area, FAQ) go into the closing sheet around those slots.

The final order:

| # | Section | Slot on today's page | Surface |
|---|---|---|---|
| 1 | Hero | 1 | coal + red ink |
| 2 | Job reel | 3 | coal |
| 3 | we build. — 9 services | 4 | **bone** (§5 services sheet) |
| 4 | Featured Projects (3D cards → case studies) | 5 | coal |
| 5 | Project grid 001–003 + Load more | new, in the closing sheet | coal |
| 6 | Philosophy | 6 (Story layout, truck-crew photo in the film slot) | coal |
| 7 | Our Approach | 6 (second half) | coal |
| 8 | Stats + line-art house | 7 | **bone** panel (§5 stats sheet) |
| 9 | The Work A / B / C | new | coal |
| 10 | Who We Build For | new | coal |
| 11 | Process | new | coal |
| 12 | Gallery | new | coal |
| 13 | Crew + sister-company card | new | coal |
| 14 | Service Area | new | coal |
| 15 | Let's Talk + form | 10 (Gov CTA slot) | coal, form on **bone** |
| 16 | FAQ | new | coal |
| — | Footer | 11 | coal |

The surfaces follow §5: only the stats and services sheets are bone, and everything else is coal. That means the canvas-painted closing sheet becomes coal, and Stats becomes a bone panel inside it.

The nav and eyebrow numbers follow this page order. The brief's own numbers (`01 The Work`, `04 Projects` …) were written for its §6 order and would jump around on this page.

### Background: why the engine dictates the order (kept for reference)

The conductor (`IntroExperience.tsx`) is not a set of independent scenes. It is one choreographed run, and each scene hands off to the next:

```
Hero (floating cards + ink) ─ line draws ─▶ Reel (card video morphs to full width)
  ─ line keeps drawing ─▶ Services (pinned ring) ─ dive into the pill ─▶ Featured Work (pinned cards)
  ─▶ closing sheet (canvas-painted, slides over Work) ─ lifts off ─▶ fixed footer
```

Each handoff depends on the next section being adjacent:
- the line's path and pacing are measured from the hero + reel + services heights;
- the dive zooms Services straight into Work;
- the closing sheet is painted *over* Work;
- the footer is revealed by the sheet lifting.

The brief's 16-section order puts Stats, Philosophy and the A/B/C panels between the hero and the reel, and Approach between Services and the projects. That would cut those handoffs.

**Option A (recommended): keep the engine's order and put the DOM sections inside the closing sheet.** The closing sheet already holds arbitrary DOM (it currently holds Story, Stats, Testimonials, Clients and the Gov CTA).

| # | Section (brief §) | Engine part | Reference |
|---|---|---|---|
| 1 | Hero (§6.1) | Hero + floating job cards + red ink | Santal headline, Foakh rotating word |
| 2 | Job reel (§6.7, moved up) | FluidVideoTransition → ShowreelPlayer | Foakh hero video + Unmute |
| 3 | we build. — 9 services (§6.5) | ServicesSection ring + mobile track → dive | Santal "we do.", Foakh plans detail |
| 4 | Featured Projects (§6.8) | rootCardsScene + portal case studies | engine |
| 5 | closing sheet → Project grid 001–003 + Load more | DOM | Santal |
| 6 | Stats + line-art house (§6.2) | DOM | Foakh |
| 7 | Philosophy (§6.3) | DOM | Santal |
| 8 | The Work A/B/C (§6.4) | DOM | Foakh |
| 9 | Our Approach (§6.6) | DOM | Santal |
| 10 | Who We Build For (§6.9) | DOM | Foakh collection |
| 11 | Process (§6.10) | DOM | Santal |
| 12 | Gallery (§6.11) | DOM first, WebGL bend later | Foakh |
| 13 | Crew (§6.12) | DOM (replaces Story) | Santal |
| 14 | Service Area (§6.13) | DOM | Foakh location |
| 15 | Let's Talk + form (§6.14) | DOM + server action | Santal + Foakh |
| 16 | FAQ (§6.15) | DOM | Foakh |
| — | Footer (§6.16) | SiteFooter lift | Santal + Foakh |

The eyebrows and the nav are numbered in *this* page order (for example `01 — Services`, `02 — Projects` …), because numbering that jumps around would read as a mistake. Cost: the reel comes second rather than seventh, and Stats and Philosophy come after the projects. Every engine transition survives intact.

**Option B: re-architect the conductor** so each scene runs only within its own section and DOM sections can sit between them. This means:
- rewriting how the line maps to scroll;
- making the dive and the sheet/footer behaviour independent of their neighbours;
- re-checking the 8 s readiness gate.

It's roughly another two working phases, and it puts the polish the engine already has at risk. I don't recommend it for v1.

**Sheet colour:** the closing sheet is painted **coal**, with a 1px `rebar` top edge so it still reads as a sheet sliding over Work. Bone is used only where §5 asks for it (Services, the Stats panel) and for the contact form.

## 2. Engine part → what it becomes

### Kept and re-skinned

**Conductor**
- **`IntroExperience.tsx`:**
  - Drop the Testimonials, Clients and GovContractorsCta imports and JSX.
  - The `[data-stats]` wrapper becomes `[data-closing]` (the closing sheet) holding the new sections.
  - The `createSheet(0xf0f1fa)` calls (×2) and the loader-wipe `setClearColor(0x2457ff)` move to `theme.ts`.
  - The dive title becomes "Featured Projects".
  - The font gate `document.fonts.load("600 84px Rajdhani")` becomes the display font.
  - `WORK_SCROLL_SCREENS` gets a floor; with 3 cards it would only be about 1.3 screens.
- **Unchanged:** `introWebGLReadiness.ts`, `lib/animation/*`, `lib/fluid/{autoScrollScene,sheet,videoFrameReadiness}.ts`, `services/cardInteraction.ts`, `cardPortal.js`. These have no colour and no content, and the tests cover two of them.

**Hero**
- **`floatingCards.ts`:** 4 A2Z job photos instead of the BytesPlatform screenshots. The content background `#e9eef1` becomes **red**. The ink trail is not a colour but a mask that reveals this canvas, so a red background is what makes the cursor "paint red over black". The card mount `#08090b` becomes `soot`.
- **`inkTrail.ts`:** no change (its colour comes from the canvas above).
- **`Hero.tsx` + `HeroTypography.tsx`:**
  - H1 in three forced lines: "Built right, / in-house, / for your [kitchen · floors · deck · storefront · gutters · flip]".
  - The rotating word is new: a masked vertical wheel in red, `aria-live="off"`, with the full list as visually hidden text.
  - The per-character liquid-morph intro is kept for the first two lines.
  - Descriptor, two-part tagline, three CTAs and "Scroll to discover".
  - The `ServingLine` copy becomes the service area.
- **`MobileHeroProject.tsx`:** an A2Z photo inside the blob (touch devices).

**Line art**
- **`orbitalLines.ts` + `lineData.ts`:** the line becomes a **blueprint outline of a house + storefront**, in steel, with the drawing tip in red.
- What the readers found:
  - it is a single 18px B-spline stroke with no miter joins;
  - x and y are stretched by different section heights;
  - it never renders on phones.
- Crisp architectural corners therefore need two code changes:
  - an **aspect-locked anchor box**, so the house doesn't stretch;
  - a **polyline mode with miter joins**.
- The same path is exported once as an SVG `d` string. That gives the faint draw-on-enter outline reused in Stats, A/B/C, Process and Area, and the loader drawing.

**Pointer trail and loader**
- **`pearlTrail.ts`:** the blue-white film becomes neutral, with red crests (brief: "pearls in red").
- **`RouteTransition.tsx`:** the loader draws "A2Z" instead of "Bytes" and keeps the fly-into-the-full-stop transition. The counter reads `Squaring the frame 000% → 100%` while the SVG house outline draws in.

**Reel and services**
- **`FluidVideoTransition.tsx` + `fluidVideoTransition.ts` + `ShowreelPlayer.tsx`:** the job reel.
  - The card tint becomes red (GLSL L135, turned into a `uTint` uniform).
  - Copy changes, the CTA points to `#projects`, and "Play reel" gets an **Unmute** affordance.
  - Engine bugs fixed on the way: see §6.
- **`ServicesSection.tsx` + `.css`:** the 9 A2Z services on the 3D CSS ring (the ring maths already scales with N). Changes:
  - The data comes from `src/data/services.ts`, replacing four hard-coded parallel arrays.
  - The fake "Agent running…" workflow panel becomes a Foakh plans-style spec (For / Includes / Typical scope) with a "See it built →" link.
  - The ring cards drop the lavender marble surface for bone, ink and red.
  - Rename the localStorage key (stale ring settings override the defaults).
  - Single-word tiles on phones (the existing mobile track).
  - Reduced motion: the grid it already has.

**Featured Projects**
- **`rootCardsScene.js` + `cardCursor.js` + `caseGallery.js` + `casePalette.js` + `FeaturedWork.*`:**
  - `CASE_STUDIES_ENABLED = true`, and the 3 projects come from `projects.ts`.
  - Recolour every literal: background, lights, braid, the **blue filament to red**, rings, dust, the glass GLSL with its **hover rim to red**, the cursor blob to a red ring, and the CSS pills and the `.case-end` panel to `--case-*`.
  - Raise `IMAGE_OPACITY` (0.3 today) and remove the blue tint so job photos actually show on the cards.
  - Card titles in the display face, with a measure-and-fit step (titles are currently never fitted).
  - **New in the case gallery:**
    - a **before/after slide** (keyboard slider: arrow keys and Home/End, `role="slider"`) for Case 001;
    - an `01 / 11` counter with `aria-live="polite"` for Case 002.
  - The palette editor is kept but **shown only in dev or with `?palette`**. Today it ships to every visitor.
  - Don't render the 3D scene while a case study is open and settled; today it keeps drawing twice per frame behind an opaque dialog.
- **Brand colours under ACES tone mapping:** the WebGL scenes use ACES, which darkens `#c20913`. Brand-colour elements use `toneMapped: false`; I'll check them on screen.

**Footer, nav and UI**
- **`SiteFooter.tsx` + `.module.css`:** coal, bone and red.
  - Numbered index, contact lines, Facebook, sister site, the 9 services.
  - Privacy · Terms, the copyright on two lines, "Dev. by Bytes Platform", Back to top.
  - The giant wordmark is re-tuned: it is sized for 13 characters at 13.25vw, and "A2Z Contracting" is 15.
- **`HeroNav.tsx`, `SiteMenu.tsx`, `NavButton`, `ActionPill`, `ScrollIndicator`, `CurrentLink`:**
  - A2Z logo, numbered anchors, phone, red "Get an Estimate".
  - Two extra blues (`#152fff`, `#104dff`/`#1550ff`) and about 30 cool greys and lavenders route through tokens.
  - The ScrollIndicator's default tone flips to dark.
  - New: a mobile sticky bar (Call / Text).
- **`legal/LegalPage.tsx` + `PrivacyContent` + `TermsContent`:** kept for `/privacy-policy` and `/terms-conditions`. The refund link is dropped, and the BytesPlatform copy is replaced with neutral placeholders marked `TODO(client)`.

**App shell**
- **`layout.tsx`:**
  - Fonts: Inter → Bricolage Grotesque (opsz, wdth), Geist and Geist Mono.
  - Metadata per §8, `GeneralContractor` JSON-LD with `hasOfferCatalog`, `themeColor` coal.
  - Remove BytesPlatform's Google site-verification token and Google's `publisher.js`.
- **`globals.css`:**
  - The §5 `@theme` and `:root` blocks go in as given.
  - Remove the Inter-only font features.
  - **Remove the global `* { user-select: none }`**, so people can copy the phone number and address.
- **`opengraph-image.tsx`, `robots.ts`, `not-found.tsx`, `icon.svg`:** rebranded. The OG image uses the porch photo plus the logo.

### New files

- **`src/lib/theme.ts`:** reads the CSS tokens once and exports `THREE.Color` values and raw sRGB hex for `createSheet`. No hex literals stay in `src/lib`, which I'll enforce with a grep check.
- **`src/data/services.ts`, `projects.ts`, `site.ts`:** §2–3 content. Unknowns are `TODO(client)` and render nothing.
- **`src/lib/estimate.ts`:** a `"use server"` `submitEstimate()` that validates and returns `{ ok }`, with a `TODO(client)` CRM endpoint.
- **`src/lib/coverage.ts`:** a build-time assertion that every service appears in the cards, the form options, the FAQ answer, the JSON-LD and the footer. It also checks that "homes" and "businesses" appear in the hero, services, Crew/story and meta. It is imported by `page.tsx`, so a miss fails `next build`.
- **Section components:** `sections/{ProjectGrid,Stats(rewritten),Philosophy,WorkPanels,Approach,Collection,Process,Gallery,Crew,ServiceArea,Contact,Faq,LineArt,MobileBar}.tsx`.
- **Phase 2 only:** `src/lib/build/*`.

### Deleted

| What | Why it's safe |
|---|---|
| `demos/`, `ideas/` | Standalone demo apps and design references; nothing imports them. |
| Routes: `about blogs careers case-studies contact e-invoicing government-contractors industries products services refund-policy`, and `sitemap-static.xml` + `public/sitemap-style.xsl` | Route entries only. |
| Components: `about blog careers casestudies contact einvoicing govcon industries services`, `legal/RefundContent`, `ui/LinkedText`, `ui/GoogleSourceButton`, `sections/{ClientsSection,GovContractorsCta}` | Used only by removed routes. `Hero` and `LegalPage` import GoogleSourceButton, so those imports get edited first. |

Two components change instead of being deleted:
- **`StorySection`/`StoryFilm`:** kept and reused for Philosophy/Approach.
- **`TestimonialsSection`:** taken off the page but **kept as a file**, as the brief asks. Its BytesPlatform reviews and the Trustpilot link and brand marks are stripped, leaving an empty `reviews: []` marked `TODO(client): Google reviews`. That way the final "Trustpilot / Bytes" search finds nothing.
| `lib/{blog,blogFormat,linkText,internalLinks}.ts`, `lib/govcon/*` | Removed code, the sitemap chain, and the scripts below. |
| **`lib/contact.ts`** | It holds **BytesPlatform's EmailJS keys**. Left in place, A2Z enquiries would land in BytesPlatform's inbox. |
| `lib/services/serviceCards.ts` | Dead code: it renders into an empty element list (nothing has `data-service-card-visual`). |
| Data: everything except `site.ts`, `projects.ts` and `pageDates.json` (`services.ts` is rewritten) | |
| `scripts/internal-links.mjs` and the `links:check` script | Blog/Sanity link checker; it would only check removed routes. |
| Public: `blog/` 6.8M, `govcon/`, `clients/`, `story/our-story*` 20.6M, `hero/mobile-blob-image.png` + `.svg` (already unused) | |
| Public: the BytesPlatform `showreel/` 42M, `projects/` 10M, `hero/` and `story/home-story*` | Replaced by A2Z media or placeholders. Showing another company's work as A2Z's isn't an option, even as a stand-in. |
| `src/data/internalLinks.ts` | The brief says to "update" it. It is 1,045 lines of blog and service cross-link data, and nothing on a one-page site reads it once the blog and its scripts are gone. Default: delete it. The alternative is to keep it empty. |

### Edited so the build keeps passing

The read-only pass mapped these exactly:
- **`scripts/page-dates.mjs`:** drop the four data imports and the content loops. `PAGE_FILES` becomes `/` (with the new section files), `/privacy-policy` and `/terms-conditions`. Then regenerate `pageDates.json` with `npm run sitemap:dates`. `/` will fail `--check` until that's done.
- **`lib/sitemapPages.ts` + `app/sitemap.ts`:** three pages, with no Sanity fetch.
- **`next.config.ts`:** delete the three `/products/*` redirects. Keep `allowedDevOrigins`, or drop its LAN IP.
- **`package.json`:** name `a2z-contracting`. Drop `dev:site`, `dev:gov`, `dev:billing`, `dev:all`, `build:demos`, `links:check` and `concurrently`. (`dev:site` isn't in the brief's list, but it only sets the BytesGov/BytesBilling demo URLs.) Add `"test": "node --test tests/*.mjs"`.
- **`tsconfig.json`, `.gitignore`:** remove the `demos` entries. Delete `.next/` before `tsc`, because stale generated types still import the removed pages.
- **`.githooks/pre-commit`:** it runs `page-dates.mjs` and works again once that script is fixed. `npm ci` already set `core.hooksPath` in the new repo.
- **Links to removed routes:** `Hero.tsx:262` and `HeroNav.tsx:105` (`/contact`), `SiteMenu.tsx:14–30,280`, `ServicesSection.tsx:17–23`, `SiteFooter.tsx:36`, `LegalPage.tsx:21`, `FeaturedWork.css:117`. All become in-page anchors.

## 3. Engine bugs I'll fix on the way (found while reading)

1. **A missing or failed card video stalls the site.** The fluid hand-off never completes, the loader waits its full 8 s, and the only "Play reel" button never appears. Fixes:
   - on a video error, mark readiness as fallback at once;
   - always render a plain HTML play button as a fallback.
2. **Reduced-motion users can't open the reel at all.** Fix: a visible Play button under reduced motion.
3. **`ShowreelPlayer` restarts the video while open:** an inline `onClose` re-runs its effect on any parent re-render. Fix: `useCallback`.
4. **`ShowreelPlayer` aspect query assumes 1920×1236**, while the files are 16:9. It will be set to the new reel's ratio.
5. **Global `user-select: none`:** removed.
6. **ScrollIndicator polls `elementsFromPoint` every 250 ms:** throttled to scroll and resize events only.
7. **The dispose path of the cards scene leaves `role`, `aria-label` and `tabIndex` on the shared canvas:** reset them.
8. **Nothing announces the active project card:** add a polite live region with its name.

## 4. Media

- The Drive folder is still **private to another Google account**. My Drive connection can't see it, and the public link asks for sign-in. Please download the three zip parts somewhere local and tell me where, or set the folder to "Anyone with the link".
- **Photos:** resized to a 1600–2000px long edge, ≤300 KB, AVIF/WebP through `next/image`. Exception: the WebGL card covers, which load a raw file and stay at about 1500px JPG, because each is a GPU texture.
- **Video:** `ffmpeg` (AV1 + H.264) is installed. For each clip:
  - a 16:9 card preview (AV1 webm + H.264 mp4, about 15 s);
  - the full reel (AV1 + mp4);
  - posters with `cwebp`.

  The naming follows the engine's `public/showreel/` convention. Until the videos arrive, "a reel built from photos" becomes an `ffmpeg` slideshow of the job photos, so the fluid pipeline always has a real video.
- **Placeholders:** until any media exists, dark placeholder stills plus a short dark placeholder clip.
- **Missing, marked `TODO(client)` and never faked:** gutters, electrical, plumbing, kitchen/bath, owner names and portraits.

## 5. Dependencies (security)

- `npm audit` reports 5 issues (3 critical).
- The installed **Next 16.3.5 has a critical RCE advisory in `next/og` `ImageResponse`**, which `opengraph-image.tsx` uses. Fixed in 16.3.6. Several other Next advisories are open until 16.4.5.
- **Proposed, in step 2:**
  - bump `next` to **16.5.1**, the same as the A2Z Mowing site and within the existing `^16.3.5` range;
  - remove `concurrently` (clears the critical `shell-quote` advisory);
  - `npm audit fix` for `sharp` and `source-map-js`;
  - re-run typecheck, build and tests afterwards.

## 6. Other decisions and defaults

- **Site URL:** `site.url` is `TODO(client)`. Until then, `metadataBase`, robots, sitemap and JSON-LD read `NEXT_PUBLIC_SITE_URL`, falling back to `http://localhost:3000`. This must be set before launch.
- **Google map:** click-to-load. A static map panel with the address shows until the visitor clicks "Show map", so the iframe doesn't cost Lighthouse points or load third-party cookies on first paint. "Get directions" always works.
- **Gallery:** I'll ship a DOM/CSS version first (velocity skew via the existing Lenis velocity, swipe, `01 / 23` counter). Moving the planes into the shared canvas comes in the performance pass, only if the budget allows.
- **Fonts on the WebGL cards:** `next/font` gives hashed family names, so the cards scene reads the real family from the CSS variable rather than a hard-coded name.
- **Reference sites:** I'll study santalarch.com and foakhwindcorridorenclave.com in the browser before step 4, which is the first design step. The plan's mapping comes from the brief's description of them.
- **No invented facts.** `00 Subcontractor markup` and "no subs" are the client's own positioning. Electrical and plumbing licensing stays `TODO(client)`; in Ohio, commercial electrical and plumbing work needs a state licence, so worth confirming before launch.

- **Footer credit:** §1 says "Site by Bytes Platform"; §6.16 and the final check say "Dev. by Bytes Platform". Default: **"Dev. by Bytes Platform"**, since two places agree.
- **Final BytesPlatform search:** `Bytes`, `bytesplatform`, `Trustpilot`, `GovCon`, `AI Agent`, `#2457ff`, `0xf0f1fa` over the repo, excluding `node_modules`, `.next` and the lockfile's dependency entries. The only allowed hit is the footer credit. The backup is outside the repo, in `../`. This includes renaming the services localStorage key (`bytes-services-ring-v3`), the `package-lock.json` name, the CSS header comment and `bp:page-transition`, which doesn't match but I'll rename it anyway.

## 7. Steps and gates

| step | work | gate |
|---|---|---|
| 2 | deps bump; §5 theme; fonts; `theme.ts`; every colour literal routed | typecheck + build + tests; grep finds no blues or stray hex in `src/lib`; visual check in the browser |
| 3 | data files; deletions and edits from §2; placeholder media | build passes (sitemap check included); coverage assertion passes |
| 4 | hero, reel, services ring + specs, projects + case studies | 375/768/1280/1920; touch, reduced motion, no WebGL |
| 5 | closing-sheet sections in §1 order, form, FAQ, footer | keyboard pass on every module; README checklist |
| 6 | SEO, accessibility, performance | Lighthouse targets |
| 7 | typecheck + build + tests + BytesPlatform search | report: done, every `TODO(client)`, Lighthouse numbers |
| 8 | Phase 2 build scene | only on your go |

No branches, commits or pushes unless you ask.
