import Image from "next/image";
import { closing, comparison, intro, manifesto, ticker } from "@/data/content";
import { estimateAnchor, site } from "@/data/site";
import Head from "./Head";
import Reveal from "./Reveal";

const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden className="fill-none stroke-current" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3.2 12.8 12.8 3.2m0 0H5.4m7.4 0v7.4" />
  </svg>
);

/** "[word]" in a line renders that word in red. */
function Accent({ line }: { line: string }) {
  const parts = line.split(/\[(.+?)\]/);
  return <>{parts.map((part, i) => (i % 2 ? <span key={i} className="text-red">{part}</span> : part))}</>;
}

/** Canal Street: NO SUBS. NO RUNAROUND. JUST THE CREW THAT SHOWS UP. */
export function Manifesto() {
  return (
    <Reveal id="manifesto" label="manifesto-heading" className="px-[clamp(6px,0.7vw,10px)] pt-[clamp(6px,0.7vw,10px)]">
      <div className="relative isolate flex min-h-[92svh] flex-col justify-end overflow-hidden rounded-[var(--bp-panel)] px-[var(--bp-gut)] pb-[clamp(3rem,8vh,6rem)] pt-32">
        <Image src={manifesto.image.src} alt={manifesto.image.alt} fill sizes="100vw" className="-z-10 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(20_16_17/0.95)_10%,rgb(20_16_17/0.6)_55%,rgb(20_16_17/0.35))]" />
        <p data-reveal className="label-mono text-bone/70">{manifesto.kicker}</p>
        <h2 id="manifesto-heading" className="statement mt-5 text-[clamp(3.6rem,9.5vw,9.5rem)] text-bone">
          {manifesto.lines.map((line) => (
            <span key={line} data-reveal className="block"><Accent line={line} /></span>
          ))}
        </h2>
        <p data-reveal className="mt-8 max-w-[44ch] text-[clamp(1rem,1.2vw,1.2rem)] leading-[1.55] text-bone/80">{manifesto.text}</p>
      </div>
    </Reveal>
  );
}

