"use client";

import { useEffect, useRef, useState } from "react";
import { galleryCopy } from "@/data/content";
import { gallery } from "@/data/projects";
import Head from "./Head";
import Reveal from "./Reveal";

const two = (n: number) => String(n).padStart(2, "0");

/**
 * 07 — Gallery: every job photo on a native, snapping horizontal
 * rail. Swipe or drag-scroll on touch, arrow buttons on desktop; the counter
 * follows the photo nearest the rail's left edge and is announced politely.
 */
export default function Gallery() {
  const rail = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const items = Array.from(el.children) as HTMLElement[];
      const left = el.getBoundingClientRect().left;
      let best = 0;
      let distance = Infinity;
      items.forEach((item, i) => {
        const d = Math.abs(item.getBoundingClientRect().left - left);
        if (d < distance) { distance = d; best = i; }
      });
      setCurrent(best);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(frame); el.removeEventListener("scroll", onScroll); };
  }, []);

  const go = (step: number) => {
    const el = rail.current;
    if (!el) return;
    const target = el.children[Math.max(0, Math.min(gallery.length - 1, current + step))] as HTMLElement | undefined;
    if (target) el.scrollTo({ left: target.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  return (
    <Reveal id="gallery" label="gallery-heading" className="mx-auto max-w-[1800px] pt-[clamp(6rem,14vh,10rem)]">
      <div className="px-[var(--bp-gut)]">
        <Head id="gallery-heading" eyebrow={galleryCopy.eyebrow} heading={galleryCopy.heading} />
        <div data-reveal className="mt-10 flex items-center justify-between gap-6">
          <p className="label-mono text-steel">
            <span aria-hidden>{galleryCopy.prompt} →</span>
          </p>
          <div className="flex items-center gap-4">
            <p aria-live="polite" className="label-mono tabular-nums text-bone">
              <span className="sr-only">Photo </span>{two(current + 1)} / {two(gallery.length)}
            </p>
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" disabled={current === 0} className="gallery-arrow">←</button>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" disabled={current === gallery.length - 1} className="gallery-arrow">→</button>
          </div>
        </div>
      </div>
      <ul
        ref={rail}
        data-lenis-prevent-touch
        aria-label="Job photos"
        className="mt-6 flex snap-x snap-mandatory gap-[clamp(0.75rem,1.5vw,1.25rem)] overflow-x-auto px-[var(--bp-gut)] pb-4 [scroll-padding-inline:var(--bp-gut)] [scrollbar-width:none]"
      >
        {gallery.map((photo, i) => (
          <li key={photo.src} className="shrink-0 snap-start">
            <figure className="m-0">
              <img
                src={photo.card}
                width={photo.width}
                height={photo.height}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="block h-[clamp(18rem,58svh,40rem)] w-auto max-w-[86vw] rounded-[clamp(0.5rem,1vw,0.9rem)] bg-soot object-cover"
              />
              <figcaption className="mt-3 flex gap-3 text-[0.9375rem] text-bone">
                <span className="label-mono text-red">{two(i + 1)}</span>
                <span><span className="text-steel">{photo.category} — </span>{photo.title}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
