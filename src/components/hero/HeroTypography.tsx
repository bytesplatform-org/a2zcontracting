"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { hero } from "@/data/content";
import { prefersReducedMotion } from "@/lib/animation/prefs";

/**
 * The headline. Real, live HTML text, never drawn by a shader. Three forced
 * lines with a rotating last word in red.
 *
 * It arrives with the engine's liquid morph (driven from Hero.tsx): every
 * [data-char] starts as a blurred blob and condenses into its letterform.
 * The rotating word sits outside the morph and starts turning over once the
 * morph is done. Every option stays in the DOM with hidden separators, so the
 * heading reads as one sentence: "…for your kitchen, floors, … or flip."
 */

function Chars({ text }: { text: string }) {
  return (
    <>
      {Array.from(text).map((c, i) => (
        <span key={i} data-char className="hero-char">
          {c}
        </span>
      ))}
    </>
  );
}

const words = hero.rotating;
/** Hidden separators, so the heading's text reads as one sentence. */
const joiner = (w: number) => (w === words.length - 1 ? "." : w === words.length - 2 ? " or " : ", ");

export default function HeroTypography() {
  const rotator = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = rotator.current;
    const heading = el?.closest<HTMLElement>("[data-word]");
    if (!el || !heading || prefersReducedMotion()) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-rotate-word]"));
    let index = 0;
    let timer = 0;
    let stopped = false;

    const turn = () => {
      if (stopped) return;
      const current = items[index];
      index = (index + 1) % items.length;
      const next = items[index];
      gsap.timeline()
        .to(current, { yPercent: -105, opacity: 0, duration: 0.55, ease: "expo.in" }, 0)
        .fromTo(next, { yPercent: 105, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.75, ease: "expo.out" }, 0.45);
      timer = window.setTimeout(turn, 2400);
    };

    // Start once the morph has finished and the word is plain text.
    const waitForMorph = () => {
      if (stopped) return;
      if (heading.dataset.morph === "done") timer = window.setTimeout(turn, 1600);
      else timer = window.setTimeout(waitForMorph, 250);
    };
    waitForMorph();

    return () => {
      stopped = true;
      window.clearTimeout(timer);
      gsap.killTweensOf(items);
      gsap.set(items, { clearProps: "transform,opacity" });
    };
  }, []);

  return (
    <>
      <h1 data-word data-morph="pending" className="hero-word">
        {hero.lines.map((line, i) => (
          <span key={line} data-line className="hero-line">
            {i > 0 && " "}
            <Chars text={line} />
            {i === hero.lines.length - 1 && (
              <>
                {" "}
                <span ref={rotator} className="hero-rotator">
                  {words.map((word, w) => (
                    <span key={word} data-rotate-word className="hero-rotator-word" data-first={w === 0 || undefined}>
                      {word}
                      <span className="sr-only">{joiner(w)}</span>
                    </span>
                  ))}
                </span>
              </>
            )}
          </span>
        ))}
      </h1>

      {/* the threshold that turns blur into liquid; its matrix is animated */}
      <svg aria-hidden width="0" height="0" className="absolute">
        <filter id="hero-morph" x="-20%" y="-40%" width="140%" height="180%" colorInterpolationFilters="sRGB">
          <feColorMatrix
            data-morph-matrix
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"
          />
        </filter>
      </svg>
    </>
  );
}
