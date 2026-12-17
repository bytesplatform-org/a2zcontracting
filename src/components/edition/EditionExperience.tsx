"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import EtchCanvas from "./EtchCanvas";
import ProjectPile from "./ProjectPile";
import ServiceMap from "./ServiceMap";
import Logo from "@/components/ui/Logo";
import EstimateSheet from "./EstimateSheet";
import ServicesMenu from "@/components/pages/ServicesMenu";
import { FilmBackdrop, SplitSeam, WordWindow } from "./Transitions";
import { BlueprintLines, PropLayer } from "./HeroLayers";
import HomeLoader from "./HomeLoader";
import LineArtHouse from "@/components/sections/LineArtHouse";
import FramingGrid from "@/components/sections/panel/FramingGrid";
import Contact from "@/components/sections/panel/Contact";
import Faq from "@/components/sections/panel/Faq";
import { Closing, Comparison, Ticker } from "@/components/sections/panel/Statements";
import { chapters, closingNumerals, edition, railItems } from "@/data/edition";
import { inSentence, serviceHref, TradeCount } from "@/data/services";
import { manifesto, stats } from "@/data/content";
import { estimateAnchor, pageLinks, serviceArea, site } from "@/data/site";
import { glideTo, isProgrammaticScroll, mountScroll } from "@/lib/animation/scroll";
import { prefersReducedMotion } from "@/lib/animation/prefs";

gsap.registerPlugin(ScrollTrigger);

const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden className="fill-none stroke-current" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3.2 12.8 12.8 3.2m0 0H5.4m7.4 0v7.4" />
  </svg>
);

/* =================================================================== frame */

function TopBar() {
  return (
    <header data-ed-top data-tone="dark" className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-4 px-[clamp(1rem,2vw,1.5rem)] py-3 text-[0.9rem] [&>*]:pointer-events-auto">
      <a href="#top" data-probe className="flex items-center gap-2 font-semibold tracking-[-0.02em] text-[var(--ed-fg)]">
        <Logo variant="mark" alt="" priority sizes="80px" className="h-7 w-auto" />
        {edition.topLeft}
        <span className="hidden font-normal opacity-55 sm:inline">{edition.season}</span>
      </a>
      <nav aria-label="Main" data-probe className="hidden items-center gap-8 text-[var(--ed-fg)] lg:flex">
        {pageLinks.map((link) => link.href === site.links.services
          ? <ServicesMenu key={link.href} />
          : <a key={link.href} href={link.href} className="hover:text-red">{link.label}</a>)}
      </nav>
      <div className="flex items-center gap-3">
        <a href={site.phoneHref} data-probe className="hidden text-[var(--ed-fg)] hover:text-red sm:inline">{site.phone}</a>
        <a href={estimateAnchor} data-estimate-open className="rounded-full bg-[var(--ed-btn)] px-4 py-2 font-medium text-[var(--ed-btn-fg)] transition-colors hover:bg-red-hover">Contact us</a>
      </div>
    </header>
  );
}

function Rail({ active, onTrade }: { active: string; onTrade: (index: number) => void }) {
  return (
    <aside data-ed-rail data-tone="dark" aria-label="Chapters" className="pointer-events-none fixed bottom-0 left-0 top-0 z-40 hidden w-[var(--ed-rail)] flex-col justify-between px-[clamp(1rem,2vw,1.5rem)] pb-5 pt-[4.75rem] text-[var(--ed-fg)] opacity-0 transition-opacity duration-500 lg:flex [&_a]:pointer-events-auto">
      <a href="#top" data-probe className="ed-title text-[1.85rem] text-[var(--ed-fg)]">
        {edition.titleTop}<br />{edition.titleMid[0]}<span className="ed-serif italic text-red">{edition.titleMid[1]}</span>{edition.titleMid[2]}<br />{edition.titleBottom}
      </a>
      <ol data-probe className="flex flex-col gap-1 text-[var(--ed-fg)]">
        {railItems.map((item, i) => (
          <li key={item.id}>
            <a
              href={i < chapters.length ? "#trades" : `#${item.id}`}
              onClick={i < chapters.length ? (e) => { e.preventDefault(); onTrade(i); } : undefined}
              data-active={active === item.id}
              aria-current={active === item.id ? "true" : undefined}
              className="ed-rail-link ed-title"
            >
              <span>{item.label}</span>
              <span className="ed-rail-end">
                <span className="ed-num ed-serif text-[0.9rem] tracking-normal">{item.numeral}</span>
                <Arrow />
              </span>
            </a>
          </li>
        ))}
      </ol>
      <div data-probe className="text-[0.72rem] leading-[1.35] text-[var(--ed-fg)]">
        <p className="font-semibold">© 2026 {site.legalName}</p>
        <a href={site.links.privacy} className="ed-serif block text-[0.9rem] hover:text-red">Privacy Policy</a>
        <a href={site.links.terms} className="ed-serif block text-[0.9rem] hover:text-red">Terms of Use</a>
      </div>
    </aside>
  );
}

/* ============================================================ 1 · gable hero */
/**
 * ERA's arch intro, as a house gable: the porch photo starts inside a
 * gable-shaped window on coal and grows to full bleed; the title rises with a
 * serif line over it; then the photo etches (GLSL) and Shopify's index box
 * arrives. Everything is scrubbed from one ScrollTrigger in the page effect.
 */
