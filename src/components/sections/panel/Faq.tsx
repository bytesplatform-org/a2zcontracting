import { faq } from "@/data/content";
import Head from "./Head";
import Reveal from "./Reveal";

/** 11 — FAQ (accordion, trailing "+"). Native details/summary. */
export default function Faq() {
  return (
    <Reveal id="faq" label="faq-heading" className="mx-auto max-w-[1800px] px-[var(--bp-gut)] pb-[clamp(6rem,14vh,10rem)] pt-[clamp(6rem,14vh,10rem)]">
      <Head id="faq-heading" eyebrow={faq.eyebrow} heading={faq.heading} />
      <div className="mt-[clamp(3rem,6vw,5rem)] border-b border-[var(--bp-hairline)]">
        {faq.items.map((item) => (
          <details key={item.q} data-reveal className="faq-item group border-t border-[var(--bp-hairline)]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[clamp(1.15rem,1.8vw,1.6rem)] font-medium tracking-[-0.02em] text-bone [&::-webkit-details-marker]:hidden">
              {item.q}
              <span aria-hidden className="text-[1.4em] font-light leading-none text-red transition-transform duration-300 group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-[62ch] pb-8 text-[clamp(1rem,1.15vw,1.15rem)] leading-[1.6] text-ink-mute">{item.a}</p>
          </details>
        ))}
      </div>
    </Reveal>
  );
}
