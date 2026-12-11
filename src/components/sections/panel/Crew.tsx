import { crew } from "@/data/content";
import Head from "./Head";
import Reveal from "./Reveal";

/** 08 — Crew. TODO(client): names and 4:5 portraits. */
export default function Crew() {
  return (
    <Reveal id="crew" label="crew-heading" className="mx-auto max-w-[1800px] px-[var(--bp-gut)] pt-[clamp(6rem,14vh,10rem)]">
      <Head id="crew-heading" eyebrow={crew.eyebrow} heading={crew.heading} />
      <div className="mt-[clamp(3rem,6vw,5rem)] grid max-w-[1100px] gap-[clamp(1rem,2vw,2rem)] sm:grid-cols-2">
        <article data-reveal>
          <img
            src="/brand/truck-1200.webp"
            srcSet="/brand/truck-1200.webp 1200w, /brand/truck.webp 2316w"
            sizes="(min-width: 640px) 50vw, 100vw"
            width={crew.card.image.width}
            height={crew.card.image.height}
            alt={crew.card.image.alt}
            loading="lazy"
            decoding="async"
            className="block aspect-[4/5] w-full rounded-[clamp(0.5rem,1vw,0.9rem)] bg-soot object-cover"
          />
          <h3 className="display mt-5 text-[clamp(1.8rem,2.4vw,2.5rem)] text-bone">{crew.card.title}</h3>
          <p className="label-mono mt-2 text-steel">{crew.card.role}</p>
        </article>
        <a
          data-reveal
          href={crew.sister.href}
          target="_blank"
          rel="noopener"
          className="group block"
        >
          <span className="relative block overflow-hidden rounded-[clamp(0.5rem,1vw,0.9rem)]">
            <img
              src={crew.sister.image.src}
              width={crew.sister.image.width}
              height={crew.sister.image.height}
              alt={crew.sister.image.alt}
              loading="lazy"
              decoding="async"
              className="block aspect-[4/5] w-full bg-soot object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </span>
          <span className="display mt-5 block text-[clamp(1.8rem,2.4vw,2.5rem)] text-bone">{crew.sister.lead}</span>
          <span className="label-mono mt-2 block text-steel transition-colors group-hover:text-flare">
            {crew.sister.text} <span aria-hidden>→</span>
          </span>
        </a>
      </div>
    </Reveal>
  );
}