function Hero({ progress }: { progress: { current: number } }) {
  return (
    <section id="top" data-hero data-tone="dark" aria-labelledby="ed-title" className="relative h-[340svh] bg-coal">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* layer 0 · drafting lines on black (Shopify's Da Vinci lines) */}
        <div data-blueprint className="absolute inset-0"><BlueprintLines /></div>

        {/* layer 1 · the gable photo (etches, water blob follows the pointer) */}
        <div data-gable className="absolute inset-0 will-change-[clip-path]" style={{ clipPath: "polygon(50% 24%, 63% 40%, 63% 78%, 37% 78%, 37% 40%)" }}>
          <div data-gable-photo className="absolute inset-0 scale-[1.18]">
            <Image src={edition.heroPhoto.src} alt={edition.heroPhoto.alt} fill priority sizes="100vw" className="object-cover" />
            <EtchCanvas src={edition.heroPhoto.src} progress={progress} />
          </div>
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(20_16_17/0.55),rgb(20_16_17/0.05)_40%,rgb(20_16_17/0.7))]" />
          {/* the logo on the closed gable, over a shade that keeps it readable; both clear as it opens */}
          <div data-gable-logo className="absolute inset-0">
            <div aria-hidden className="absolute inset-0 bg-coal/70" />
            <div className="absolute left-1/2 top-[59%] w-[min(20vw,19rem)] -translate-x-1/2 -translate-y-1/2">
              <Logo variant="dark" priority sizes="(min-width:768px) 304px, 20vw" className="h-auto w-full" />
            </div>
          </div>
        </div>

        {/* the gable's outline, drawn in red over the mask edge at the start */}
        <svg data-gable-line aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
          <polygon points="50,24 63,40 63,78 37,78 37,40" fill="none" stroke="var(--color-red)" strokeWidth="0.15" vectorEffect="non-scaling-stroke" />
        </svg>

        {/* layer 2 · the site spark at the peak, Shopify's light between hands */}
        <div data-spark aria-hidden className="pointer-events-none absolute left-1/2 top-[24%] size-[34vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 mix-blend-screen [background:radial-gradient(circle,rgb(255_244_230/0.95)_0%,rgb(255_90_95/0.55)_18%,rgb(194_9_19/0.18)_42%,transparent_68%)]" />

        {/* layer 3 · tools of the trades and job cards, each on its own depth */}
        <div data-props className="absolute inset-0"><PropLayer /></div>

        {/* ERA's side words */}
        <p data-side="l" className="ed-mono absolute left-[8vw] top-1/2 -translate-y-1/2 text-bone/85">Nelsonville</p>
        <p data-side="r" className="ed-mono absolute right-[8vw] top-1/2 -translate-y-1/2 text-bone/85">Ohio</p>
        <p data-intro-cue className="ed-mono absolute bottom-6 left-1/2 -translate-x-1/2 text-bone/70">Scroll to open</p>

        {/* the title: A2Z / CONTRACTING with a serif line over it */}
        <div data-title className="pointer-events-none absolute inset-x-0 top-[13vh] flex flex-col items-center text-center opacity-0">
          <h1 id="ed-title" className="ed-title uppercase leading-[0.82] text-bone">
            <span className="block overflow-hidden"><span data-title-line className="block text-[clamp(4.5rem,15vw,15rem)]">A2Z</span></span>
            <span className="block overflow-hidden"><span data-title-line className="block text-[clamp(2.6rem,8.6vw,8.8rem)]">Contracting</span></span>
          </h1>
          {/* the serif line rides a curve over the title (the loader's line) */}
          <svg data-title-script viewBox="0 0 1000 220" aria-label={edition.tagline} className="-mt-[5.5vw] w-[min(92vw,62rem)] overflow-visible">
            <path id="hero-script-arc" d="M40,170 Q500,10 960,170" fill="none" />
            <text className="fill-red" style={{ fontFamily: "var(--font-serif), 'Instrument Serif', serif", fontStyle: "italic", fontSize: 84, letterSpacing: "-0.02em" }}>
              <textPath href="#hero-script-arc" startOffset="50%" textAnchor="middle">{edition.tagline}</textPath>
            </text>
          </svg>
          <div data-title-split className="mt-6 flex w-full max-w-[64rem] items-center justify-between px-6 text-bone">
            <span className="ed-title text-[clamp(1.1rem,2.2vw,2rem)] uppercase">Built right</span>
            <span className="ed-mono hidden text-bone/70 sm:block">Est. {site.established} · Homes · Businesses</span>
            <span className="ed-title text-[clamp(1.1rem,2.2vw,2rem)] uppercase">From A2Z</span>
          </div>
        </div>

        {/* Shopify's index box, once the photo has etched */}
        <div data-index-box className="absolute left-1/2 top-1/2 w-[min(92vw,25rem)] -translate-x-1/2 -translate-y-1/2 border border-bone/70 bg-coal/25 p-5 text-bone opacity-0 backdrop-blur-[2px] sm:p-6">
          <p className="ed-title text-[clamp(2.1rem,4.4vw,2.9rem)]">
            {edition.titleTop}<br />{edition.titleMid[0]}<span className="ed-serif italic text-red">{edition.titleMid[1]}</span>{edition.titleMid[2]}<br />{edition.titleBottom}
          </p>
          <p className="ed-serif mt-10 text-[1.15rem] leading-[1.15]">{edition.lede[0]}<br />{edition.lede[1]}</p>
          <ol className="mt-4">
            {railItems.map((item) => (
              <li key={item.id}>
                <a href={chapters.some((c) => c.id === item.id) ? "#trades" : `#${item.id}`} className="flex items-baseline justify-between gap-4 hover:text-red">
                  <span className="ed-title text-[1.05rem] leading-[1.1]">{item.label}</span>
                  <span className="ed-serif text-[0.8rem] opacity-80">{item.numeral}</span>
                </a>
              </li>
            ))}
          </ol>
          <a href={estimateAnchor} data-estimate-open className="btn-primary mt-5 w-full justify-between">Contact us<Arrow /></a>
        </div>
      </div>
    </section>
  );
}

/* ======================================================== 2 · manifesto */
function ManifestoScrub() {
  const words = manifesto.lines.join(" ").split(" ");
  return (
    <section data-manifesto data-tone="dark" aria-labelledby="manifesto-title" className="relative h-[360svh] bg-coal">
      {/* the last 100svh are the dome's: it rises over this frame while it stays pinned */}
      <div data-manifesto-frame className="sticky top-0 flex h-[100svh] origin-top items-center overflow-hidden">
        <div data-manifesto-photo className="absolute inset-0 scale-110 opacity-25">
          <Image src={manifesto.image.src} alt="" fill sizes="100vw" className="object-cover" />
        </div>
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,transparent,rgb(20_16_17/0.85))]" />
        <div className="relative px-[clamp(1.25rem,4vw,3rem)] lg:pl-[calc(var(--ed-rail)+2rem)]">
          <p className="ed-mono text-bone/60">{manifesto.kicker}</p>
          <h2 id="manifesto-title" className="statement mt-6 max-w-[12ch] text-[clamp(3.6rem,10vw,10.5rem)]">
            {words.map((word, i) => {
              const red = word.startsWith("[");
              return (
                <span key={i} data-mword className={`inline-block pr-[0.22em] opacity-[0.14] ${red ? "text-red" : "text-bone"}`}>
                  {word.replace(/[[\]]/g, "")}
                </span>
              );
            })}
          </h2>
          <p data-mtext className="mt-8 max-w-[44ch] text-[clamp(1rem,1.2vw,1.2rem)] leading-[1.55] text-bone/75 opacity-0">{manifesto.text}</p>
        </div>
      </div>
    </section>
  );
}

