import { approach, audiences, philosophy, process } from "@/data/content";
import Head from "./Head";
import Reveal from "./Reveal";

const wrap = "mx-auto max-w-[1800px] px-[var(--bp-gut)] pt-[clamp(6rem,14vh,10rem)]";
const two = (n: number) => String(n).padStart(2, "0");

/** 00 — Philosophy: three single-word pillars. */
export function Philosophy() {
  return (
    <Reveal id="philosophy" label="philosophy-heading" className={wrap}>
      <Head id="philosophy-heading" eyebrow={philosophy.eyebrow} heading={philosophy.heading} />
      <ol className="mt-[clamp(3rem,6vw,5rem)] grid gap-y-12 md:grid-cols-3 md:gap-x-[clamp(1.5rem,3vw,3rem)]">
        {philosophy.pillars.map((pillar, i) => (
          <li key={pillar.word} data-reveal className="border-t border-[var(--bp-hairline)] pt-6">
            <span className="label-mono text-red">{two(i)}</span>
            <h3 className="display mt-6 text-[clamp(2.4rem,4.2vw,4.5rem)] text-bone">{pillar.word}</h3>
            <p className="mt-5 max-w-[40ch] text-[clamp(1rem,1.15vw,1.15rem)] leading-[1.55] text-ink-mute">{pillar.text}</p>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

/** 03 — Our Approach: four numbered subsections. */
export function Approach() {
  return (
    <Reveal id="approach" label="approach-heading" className={wrap}>
      <Head id="approach-heading" eyebrow={approach.eyebrow} heading={approach.heading} />
      <div className="mt-[clamp(3rem,6vw,5rem)] grid gap-px overflow-hidden rounded-[clamp(0.75rem,1.5vw,1.25rem)] border border-[var(--bp-hairline)] bg-[var(--bp-hairline)] md:grid-cols-2">
        {approach.items.map((item, i) => (
          <div key={item.title} data-reveal className="bg-coal p-[clamp(1.5rem,3vw,3rem)]">
            <p className="label-mono flex gap-3 text-steel">
              <span className="text-red">{two(i)}</span>
              {item.tag}
            </p>
            <h3 className="display mt-[clamp(2rem,4vw,4rem)] text-[clamp(1.9rem,3vw,3.25rem)] text-bone">{item.title}</h3>
            <p className="mt-4 max-w-[44ch] text-[clamp(1rem,1.1vw,1.1rem)] leading-[1.55] text-ink-mute">{item.text}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

/** 05 — Who We Build For: numbered cards with a Best for line. */
export function Audiences() {
  return (
    <Reveal id="who" label="who-heading" className={wrap}>
      <Head id="who-heading" eyebrow={audiences.eyebrow} heading={audiences.heading} />
      <p data-reveal aria-hidden className="label-mono mt-8 text-steel md:hidden">Scroll →</p>
      <ul
        className="-mx-[var(--bp-gut)] mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--bp-gut)] pb-4 [scrollbar-width:none] md:mx-0 md:mt-[clamp(3rem,6vw,5rem)] md:grid md:grid-cols-2 md:overflow-visible md:px-0 xl:grid-cols-4"
        data-lenis-prevent-touch
      >
        {audiences.items.map((item, i) => (
          <li
            key={item.name}
            data-reveal
            className="flex w-[78vw] max-w-[22rem] shrink-0 snap-start flex-col rounded-[clamp(0.75rem,1.5vw,1.25rem)] border border-[var(--bp-hairline)] bg-soot/60 p-6 md:w-auto md:max-w-none"
          >
            <span className="label-mono text-red">{two(i + 1)}</span>
            <h3 className="display mt-8 text-[clamp(1.8rem,2.4vw,2.5rem)] text-bone">{item.name}</h3>
            <p className="mt-3 text-ink-mute">{item.intro}</p>
            <ul className="mb-8 mt-6 grid gap-2 text-[0.9375rem] text-bone">
              {item.features.map((feature) => (
                <li key={feature} className="flex gap-3 before:mt-[0.6em] before:h-1 before:w-1 before:shrink-0 before:bg-red before:content-['']">
                  {feature}
                </li>
              ))}
            </ul>
            <p className="mt-auto border-t border-[var(--bp-hairline)] pt-5 text-[0.9375rem] text-bone">
              <span className="label-mono mr-2 text-steel">Best for</span>
              {item.bestFor}
            </p>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

/** 06 — Process: sticky stage number left, content right. */
export function Process() {
  return (
    <Reveal id="process" label="process-heading" className={wrap}>
      <Head id="process-heading" eyebrow={process.eyebrow} heading={process.heading} />
      <ol className="mt-[clamp(3rem,6vw,5rem)]">
        {process.stages.map((stage, i) => (
          <li key={stage.title} className="grid gap-6 border-t border-[var(--bp-hairline)] py-[clamp(2rem,4vw,3.5rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div>
              <span className="display sticky top-28 block text-[clamp(4rem,9vw,9rem)] leading-[0.85] text-red">{two(i + 1)}</span>
            </div>
            <div data-reveal>
              <h3 className="display text-[clamp(2rem,3.4vw,3.5rem)] text-bone">{stage.title}</h3>
              <p className="mt-4 max-w-[46ch] text-[clamp(1rem,1.15vw,1.15rem)] leading-[1.55] text-ink-mute">{stage.text}</p>
              <p className="label-mono mt-8 text-steel">Scope</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {stage.scope.map((item) => (
                  <li key={item} className="hero-pill">{item}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}
