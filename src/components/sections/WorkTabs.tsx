"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { workTabs } from "@/data/content";

/**
 * 01 — The Work: lettered panels. A Inside · B Outside · C Commercial,
 * each with a heading, three features and a captioned photo. Keyboard: arrow
 * keys move between tabs, Home/End jump to the ends (WAI-ARIA tabs pattern).
 */
export default function WorkTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = workTabs.tabs.length;

  const onKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    const moves: Record<string, number> = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: count - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = (moves[event.key] + count) % count;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div id="work" className="work-tabs relative z-[2] px-[var(--bp-gut)] pt-[clamp(6rem,12vw,11rem)]">
      <div className="mx-auto w-full max-w-[1800px]">
        <p className="eyebrow-pill">{workTabs.eyebrow.replace(/^\d+\s*—\s*/, "")}</p>
        <h2 className="display mt-6 max-w-[16ch] text-[clamp(2.6rem,6vw,6.5rem)] text-ink">
          {workTabs.heading}
        </h2>

        <div role="tablist" aria-label="The work" className="work-tabs__list mt-[clamp(2.5rem,5vw,4.5rem)]">
          {workTabs.tabs.map((tab, i) => (
            <button
              key={tab.letter}
              ref={(node) => { tabs.current[i] = node; }}
              id={`work-tab-${tab.letter}`}
              role="tab"
              type="button"
              aria-selected={active === i}
              aria-controls={`work-panel-${tab.letter}`}
              tabIndex={active === i ? 0 : -1}
              className="work-tabs__tab"
              onClick={() => setActive(i)}
              onKeyDown={onKey}
            >
              <span className="work-tabs__letter">{tab.letter}</span>
              <span>{tab.name}</span>
            </button>
          ))}
        </div>

        {workTabs.tabs.map((tab, i) => (
          <div
            key={tab.letter}
            id={`work-panel-${tab.letter}`}
            role="tabpanel"
            aria-labelledby={`work-tab-${tab.letter}`}
            hidden={active !== i}
            className="work-tabs__panel"
          >
            <div className="work-tabs__copy">
              <h3 className="display text-[clamp(2rem,4vw,4rem)] text-ink">{tab.heading}</h3>
              <ul className="work-tabs__features">
                {tab.features.map((feature, f) => (
                  <li key={feature}>
                    <span className="label-mono text-red">{String(f + 1).padStart(2, "0")}</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <figure className="work-tabs__figure">
              <img
                src={tab.image.src.replace(".webp", "-1200.webp")}
                srcSet={`${tab.image.src.replace(".webp", "-1200.webp")} 1200w, ${tab.image.src} 2400w`}
                sizes="(min-width: 1024px) 45vw, 100vw"
                width={tab.image.width}
                height={tab.image.height}
                alt={tab.image.alt}
                loading="lazy"
                decoding="async"
              />
              <figcaption>{tab.caption}</figcaption>
            </figure>
          </div>
        ))}
      </div>
    </div>
  );
}