/* ============================================================== 3 · dome */
function Dome() {
  return (
    <section data-dome data-tone="light" aria-labelledby="dome-title" className="relative z-10 -mt-[100svh] [background:linear-gradient(transparent_100svh,var(--color-coal)_100svh)]">
      <div data-dome-panel className="relative mx-auto flex min-h-[115svh] w-[72%] flex-col items-center overflow-hidden bg-bone pt-[clamp(3rem,9vh,6rem)] text-ink [border-top-left-radius:50%_32%] [border-top-right-radius:50%_32%]">
        <div className="relative h-[min(70vw,34rem)] w-[min(70vw,34rem)]">
        <div className="absolute inset-0 grid place-items-center"><Logo variant="light" sizes="(min-width:768px) 260px, 36vw" className="h-auto w-[46%]" /></div>
        <svg aria-hidden viewBox="0 0 600 600" className="ed-spin h-full w-full">
          <defs>
            <path id="dome-arc" d="M300,300 m-230,0 a230,230 0 1,1 460,0 a230,230 0 1,1 -460,0" />
          </defs>
          <text className="fill-ink" style={{ fontFamily: "var(--font-display)", fontSize: 27, letterSpacing: "0.32em", textTransform: "uppercase" }}>
            <textPath href="#dome-arc">{TradeCount} trades · One crew · All in-house · Homes & businesses · </textPath>
          </text>
        </svg>
        </div>
        <span aria-hidden className="mt-2 h-24 w-px bg-ink/30" />
        <p className="ed-mono mt-6 text-ink/60">Nelsonville · Southeast Ohio</p>
        <h2 id="dome-title" className="ed-title mt-8 max-w-[14ch] text-center text-[clamp(3rem,8vw,8.5rem)] uppercase">
          <span className="block overflow-hidden"><span data-dome-line className="block">One crew.</span></span>
          <span className="block overflow-hidden"><span data-dome-line className="block text-red">Every trade.</span></span>
        </h2>
        <p className="ed-serif mt-8 max-w-[30ch] px-6 text-center text-[clamp(1.4rem,2.2vw,2rem)] text-ink/80">
          Most local outfits sub this work out. We do it ourselves, so the people who open the walls are the people who close them.
        </p>
      </div>
    </section>
  );
}

/* ====================================================== 4 · trades strip */
/** The last trade's own photo: it grows to the full screen and the split seam opens it. */
const OPEN_PHOTO = chapters[chapters.length - 1]?.service.image?.src;