/** Canal Street intro panel: a bone panel, one sentence with a marker, stacked photo cards. */
export function Intro() {
  return (
    <Reveal id="about" label="intro-heading" className="px-[clamp(6px,0.7vw,10px)] pt-[clamp(6rem,14vh,10rem)]">
      <div data-surface="light" className="on-bone grid gap-12 rounded-[var(--bp-panel)] bg-bone px-[var(--bp-gut)] py-[clamp(4rem,10vh,8rem)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-center">
        <div>
          <p className="eyebrow-pill">About A2Z</p>
          <h2 id="intro-heading" data-reveal className="mt-8 max-w-[24ch] text-[clamp(1.9rem,3.4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-ink">
            {intro.before}<span className="marker">{intro.mark}</span>{intro.after}
          </h2>
          <div data-reveal className="mt-10 flex flex-wrap gap-2">
            <a href={estimateAnchor} className="btn-primary">{intro.ctaPrimary}<Arrow /></a>
            <a href="#projects" className="btn-ghost">{intro.ctaSecondary}</a>
          </div>
        </div>
        <ul className="grid grid-cols-3 gap-3 lg:grid-cols-[1fr_1fr] lg:gap-4">
          {intro.cards.map((card, i) => (
            <li
              key={card.label}
              data-reveal
              className={`relative overflow-hidden rounded-[var(--bp-card)] bg-ink text-bone shadow-[0_20px_50px_rgb(0_0_0/0.18)] ${i === 0 ? "lg:row-span-2" : ""}`}
            >
              <div className={`relative ${i === 0 ? "aspect-[3/4] lg:aspect-auto lg:h-full" : "aspect-[3/4] lg:aspect-[4/3]"}`}>
                <Image src={card.image.src} alt={card.image.alt} fill sizes="(min-width:1024px) 25vw, 33vw" className="object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(18_14_15/0.85),transparent_55%)]" />
                <span className="absolute left-3 top-3 rounded-full bg-ink/60 px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] backdrop-blur">{card.label}</span>
                <p className="absolute inset-x-3 bottom-3 hidden text-[0.85rem] leading-[1.35] sm:block">{card.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

/** Canal Street ticker. Two copies, so the CSS loop is seamless. */
export function Ticker() {
  const run = [...ticker, ...ticker];
  return (
    <div aria-hidden className="ticker mt-[clamp(6rem,14vh,10rem)] overflow-hidden border-y border-[var(--bp-hairline)] py-[clamp(1rem,2vw,1.6rem)]">
      <div className="ticker-track flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {run.map((word, i) => (
              <span key={`${copy}-${i}`} className="statement flex items-center whitespace-nowrap text-[clamp(2.6rem,6vw,6rem)] text-bone">
                {word}
                <span className="mx-[0.35em] text-red">→</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Canal Street comparison table: one crew vs. five subs. */
export function Comparison() {
  return (
    <Reveal id="compare" label="compare-heading" className="mx-auto max-w-[1800px] px-[var(--bp-gut)] pt-[clamp(6rem,14vh,10rem)]">
      <Head id="compare-heading" eyebrow={comparison.eyebrow} heading={comparison.heading} />
      <div data-reveal className="mt-[clamp(2.5rem,5vw,4rem)] overflow-x-auto" data-lenis-prevent-touch>
        <table className="w-full min-w-[40rem] border-separate border-spacing-0 text-left">
          <thead>
            <tr>
              <th scope="col" className="w-[24%] pb-4" />
              <th scope="col" className="rounded-t-[1.1rem] bg-red px-5 pb-4 pt-5 text-[1.05rem] font-semibold tracking-[-0.02em] text-bone">{comparison.columns[0]}</th>
              <th scope="col" className="px-5 pb-4 pt-5 font-mono text-[0.68rem] font-normal uppercase tracking-[0.16em] text-bone/50">{comparison.columns[1]}</th>
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((row, i) => (
              <tr key={row.label}>
                <th scope="row" className="border-t border-[var(--bp-hairline)] py-5 pr-4 align-top font-mono text-[0.68rem] font-normal uppercase tracking-[0.16em] text-bone/55">{row.label}</th>
                <td className={`border-t border-bone/15 bg-red/90 px-5 py-5 align-top text-[1rem] text-bone ${i === comparison.rows.length - 1 ? "rounded-b-[1.1rem]" : ""}`}>{row.a2z}</td>
                <td className="border-t border-[var(--bp-hairline)] px-5 py-5 align-top text-[1rem] text-bone/55">{row.other}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Reveal>
  );
}

/** Canal Street closing CTA: YOUR PROJECT STARTS WITH ONE CALL. */
export function Closing() {
  return (
    <Reveal id="call" label="closing-heading" className="px-[clamp(6px,0.7vw,10px)] pb-[clamp(6px,0.7vw,10px)] pt-[clamp(6rem,14vh,10rem)]">
      <div className="relative isolate overflow-hidden rounded-[var(--bp-panel)] bg-red px-[var(--bp-gut)] py-[clamp(4rem,12vh,8rem)]">
        <p data-reveal className="label-mono text-bone/80">{closing.kicker}</p>
        <h2 id="closing-heading" className="statement mt-5 text-[clamp(3.6rem,10vw,10rem)] text-bone">
          {closing.lines.map((line) => (
            <span key={line} data-reveal className="block">
              {line.split(/\[(.+?)\]/).map((part, i) => (i % 2 ? <span key={i} className="text-ink">{part}</span> : part))}
            </span>
          ))}
        </h2>
        <div data-reveal className="mt-10 flex flex-wrap gap-2">
          <a href={site.phoneHref} className="btn-primary !bg-ink [&>svg]:!bg-red">Call {site.phone}<Arrow /></a>
          <a href={estimateAnchor} className="btn-ghost">Request an estimate</a>
        </div>
      </div>
    </Reveal>
  );
}
