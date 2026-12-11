"use client";

import { useState } from "react";
import { area } from "@/data/content";
import { site } from "@/data/site";
import Head from "./Head";
import Reveal from "./Reveal";

/**
 * 09 — Service Area. The Google map loads only when asked:
 * no third-party iframe (or its cookies) on page load.
 */
export default function Area() {
  const [mapOn, setMapOn] = useState(false);
  const address = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.zip}`;
  return (
    <Reveal id="area" label="area-heading" className="mx-auto max-w-[1800px] px-[var(--bp-gut)] pt-[clamp(6rem,14vh,10rem)]">
      <Head id="area-heading" eyebrow={area.eyebrow} heading={area.heading} />
      <div className="mt-[clamp(3rem,6vw,5rem)] grid gap-[clamp(2rem,4vw,4rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div data-reveal>
          <ul className="grid">
            {area.towns.map((town) => (
              <li key={town.town} className="border-t border-[var(--bp-hairline)] py-4">
                <strong className="font-semibold text-bone">{town.town}</strong>
                <span className="text-ink-mute"> — {town.line}</span>
              </li>
            ))}
          </ul>
          <address className="mt-8 border-t border-[var(--bp-hairline)] pt-6 not-italic text-bone">
            <span className="label-mono mb-2 block text-steel">Address</span>
            {address}
          </address>
          <a href={site.address.map} target="_blank" rel="noopener" className="btn-ghost mt-6">
            {area.directions} <span aria-hidden>↗</span>
          </a>
        </div>
        <div data-reveal className="relative min-h-[22rem] overflow-hidden rounded-[clamp(0.75rem,1.5vw,1.25rem)] border border-[var(--bp-hairline)] bg-soot lg:min-h-[32rem]">
          {mapOn ? (
            <iframe
              title={`Map of ${address}`}
              src={site.address.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 [filter:grayscale(1)_invert(0.92)_contrast(0.9)]"
            />
          ) : (
            <button
              type="button"
              onClick={() => setMapOn(true)}
              className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_50%_40%,rgb(194_9_19/0.18),transparent_60%),repeating-linear-gradient(0deg,rgb(246_243_241/0.04)_0_1px,transparent_1px_48px),repeating-linear-gradient(90deg,rgb(246_243_241/0.04)_0_1px,transparent_1px_48px)] text-bone"
            >
              <span className="grid h-14 w-14 place-items-center rounded-full bg-red" aria-hidden>
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.6"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
              </span>
              <span className="label-mono">Show map · {site.address.city}, {site.address.region}</span>
              <span className="text-[0.8125rem] text-steel">Loads Google Maps</span>
            </button>
          )}
        </div>
      </div>
    </Reveal>
  );
}