function Trades() {
  return (
    <section id="trades" data-trades data-tone="light" aria-label="Trades" className="relative bg-bone text-ink">
      <div data-trades-pin className="relative h-[100svh] overflow-hidden">
        <div className="pointer-events-none absolute left-0 right-0 top-[4.5rem] z-10 flex items-center justify-between px-[clamp(1.25rem,3vw,2.5rem)] lg:pl-[calc(var(--ed-rail)+2rem)]">
          <p className="ed-mono text-ink/55">{TradeCount} trades, in-house</p>
          <p className="ed-mono text-ink/55"><span data-trades-count>I</span> / {chapters[chapters.length - 1].numeral}</p>
        </div>
        {/* md+: as the last trade lands, its photo box opens to the whole screen onto
            the photo the next section splits (handed over on the same frame) */}
        {OPEN_PHOTO && (
          <div data-trades-open aria-hidden className="pointer-events-none absolute z-30 hidden overflow-hidden opacity-0 md:block">
            <Image src={OPEN_PHOTO} alt="" fill sizes="100vw" className="object-cover" />
          </div>
        )}
        <div data-trades-bar aria-hidden className="absolute bottom-0 left-0 z-10 h-[3px] w-full origin-left scale-x-0 bg-red" />
        {/* the strip is clipped to the right of the rail, so panels never slide under it */}
        <div data-trades-clip className="relative h-full md:absolute md:inset-y-0 md:left-0 md:right-0 md:overflow-hidden lg:left-[var(--ed-rail)]">
        <div data-trades-track className="flex h-full w-max flex-col md:flex-row">
          {chapters.map((chapter, i) => {
            const s = chapter.service;
            const scope = s.spec.scope.split(/,\s*/);
            return (
              <article
                key={chapter.id}
                id={chapter.id}
                data-trade
                aria-labelledby={`${chapter.id}-title`}
                className="relative flex h-auto w-screen shrink-0 flex-col gap-10 px-[clamp(1.25rem,3vw,2.5rem)] py-24 md:h-full md:flex-row md:items-center md:justify-center md:gap-[clamp(2.5rem,5vw,6rem)] md:px-[clamp(2.5rem,4vw,4.5rem)] md:py-0 lg:w-[calc(100vw-var(--ed-rail))]"
              >
                {/* the separator between two trades: a hairline with a red knot in the middle
                    (vertical on the sideways strip, horizontal when the trades stack) */}
                {i > 0 && (
                  <div data-trade-sep aria-hidden className="pointer-events-none absolute inset-x-[clamp(1.25rem,3vw,2.5rem)] top-0 flex items-center md:inset-x-auto md:inset-y-[16%] md:left-0 md:-translate-x-1/2 md:flex-col">
                    <span className="h-px flex-1 bg-ink/15 md:h-auto md:w-px" />
                    <span className="mx-3 grid size-7 shrink-0 place-items-center rounded-full border border-ink/20 bg-bone md:mx-0 md:my-3"><span className="size-1.5 rounded-full bg-red" /></span>
                    <span className="h-px flex-1 bg-ink/15 md:h-auto md:w-px" />
                  </div>
                )}
                <div className="relative h-[52svh] w-full md:h-[68svh] md:w-[46%] md:max-w-[50rem] md:shrink-0">
                  <div data-trade-photo className="absolute inset-0 overflow-hidden rounded-[1.5rem] bg-ink [clip-path:inset(0_0_0_0_round_1.5rem)]">
                    {s.image ? (
                      <Image data-trade-img src={s.image.src} alt={s.image.alt} fill sizes="(min-width:768px) 45vw, 92vw" className="scale-[1.15] object-cover" />
                    ) : (
                      // TODO(client): a photo for this trade
                      <div className="grid h-full place-items-center bg-[repeating-linear-gradient(135deg,rgb(246_243_241/0.05)_0_1px,transparent_1px_14px)] text-[0.85rem] text-bone/50">Photo coming soon</div>
                    )}
                  </div>
                  <div data-trade-card className="ed-card absolute -bottom-6 -left-4 w-[min(17rem,72%)] p-4 md:-left-10">
                    <div className="flex items-center justify-between">
                      <p className="text-[0.75rem] font-semibold">Typical scope</p>
                      <span className="rounded-full bg-red px-2 py-0.5 text-[0.62rem] font-semibold text-bone">In-house</span>
                    </div>
                    <ul className="mt-3 grid gap-1.5 text-[0.84rem]">
                      {scope.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span aria-hidden className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-red/10 text-[0.6rem] text-red">✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div data-trade-copy className="md:min-w-0 md:max-w-[36rem] md:flex-1">
                  <p className="flex items-baseline gap-4">
                    <span className="ed-serif text-[clamp(3rem,6vw,6rem)] italic leading-none text-red">{chapter.numeral}</span>
                    <span className="ed-mono text-ink/55">{s.audience}</span>
                  </p>
                  <h3 id={`${chapter.id}-title`} data-trade-title className="ed-title mt-3 text-[clamp(3.4rem,8.4vw,9rem)]">{chapter.title}</h3>
                  <p className="ed-serif ed-dropcap mt-6 max-w-[22ch] text-[clamp(1.6rem,2.5vw,2.5rem)]">{chapter.statement}</p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    <a href={estimateAnchor} data-estimate-open className="btn-primary">Contact us<Arrow /></a>
                    <a href={serviceHref(s.slug)} className="btn-ghost">More on {inSentence(s.label)}</a>
                    {s.project && <a href="#projects" className="btn-ghost">See it built</a>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================= 5 · line art + stats */
function BuiltHere() {
  return (
    // lg+: pinned; the camera pushes into the house's front window, and through
    // its hole (a mask on the coal cover) the framing section is already there
    <section data-built data-tone="dark" aria-labelledby="built-title" className="relative z-10 lg:h-[300svh]">
      <div data-built-frame className="relative px-[clamp(1.25rem,3vw,2.5rem)] py-[clamp(6rem,16vh,10rem)] lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:overflow-visible lg:py-[7vh] lg:pl-[calc(var(--ed-rail)+2rem)]">
      <div data-built-cover data-tone="dark" aria-hidden className="absolute inset-0 bg-coal" />
      <div className="relative grid items-end gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)]">
        <div data-built-copy>
          <p className="ed-mono text-bone/55">Built in Nelsonville</p>
          <h2 id="built-title" className="ed-title mt-6 text-[clamp(3rem,6.4vw,6.5rem)]">
            Every trade,<br /><span className="ed-serif italic text-red">one</span> crew.
          </h2>
          <p className="ed-serif mt-6 max-w-[28ch] text-[clamp(1.4rem,2vw,1.9rem)] text-bone/75">Framing, wiring, plumbing, HVAC, drywall, floors, decks and gutters, drawn up and built by the same family.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={estimateAnchor} data-estimate-open className="btn-primary">Contact us<Arrow /></a>
            <a href={site.phoneHref} className="btn-ghost">Call {site.phone}</a>
          </div>
        </div>
        <div data-lineart className="w-full">
          <LineArtHouse caption="From the frame to the finish" />
        </div>
      </div>
      <dl data-built-copy className="relative mt-16 grid grid-cols-2 overflow-hidden lg:mt-[6vh] rounded-[1.25rem] border border-bone/15 bg-soot/40 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col border-b border-l border-bone/10 p-[clamp(1.25rem,2.4vw,2rem)] lg:border-b-0">
            <dd className="ed-title text-[clamp(3.5rem,7vw,7rem)] leading-none">
              <span data-count={Number(stat.value)}>{stat.value}</span>
            </dd>
            <dt className="ed-mono mt-4 text-bone/55">{stat.label}</dt>
          </div>
        ))}
      </dl>
      </div>
    </section>
  );
}

/* ============================================== 7 · projects card stack */
function Projects() {
  return (
    <section id="projects" data-tone="dark" aria-labelledby="projects-title" className="relative bg-coal px-[clamp(1rem,2.4vw,2rem)] pb-[12vh] pt-[clamp(6rem,14vh,9rem)] lg:pl-[calc(var(--ed-rail)+1.5rem)]">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="ed-mono text-bone/55">Chapter {closingNumerals.projects} · Projects</p>
          <h2 id="projects-title" className="ed-title mt-5 text-[clamp(3.4rem,8vw,8.5rem)]">Work we can <span className="ed-serif italic text-red">show</span> you.</h2>
        </div>
        <div className="max-w-[26ch]">
          <p className="ed-serif text-[1.5rem] text-bone/70">Photographed on our own job sites around Southeast Ohio. Pick a card to open the job.</p>
          <a href={estimateAnchor} data-estimate-open className="btn-primary mt-6">Start your project<Arrow /></a>
        </div>
      </div>
      {/* Shopify's card pile: hover lifts a card, a click brings it forward */}
      <ProjectPile />
    </section>
  );
}

/* ================================================ 9 · service area map */
/** The towns on a real map (after the A2Z Mowing site): copy on one side, the map on the other. */
function ServiceArea() {
  return (
    <section id="area" data-tone="light" aria-labelledby="area-title" className="relative z-10 -mt-[2.5rem] rounded-t-[2.5rem] bg-bone px-[clamp(1.25rem,3vw,2.5rem)] py-[clamp(6rem,16vh,10rem)] text-ink lg:pl-[calc(var(--ed-rail)+2rem)]">
      <div className="grid items-center gap-12 min-[1400px]:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] min-[1400px]:gap-14">
        <div>
          <p className="ed-mono text-ink/55">Chapter {closingNumerals.area} · Service area</p>
          <h2 id="area-title" className="ed-title mt-6 max-w-[16ch] text-[clamp(3rem,6.6vw,6rem)] min-[1400px]:text-[clamp(4rem,4.7vw,6rem)]">
            Based in Nelsonville. <span className="ed-serif italic text-red">Building</span> across Southeast Ohio.
          </h2>
          <p className="ed-serif mt-8 max-w-[32ch] text-[clamp(1.4rem,2vw,1.8rem)] text-ink/75">
            We work out of {site.address.city} and cover {otherTowns.slice(0, -1).join(", ")} and {otherTowns[otherTowns.length - 1]}. Not sure if you&apos;re in range? Call or text.
          </p>
          <div className="on-bone mt-8 flex flex-wrap items-center gap-2">
            <a href={site.phoneHref} className="btn-primary">Call {site.phone}<Arrow /></a>
            <a href={site.smsHref} className="btn-ghost">Text us</a>
          </div>
        </div>
        <ServiceMap className="h-[26rem] md:h-[38rem] min-[1400px]:h-[clamp(36rem,80svh,48rem)]" />
      </div>
    </section>
  );
}
const otherTowns = serviceArea.map((t) => t.town).filter((town) => town !== site.address.city);

function Footer() {
  return (
    <footer data-tone="dark" className="sticky bottom-0 z-0 overflow-hidden bg-ink px-[clamp(1.25rem,3vw,2.5rem)] pb-6 pt-20 text-bone lg:pl-[calc(var(--ed-rail)+2rem)]">
      <div data-foot>
      <p className="ed-mono text-bone/50">Call or text · One crew answers</p>
      <a href={site.phoneHref} className="ed-title mt-4 block whitespace-nowrap text-[clamp(3.4rem,11vw,12rem)] leading-[0.86] transition-colors hover:text-red">{site.phone}</a>
      <div className="mt-14 grid gap-10 sm:grid-cols-3">
        <div>
          <p className="text-[0.9rem] font-semibold">{site.legalName}</p>
          <p className="ed-serif mt-2 text-[1.25rem] leading-[1.15] text-bone/75">{site.address.street}<br />{site.address.city}, {site.address.region} {site.address.zip}</p>
        </div>
        <div className="flex flex-col gap-1 text-[0.95rem]">
          <a href={site.phoneHref} className="hover:text-red">{site.phone}</a>
          <a href={site.smsHref} className="hover:text-red">Text us</a>
          <a href={`mailto:${site.email}`} className="hover:text-red">Email</a>
          <a href={site.social.facebook} target="_blank" rel="noopener" className="hover:text-red">Facebook ↗</a>
        </div>
        <a href={site.sister.href} target="_blank" rel="noopener" className="ed-serif text-[1.55rem] leading-[1.1] hover:text-red">Need mowing or snow plowing? Same family: {site.sister.name} ↗</a>
      </div>
      <nav aria-label="Pages" className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-[0.95rem]">
        {pageLinks.map((link) => <a key={link.href} href={link.href} className="hover:text-red">{link.label}</a>)}
      </nav>
      <Logo variant="dark" alt="" sizes="(min-width:768px) 420px, 70vw" className="mt-14 h-auto w-[min(70vw,26rem)]" />
      <div className="mt-6 flex flex-wrap justify-between gap-3 text-[0.75rem] text-bone/55">
        <span>© 2026 {site.legalName} · Est. {site.established}. All rights reserved.</span>
        <span className="flex gap-5">
          <a href={site.links.privacy} className="hover:text-bone">Privacy Policy</a>
          <a href={site.links.terms} className="hover:text-bone">Terms &amp; Conditions</a>
          <span>Dev. by Bytes Platform</span>
        </span>
      </div>
      </div>
    </footer>
  );
}

/* ============================================================== the page */
export default function EditionExperience() {
  const root = useRef<HTMLDivElement>(null);
  /** hero etch progress 0..1, read by the GLSL canvas each frame */
  const etch = useRef(0);
  const [active, setActive] = useState("top");
  const tradeTween = useRef<gsap.core.Tween | null>(null);

  const jumpToTrade = (index: number) => {
    const st = tradeTween.current?.scrollTrigger;
    const trades = document.querySelector<HTMLElement>("[data-trades]");
    if (st) window.scrollTo({ top: st.start + (st.end - st.start) * (index / (chapters.length - 1)), behavior: "smooth" });
    else trades?.querySelectorAll<HTMLElement>("[data-trade]")[index]?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = prefersReducedMotion();
    const release = mountScroll({ smooth: !reduced });
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      /* 1 · gable hero ---------------------------------------------------- */
      const gable = el.querySelector<HTMLElement>("[data-gable]")!;
      const gablePhoto = el.querySelector<HTMLElement>("[data-gable-photo]")!;
      const gableLogo = el.querySelector<HTMLElement>("[data-gable-logo]")!;
      const gableLine = el.querySelector<SVGElement>("[data-gable-line]")!;
      const sides = el.querySelectorAll<HTMLElement>("[data-side]");
      const cue = el.querySelector<HTMLElement>("[data-intro-cue]")!;
      const title = el.querySelector<HTMLElement>("[data-title]")!;
      const titleLines = el.querySelectorAll<HTMLElement>("[data-title-line]");
      const script = el.querySelector<SVGElement>("[data-title-script]")!;
      const split = el.querySelector<HTMLElement>("[data-title-split]")!;
      const box = el.querySelector<HTMLElement>("[data-index-box]")!;
      const spark = el.querySelector<HTMLElement>("[data-spark]")!;
      const props = el.querySelector<HTMLElement>("[data-props]")!;
      const hero = { p: 0 };
      const drawHero = (p: number) => {
        hero.p = p;
        const g = reduced ? 1 : gsap.parseEase("power2.inOut")(seg(p, 0, 0.32));
        const pts = [
          [50, lerp(24, 0, g)],
          [lerp(63, 100, g), lerp(40, 0, g)],
          [lerp(63, 100, g), lerp(78, 100, g)],
          [lerp(37, 0, g), lerp(78, 100, g)],
          [lerp(37, 0, g), lerp(40, 0, g)],
        ];
        gable.style.clipPath = `polygon(${pts.map(([x, y]) => `${x}% ${y}%`).join(",")})`;
        gablePhoto.style.transform = `scale(${lerp(1.18, 1, g)})`;
        gableLine.style.opacity = String(1 - g * 1.6);
        gableLogo.style.opacity = String(clamp(1 - g * 1.8));
        // the classes centre them (translate); the scrub adds its own transform
        sides[0].style.transform = `translateX(${-g * 30}vw)`;
        sides[1].style.transform = `translateX(${g * 30}vw)`;
        sides.forEach((s) => (s.style.opacity = String(1 - g)));
        cue.style.opacity = String(1 - g * 3);
        // the title rises in, then lifts away as the photo etches
        const tin = reduced ? 1 : seg(p, 0.22, 0.42);
        const tout = reduced ? 0 : seg(p, 0.6, 0.74);
        title.style.opacity = String(Math.min(1, tin * 1.4) * (1 - tout));
        title.style.transform = `translateY(${-tout * 12}vh)`;
        titleLines.forEach((line, i) => (line.style.transform = `translateY(${(1 - gsap.parseEase("expo.out")(seg(tin, i * 0.15, 0.85 + i * 0.15))) * 105}%)`));
        script.style.opacity = String(seg(tin, 0.45, 1));
        script.style.transform = `translateY(${(1 - seg(tin, 0.45, 1)) * 30}px)`;
        split.style.opacity = String(seg(tin, 0.6, 1));
        // etch, then Shopify's index box
        etch.current = reduced ? 0 : seg(p, 0.58, 0.85);
        // the props lose their colour with the photo: line work is what's left
        props.style.setProperty("--ed-fill", String(1 - etch.current * 0.92));
        // a spark at the peak as the title lands, gone when the etch takes over
        const sp = reduced ? 0 : Math.sin(Math.PI * seg(p, 0.3, 0.66));
        spark.style.opacity = String(sp * 0.9);
        spark.style.transform = `translate(-50%,-50%) scale(${0.4 + sp * 0.8})`;
        const b = reduced ? 1 : seg(p, 0.78, 0.92);
        box.style.opacity = String(b);
        box.style.transform = `translateY(${(1 - b) * 40}px)`;
        box.style.pointerEvents = b > 0.5 ? "auto" : "none";
      };
      drawHero(0);

      /* 1b · hero layers: each on its own depth (pointer, scroll, entrance) */
      const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-layer]")).map((node) => {
        const [fx, fy] = (node.dataset.from ?? "0,0").split(",").map(Number);
        return { node, depth: Number(node.dataset.depth ?? 1), fx, fy, enter: { v: reduced ? 1 : 0 } };
      });
      const bpPaths = el.querySelectorAll<SVGElement>("[data-bp]");
      const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
      const onPointer = (e: PointerEvent) => {
        pointer.tx = e.clientX / window.innerWidth - 0.5;
        pointer.ty = e.clientY / window.innerHeight - 0.5;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });
      const placeLayers = () => {
        pointer.x += (pointer.tx - pointer.x) * 0.06;
        pointer.y += (pointer.ty - pointer.y) * 0.06;
        const p = hero.p;
        const open = reduced ? 1 : gsap.parseEase("power2.inOut")(seg(p, 0, 0.32));
        const leave = seg(p, 0.8, 1);
        for (const { node, depth, fx, fy, enter } of layers) {
          const e = enter.v;
          // flies in from its side; spreads out as the gable opens; rises at its own speed
          const x = (1 - e) * fx * 55 + fx * open * 5 + fx * leave * 18 - pointer.x * depth * 3.2;
          const y = (1 - e) * fy * 40 - p * depth * 22 - pointer.y * depth * 2.4;
          const r = (1 - e) * fx * 40 + pointer.x * depth * 6;
          node.style.transform = `translate3d(${x}vw,${y}vh,0) rotate(${r}deg) scale(${1 + open * 0.12 * depth})`;
          node.style.opacity = String(Math.min(1, e * 1.5) * (1 - leave * 0.85));
        }
        if (!document.hidden) rafId = requestAnimationFrame(placeLayers);
      };
      let rafId = requestAnimationFrame(placeLayers);
      const onVis = () => { cancelAnimationFrame(rafId); rafId = requestAnimationFrame(placeLayers); };
      document.addEventListener("visibilitychange", onVis);

      // the reveal: drafting lines draw on black, then the layers arrive one by one
      gsap.set(bpPaths, { strokeDasharray: 1, strokeDashoffset: reduced ? 0 : 1 });
      const reveal = () => {
        if (reduced) return;
        gsap.to(bpPaths, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut", stagger: 0.07 });
        layers.forEach(({ enter }, i) => gsap.to(enter, { v: 1, duration: 1.6, ease: "expo.out", delay: 0.5 + i * 0.09 }));
      };
      if ((window as Window & { __a2zRevealed?: boolean }).__a2zRevealed) reveal();
      else window.addEventListener("a2z:reveal", reveal, { once: true });
      cleanups.push(() => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("pointermove", onPointer);
        window.removeEventListener("a2z:reveal", reveal);
        document.removeEventListener("visibilitychange", onVis);
      });

      ScrollTrigger.create({ trigger: "[data-hero]", start: "top top", end: "bottom bottom", onUpdate: (self) => drawHero(self.progress) });

      if (reduced) return;

      /* 2 · manifesto words light up ------------------------------------- */
      gsap.timeline({ scrollTrigger: { trigger: "[data-manifesto]", start: "top top", end: "bottom 200%", scrub: 0.6 } })
        .to("[data-mword]", { opacity: 1, stagger: 0.12, ease: "none" })
        .to("[data-mtext]", { opacity: 1, duration: 0.6 }, ">-0.2")
        .fromTo("[data-manifesto-photo]", { scale: 1.25 }, { scale: 1, ease: "none", duration: 1.6 }, 0);

      /* 3 · the dome rises over the pinned manifesto, which sinks back ----- */
      gsap.fromTo("[data-manifesto-frame]", { scale: 1, filter: "brightness(1)" }, {
        scale: 0.92, filter: "brightness(0.45)", ease: "none",
        scrollTrigger: { trigger: "[data-dome]", start: "top bottom", end: "top top", scrub: true },
      });

      /* 3b · dome flattens into the trades panel ------------------------- */
      gsap.fromTo("[data-dome-panel]", { width: "72%", borderTopLeftRadius: "50% 32%", borderTopRightRadius: "50% 32%" }, {
        width: "100%", borderTopLeftRadius: "0% 0%", borderTopRightRadius: "0% 0%", ease: "none",
        scrollTrigger: { trigger: "[data-dome]", start: "top 85%", end: "top -10%", scrub: true },
      });
      gsap.fromTo("[data-dome-line]", { yPercent: 110 }, { yPercent: 0, stagger: 0.15, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: "[data-dome-line]", start: "top 85%", toggleActions: "play none none reverse" } });

      /* 4 · trades: vertical scroll drives the strip sideways ------------- */
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const track = el.querySelector<HTMLElement>("[data-trades-track]")!;
        const clip = el.querySelector<HTMLElement>("[data-trades-clip]")!;
        const distance = () => track.scrollWidth - clip.clientWidth;
        const count = el.querySelector<HTMLElement>("[data-trades-count]")!;
        const romans = chapters.map((c) => c.numeral);
        const pin = el.querySelector<HTMLElement>("[data-trades-pin]")!;
        const opener = el.querySelector<HTMLElement>("[data-trades-open]");
        const lastBox = el.querySelector<HTMLElement>("[data-trade]:last-child [data-trade-photo]");
        // the last trade's photo box grows into the full screen as the strip lands
        // after the strip lands, Remodels holds for a beat, then its box opens slowly
        const HOLD = () => window.innerHeight * 0.6;
        let opened = false;
        const OPEN = () => window.innerHeight * 1.5;
        const openLast = (k: number) => {
          if (!lastBox || !opener) return;
          const e = gsap.parseEase("power2.inOut")(k);
          if (e <= 0) { opener.style.opacity = "0"; lastBox.style.visibility = ""; return; }
          // the photo itself grows: from the trade's box, exactly, to the whole screen
          const p = pin.getBoundingClientRect();
          const b = lastBox.getBoundingClientRect();
          const lerp = (from: number, to: number) => from + (to - from) * e;
          opener.style.left = `${lerp(b.left - p.left, 0)}px`;
          opener.style.top = `${lerp(b.top - p.top, 0)}px`;
          opener.style.width = `${lerp(b.width, p.width)}px`;
          opener.style.height = `${lerp(b.height, p.height)}px`;
          opener.style.borderRadius = `${lerp(24, 0)}px`;
          opener.style.opacity = "1";
          lastBox.style.visibility = "hidden";
        };
        // one pin for the whole run: the strip, the hold, and the opening
        const pinST = ScrollTrigger.create({ trigger: pin, pin: true, start: "top top", end: () => `+=${distance() + HOLD() + OPEN()}`, invalidateOnRefresh: true });
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: "[data-trades-pin]",
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const i = Math.round(self.progress * (chapters.length - 1));
              count.textContent = romans[i];
              if (!opened) setActive(chapters[i].id);
            },
          },
        });
        tradeTween.current = tween;
        ScrollTrigger.create({
          // absolute scroll positions off the pin: a pinned trigger can't measure itself
          start: () => pinST.start + distance() + HOLD(), end: () => pinST.start + distance() + HOLD() + OPEN(), invalidateOnRefresh: true,
          onUpdate: (self) => {
            openLast(self.progress);
            opened = self.progress > 0;
            // once the last trade's photo starts opening out, no trade is "current" any more
            setActive(self.progress > 0 ? "" : chapters[chapters.length - 1].id);
          },
          onRefresh: (self) => openLast(self.progress),
        });
        // when the reader stops inside the strip, it settles on the nearest trade,
        // so a panel always rests whole and centred, never cut by the edge
        const snapTrades = () => {
          if (isProgrammaticScroll()) return;
          const d = distance(), y = window.scrollY, s = pinST.start;
          if (d <= 0 || y <= s + 2 || y >= s + d - 2) return;
          const step = d / (chapters.length - 1);
          const target = s + Math.round((y - s) / step) * step;
          if (Math.abs(target - y) > 2) glideTo(target, 0.55);
        };
        ScrollTrigger.addEventListener("scrollEnd", snapTrades);
        gsap.to("[data-trades-bar]", { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-trades-pin]", start: "top top", end: () => `+=${distance()}`, scrub: true } });
        gsap.utils.toArray<HTMLElement>("[data-trade]").forEach((panel) => {
          const photo = panel.querySelector("[data-trade-photo]");
          const img = panel.querySelector("[data-trade-img]");
          const titleEl = panel.querySelector("[data-trade-title]");
          const card = panel.querySelector("[data-trade-card]");
          const st = { trigger: panel, containerAnimation: tween, start: "left 85%", end: "left 15%", scrub: true };
          gsap.fromTo(photo, { clipPath: "inset(12% 30% 12% 0% round 1.5rem)" }, { clipPath: "inset(0% 0% 0% 0% round 1.5rem)", ease: "none", scrollTrigger: st });
          if (img) gsap.fromTo(img, { scale: 1.3, xPercent: 6 }, { scale: 1.05, xPercent: -4, ease: "none", scrollTrigger: { ...st, end: "right left" } });
          gsap.fromTo(titleEl, { xPercent: 18 }, { xPercent: -6, ease: "none", scrollTrigger: { ...st, end: "right left" } });
          gsap.fromTo(card, { y: 80, rotate: -4, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, ease: "none", scrollTrigger: { ...st, start: "left 70%", end: "left 30%" } });
        });
        return () => { ScrollTrigger.removeEventListener("scrollEnd", snapTrades); tradeTween.current = null; };
      });
      mm.add("(max-width: 767px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-trade]").forEach((panel) => {
          gsap.fromTo(panel.querySelector("[data-trade-photo]"), { clipPath: "inset(10% 10% 10% 10% round 1.5rem)" }, { clipPath: "inset(0% 0% 0% 0% round 1.5rem)", ease: "none", scrollTrigger: { trigger: panel, start: "top 80%", end: "top 30%", scrub: true } });
        });
      });

      /* 5 · line art draws, stats count ---------------------------------- */
      const strokes = gsap.utils.toArray<SVGElement>("[data-lineart] [data-draw]");
      gsap.set(strokes, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set("[data-lineart] [data-draw-photo]", { opacity: 0 });
      gsap.timeline({ scrollTrigger: { trigger: "[data-built]", start: "top 85%", end: "top 5%", scrub: 0.6 } })
        .to(strokes, { strokeDashoffset: 0, stagger: 0.02, ease: "none" })
        .to("[data-lineart] [data-draw-photo]", { opacity: 1, duration: 0.3 }, ">-0.1");
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((node) => {
        const target = Number(node.dataset.count);
        const counter = { n: 0 };
        gsap.to(counter, { n: target, duration: 1.8, ease: "power3.out", scrollTrigger: { trigger: node, start: "top 90%", toggleActions: "play none none reverse" }, onUpdate: () => { node.textContent = String(Math.round(counter.n)).padStart(2, "0"); } });
      });

      /* 5b · lg+: push into the window; the framing bays wait behind it ---- */
      const pushMedia = gsap.matchMedia();
      pushMedia.add("(min-width: 1024px)", () => {
        const frame = el.querySelector<HTMLElement>("[data-built-frame]");
        const cover = el.querySelector<HTMLElement>("[data-built-cover]");
        const win = el.querySelector<SVGGraphicsElement>("[data-lineart] [data-window]");
        const photo = el.querySelector<SVGGElement>("[data-lineart] [data-zoom-photo]");
        const copies = el.querySelectorAll<HTMLElement>("[data-built-copy]");
        const panes = photo ? photo.querySelectorAll<SVGRectElement>("[data-pane]") : [];
        const seam = photo?.querySelector<SVGPathElement>("[data-pane-seam]");
        if (!frame || !cover || !win || !photo) return;
        let box = { cx: 0, cy: 0, s: 1 };
        const measure = () => {
          const prev = frame.style.transform;
          frame.style.transform = "none";
          const f = frame.getBoundingClientRect();
          const w = win.getBoundingClientRect();
          frame.style.transform = prev;
          // the hole sits just inside the red window frame
          const inset = 3;
          const hx = w.left - f.left + inset, hy = w.top - f.top + inset, hw = w.width - inset * 2, hh = w.height - inset * 2;
          // a coal sheet with the window cut out of it (even-odd clip, no mask layer)
          cover.style.clipPath = `path(evenodd, "M0 0H${f.width}V${f.height}H0Z M${hx} ${hy}h${hw}v${hh}h${-hw}Z")`;
          box = { cx: hx + hw / 2, cy: hy + hh / 2, s: Math.max(f.width / hw, f.height / hh) * 1.08 };
          frame.style.transformOrigin = `${box.cx}px ${box.cy}px`;
        };
        measure();
        const push = (p: number) => {
          const q = gsap.parseEase("power2.inOut")(seg(p, 0.22, 0.86));
          const dx = (frame.offsetWidth / 2 - box.cx) * q, dy = (window.innerHeight / 2 - box.cy) * q;
          frame.style.transform = `translate(${dx}px,${dy}px) scale(${Math.pow(box.s, q)})`;
          // the black panes slide apart from the middle, then fade out
          const open = gsap.parseEase("power2.inOut")(seg(p, 0.14, 0.4));
          panes.forEach((pane) => pane.setAttribute("transform", `translate(${(pane.dataset.pane === "left" ? -1 : 1) * 78 * open} 0)`));
          if (seam) seam.style.opacity = String(1 - seg(p, 0.14, 0.2));
          photo.style.opacity = String(1 - seg(p, 0.24, 0.46));
          copies.forEach((node) => (node.style.opacity = String(1 - seg(p, 0.26, 0.5))));
          frame.style.visibility = p > 0.97 ? "hidden" : "visible";
        };
        const st = ScrollTrigger.create({ trigger: "[data-built]", start: "top top", end: "bottom bottom", onUpdate: (self) => push(self.progress), onRefresh: (self) => { measure(); push(self.progress); } });
        push(st.progress);
        return () => {
          frame.style.transform = frame.style.visibility = frame.style.transformOrigin = "";
          cover.removeAttribute("style");
          photo.style.opacity = "";
          panes.forEach((pane) => pane.removeAttribute("transform"));
          if (seam) seam.style.opacity = "";
          copies.forEach((node) => (node.style.opacity = ""));
        };
      });
      cleanups.push(() => pushMedia.revert());

      /* 6b · out of the frame's floor: the projects rise in --------------- */
      gsap.fromTo("#projects > div:first-child", { opacity: 0, y: 80 }, { opacity: 1, y: 0, ease: "none", scrollTrigger: { trigger: "#projects", start: "top 95%", end: "top 35%", scrub: true } });

      /* 10b · the service-area sheet slides up; the comparison sinks back -- */
      gsap.fromTo("[data-compare-wrap] > *", { scale: 1, opacity: 1 }, {
        scale: 0.95, opacity: 0.35, ease: "none", transformOrigin: "50% 100%",
        scrollTrigger: { trigger: "#area", start: "top bottom", end: "top 25%", scrub: true },
      });

      /* 11 · the footer comes up from under the closing panel ------------- */
      const foot = el.querySelector<HTMLElement>("[data-foot]");
      if (foot) gsap.fromTo(foot, { scale: 0.92, yPercent: 8, opacity: 0.3 }, {
        scale: 1, yPercent: 0, opacity: 1, ease: "none",
        scrollTrigger: { trigger: "[data-curtain]", start: "bottom bottom", end: () => `+=${foot.parentElement?.offsetHeight ?? 600}`, scrub: true },
      });

      /* 12 · ERA's title flip: letters turn up into place, one by one ------- */
      const flip = (heading: HTMLElement) => {
        heading.setAttribute("aria-label", heading.textContent?.replace(/\s+/g, " ").trim() ?? "");
        const chars: HTMLElement[] = [];
        const walk = (node: Node) => {
          if (node.nodeType === Node.TEXT_NODE) {
            const frag = document.createDocumentFragment();
            (node.textContent ?? "").split(/(\s+)/).forEach((part) => {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.append(part); return; }
              const word = document.createElement("span");
              word.style.cssText = "display:inline-block;white-space:nowrap";
              word.setAttribute("aria-hidden", "true");
              for (const ch of part) {
                const c = document.createElement("span");
                c.textContent = ch;
                c.style.display = "inline-block";
                word.append(c);
                chars.push(c);
              }
              frag.append(word);
            });
            node.parentNode?.replaceChild(frag, node);
          } else node.childNodes.forEach(walk);
        };
        Array.from(heading.childNodes).forEach(walk);
        heading.style.perspective = "900px";
        gsap.fromTo(chars, { rotateX: -100, yPercent: 35, opacity: 0, transformOrigin: "50% 50% -0.35em" }, {
          rotateX: 0, yPercent: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.022,
          scrollTrigger: { trigger: heading, start: "top 85%", toggleActions: "play none none reverse" },
        });
      };
      ["#projects-title", "#area-title", "#compare-heading", "#closing-heading", "#built-title"].forEach((sel) => {
        const h = el.querySelector<HTMLElement>(sel);
        if (h) flip(h);
      });

      /* 7 · project cards settle under the next one ---------------------- */
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        gsap.to(card.querySelector("[data-stack-inner]"), { scale: 0.92, filter: "brightness(0.55)", ease: "none", scrollTrigger: { trigger: next, start: "top 70%", end: "top 12%", scrub: true } });
      });

      /* 9 · the map opens out, the towns pop ------------------------------ */
      const map = el.querySelector<HTMLElement>("[data-map]");
      if (map) {
        // one slide-and-fade, not scrubbed: a clip-path or scale tied to the scroll makes the
        // browser redraw the filtered Google map on every frame, which stutters on busy machines
        gsap.fromTo(map, { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, ease: "power3.out", force3D: true, clearProps: "transform,willChange", scrollTrigger: { trigger: map, start: "top 92%", once: true } });
        gsap.from(map.querySelectorAll("[data-spot]"), { scale: 0, autoAlpha: 0, stagger: 0.07, duration: 0.9, ease: "back.out(2.4)", scrollTrigger: { trigger: map, start: "center 75%" } });
      }
    }, el);

    // rail: active chapter + ink tone under the rail and the top bar
    const vertical = ["top", "projects", "area", "estimate"];
    let raf = 0;
    const check = () => {
      raf = 0;
      const trades = el.querySelector<HTMLElement>("[data-trades]");
      const tr = trades?.getBoundingClientRect();
      const inTrades = tr && tr.top <= window.innerHeight * 0.45 && tr.bottom > window.innerHeight * 0.45;
      if (!inTrades) {
        let current = "top";
        for (const id of vertical) {
          const node = document.getElementById(id);
          if (node && node.getBoundingClientRect().top <= window.innerHeight * 0.45) current = id;
        }
        // past the trades but not yet at the projects: no tab lit
        if (current === "top" && tr && tr.bottom <= window.innerHeight * 0.45) current = "";
        setActive(current);
      } else if (window.innerWidth < 768 && trades) {
        let current = chapters[0].id;
        trades.querySelectorAll<HTMLElement>("[data-trade]").forEach((panel) => { if (panel.getBoundingClientRect().top <= window.innerHeight * 0.45) current = panel.id; });
        setActive(current);
      }
      const hero = el.querySelector<HTMLElement>("[data-hero]");
      const rail = el.querySelector<HTMLElement>("[data-ed-rail]");
      // the rail steps aside while the dome's arch sweeps across it
      const domeTop = el.querySelector<HTMLElement>("[data-dome]")?.getBoundingClientRect().top ?? -1e9;
      const rising = domeTop < window.innerHeight && domeTop > -window.innerHeight * 0.1;
      if (hero && rail) rail.style.opacity = hero.getBoundingClientRect().bottom < window.innerHeight * 0.35 && !rising ? "1" : "0";
      // every rail / top-bar part reads the surface under its own centre
      el.querySelectorAll<HTMLElement>("[data-probe]").forEach((part) => {
        const box = part.getBoundingClientRect();
        if (!box.width) return;
        const under = document
          .elementsFromPoint(box.left + Math.min(box.width / 2, 40), box.top + box.height / 2)
          .find((n) => !n.closest("[data-ed-rail], [data-ed-top]"))
          ?.closest<HTMLElement>("[data-tone]");
        part.dataset.tone = under?.dataset.tone === "light" ? "light" : "dark";
      });
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // images and fonts change heights: re-measure the pins once they settle
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    void document.fonts?.ready.then(refresh);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
      release();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", refresh);
    };
  }, []);

  return (
    <div ref={root} className="edition">
      <HomeLoader />
      <EstimateSheet />
      <TopBar />
      <Rail active={active} onTrade={jumpToTrade} />
      <Hero progress={etch} />
      <ManifestoScrub />
      <Dome />
      <Trades />
      {OPEN_PHOTO && <SplitSeam src={OPEN_PHOTO} kicker="Gut · rebuild · finish" line="Opened up, start to finish." />}
      <BuiltHere />
      <div data-tone="dark" className="relative bg-coal lg:-mt-[250svh] lg:pl-[var(--ed-rail)]"><FramingGrid className="relative mt-[clamp(6rem,14vh,10rem)] h-[260svh] lg:mt-0 lg:h-[420svh]" /></div>
      <Projects />
      <div data-tone="dark" data-compare-wrap className="bg-coal pb-[clamp(6rem,14vh,9rem)] lg:pl-[var(--ed-rail)]">
        <Ticker />
        <Comparison />
      </div>
      <ServiceArea />
      {/* "LET'S BUILD" is cut out of a coal sheet with the job-site film playing
          behind it; the camera pushes through the letters and the estimate
          section opens on that film */}
      <div data-film className="relative bg-coal">
        <FilmBackdrop />
        <WordWindow word="Let's build" kicker="Next · Contact us" />
        <div data-tone="dark" className="relative -mt-[40svh] pb-[clamp(5rem,12vh,8rem)] lg:pl-[var(--ed-rail)]"><Contact /></div>
      </div>
      <div data-tone="dark" className="bg-coal lg:pl-[var(--ed-rail)]">
        <Faq />
      </div>
      {/* ERA's curtain: the closing panel lifts off a footer that waits underneath */}
      <div className="relative">
        <div data-tone="dark" data-curtain className="relative z-10 bg-coal pb-[clamp(6px,0.7vw,10px)] lg:pl-[var(--ed-rail)]"><Closing /></div>
        <Footer />
      </div>
    </div>
  );
}
