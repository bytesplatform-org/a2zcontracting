"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/animation/prefs";

gsap.registerPlugin(ScrollTrigger);

/**
 * Seams between sections, each one a different move from ERA Residence:
 *  · SplitSeam   – ERA's split diptych: one photo parts down the middle,
 *                  the halves slide away in opposite directions.
 *  · CloudEdge   – ERA's cloud bank: soft cloud layers (SVG noise, no images)
 *                  rise off the top of a light section over the dark one above.
 *  · WordWindow  – ERA's "ARCHITECTURE": a giant word is the only window onto
 *                  a photo, then the camera pushes through the letters.
 */

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

/* ---------------------------------------------------------------- split */
export function SplitSeam({ src, kicker, line }: { src: string; kicker: string; line: string }) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const photo = el.querySelector<HTMLElement>("[data-split-photo]")!;
    const left = el.querySelector<HTMLElement>("[data-split-l]")!;
    const right = el.querySelector<HTMLElement>("[data-split-r]")!;
    const copy = el.querySelector<HTMLElement>("[data-split-copy]")!;
    const seam = el.querySelector<HTMLElement>("[data-split-seam]")!;
    // md+: the trades strip has already opened its last photo to full screen
    // (the same photo, same framing), so this seam starts full-bleed and on the
    // exact frame the strip lets go of; small screens still get the arrival.
    const handoff = window.matchMedia("(min-width: 768px)").matches;
    const frame = el.querySelector<HTMLElement>("[data-split-frame]")!;
    const draw = (p: number) => {
      if (handoff) frame.style.visibility = p > 0 ? "visible" : "hidden";
      const a = handoff ? 1 : gsap.parseEase("power3.out")(seg(p, 0, 0.3));
      photo.style.clipPath = `inset(${(1 - a) * 16}% ${(1 - a) * 22}% round ${(1 - a) * 28}px)`;
      photo.style.transform = `scale(${1.12 - a * 0.12})`;
      // a red seam draws down the middle, then the halves part along it
      const [s0, s1, o0, o1, c0, c1] = handoff ? [0.02, 0.12, 0.1, 0.7, 0.28, 0.55] : [0.3, 0.42, 0.42, 0.92, 0.5, 0.75];
      seam.style.transform = `scaleY(${seg(p, s0, s1)})`;
      seam.style.opacity = String(1 - seg(p, o0 + 0.06, o0 + 0.12));
      const o = gsap.parseEase("power3.inOut")(seg(p, o0, o1));
      left.style.transform = `translate3d(${-o * 6}vw, ${-o * 108}%, 0) rotate(${-o * 3}deg)`;
      right.style.transform = `translate3d(${o * 6}vw, ${o * 108}%, 0) rotate(${o * 3}deg)`;
      copy.style.opacity = String(seg(p, c0, c1));
      copy.style.transform = `scale(${0.9 + seg(p, c0 - 0.05, c1 + 0.1) * 0.1})`;
    };
    draw(0);
    const st = ScrollTrigger.create({ trigger: el, start: handoff ? "top top" : "top bottom", end: "bottom bottom", onUpdate: (self) => draw(self.progress), onRefresh: (self) => draw(self.progress) });
    return () => st.kill();
  }, []);
  return (
    <section ref={root} data-split data-tone="dark" aria-hidden className="relative h-[230svh] bg-coal md:z-20 md:-mt-[100svh] md:h-[170svh] md:bg-transparent">
      <div data-split-frame className="sticky top-0 h-[100svh] overflow-hidden bg-coal">
        <div data-split-copy className="absolute inset-0 grid place-items-center text-center opacity-0">
          <div>
            <p className="ed-mono text-bone/55">{kicker}</p>
            <p className="ed-serif mt-4 text-[clamp(2.6rem,7vw,7rem)] italic leading-[0.95] text-bone">{line}</p>
          </div>
        </div>
        <div data-split-photo className="absolute inset-0 will-change-transform">
          {/* the same photo twice, each half showing its side of it */}
          <div data-split-l className="absolute inset-y-0 left-0 w-1/2 overflow-hidden will-change-transform">
            <div className="absolute inset-y-0 left-0 w-[200%] bg-cover bg-center" style={{ backgroundImage: `url(${src})` }} />
          </div>
          <div data-split-r className="absolute inset-y-0 right-0 w-1/2 overflow-hidden will-change-transform">
            <div className="absolute inset-y-0 right-0 w-[200%] bg-cover bg-center" style={{ backgroundImage: `url(${src})` }} />
          </div>
          <span data-split-seam className="absolute inset-y-0 left-1/2 w-[2px] origin-top -translate-x-1/2 scale-y-0 bg-red" />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- clouds */
const CLOUDS = [
  { seed: 4, freq: "0.0035 0.011", height: "62svh", opacity: 1, base: true },
  { seed: 11, freq: "0.005 0.016", height: "48svh", opacity: 0.85, base: false },
  { seed: 23, freq: "0.007 0.02", height: "36svh", opacity: 0.7, base: false },
];

// flood-color takes no CSS variables: the bone hex, written out
export function CloudEdge({ color = "#f6f3f1" }: { color?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const layers = el.querySelectorAll<HTMLElement>("[data-cloud]");
    const tweens = Array.from(layers).map((layer, i) =>
      // the base bank stays on the section's edge; the loose puffs above drift up faster
      gsap.fromTo(layer, { yPercent: 40 + i * 15 }, {
        yPercent: i === 0 ? 0 : -14 - i * 16, ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      }),
    );
    return () => tweens.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); });
  }, []);
  return (
    <div ref={root} aria-hidden className="pointer-events-none absolute inset-x-0 bottom-full h-[62svh]">
      {CLOUDS.map((c) => {
        const id = `cloud-${c.seed}`;
        return (
          <div key={id} data-cloud className="absolute inset-x-0 bottom-0 will-change-transform" style={{ height: c.height, opacity: c.opacity }}>
            <svg viewBox="0 0 1440 400" preserveAspectRatio="none" className="h-full w-full">
              <defs>
                <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#fff" stopOpacity="0" />
                  <stop offset="0.55" stopColor="#fff" stopOpacity="0.55" />
                  {/* loose puffs fade out underneath too, so they can float free */}
                  <stop offset="1" stopColor="#fff" stopOpacity={c.base ? 1 : 0.1} />
                </linearGradient>
                <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
                  <feTurbulence type="fractalNoise" baseFrequency={c.freq} numOctaves={5} seed={c.seed} result="noise" />
                  <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="n" />
                  <feComposite in="SourceAlpha" in2="n" operator="arithmetic" k1="0" k2="1.9" k3="1.5" k4="-1.25" result="m" />
                  <feGaussianBlur in="m" stdDeviation="1.4" result="mb" />
                  <feFlood floodColor={color} />
                  <feComposite in2="mb" operator="in" />
                </filter>
              </defs>
              <rect width="1440" height="400" fill={`url(#${id}-g)`} filter={`url(#${id})`} />
            </svg>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------------------------------------------------- word window */
/**
 * The word is cut out of a coal sheet: through the letters you see whatever
 * waits behind (the job-site film), then the camera pushes through the first
 * letter and the sheet is gone, leaving the next section open on the film.
 */
export function WordWindow({ word, kicker }: { word: string; kicker: string }) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = prefersReducedMotion();
    const svg = el.querySelector<SVGSVGElement>("[data-word-svg]")!;
    const frame = el.querySelector<HTMLElement>("[data-word-frame]")!;
    const cap = el.querySelector<HTMLElement>("[data-word-cap]")!;
    const text = svg.querySelector("text")!;
    const measure = () => {
      // the zoom point: the middle of the first letter's stem, in screen pixels.
      // The zoom is a CSS transform on the whole svg: scaling SVG text itself
      // makes Chrome re-lay it out at clamped sizes and the letters drift.
      const prev = svg.style.transform;
      svg.style.transform = "none";
      const box = text.getExtentOfChar(0);
      const ctm = svg.getScreenCTM();
      const r = svg.getBoundingClientRect();
      svg.style.transform = prev;
      if (!ctm) return;
      const pt = new DOMPoint(box.x + box.width * 0.28, box.y + box.height * 0.55).matrixTransform(ctm);
      svg.style.transformOrigin = `${pt.x - r.left}px ${pt.y - r.top}px`;
    };
    const draw = (p: number) => {
      const a = gsap.parseEase("power2.out")(seg(p, 0, 0.3));
      const z = gsap.parseEase("power3.in")(seg(p, 0.38, 0.9));
      svg.style.transform = `scale(${(0.82 + a * 0.18) * Math.pow(70, z)})`;
      svg.style.opacity = String(1 - seg(p, 0.86, 0.95));
      frame.style.visibility = p > 0.97 ? "hidden" : "visible";
      cap.style.opacity = String(a * (1 - seg(p, 0.38, 0.5)));
    };
    const ready = document.fonts?.ready ?? Promise.resolve();
    let st: ScrollTrigger | null = null;
    void ready.then(() => {
      measure();
      if (reduced) { draw(1); return; }
      draw(0);
      st = ScrollTrigger.create({ trigger: el, start: "top bottom", end: "bottom bottom", onUpdate: (self) => draw(self.progress), onRefresh: (self) => { measure(); draw(self.progress); } });
    });
    return () => { st?.kill(); };
  }, []);
  const maskId = `word-${word.replace(/\W/g, "")}`;
  return (
    <section ref={root} data-tone="dark" aria-hidden className="relative h-[240svh]">
      <div data-word-frame className="sticky top-0 h-[100svh] overflow-hidden">
        <svg data-word-svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full overflow-visible will-change-transform">
          <defs>
            <mask id={maskId} maskUnits="userSpaceOnUse" x="-20000" y="-20000" width="40000" height="40000">
              <rect x="-20000" y="-20000" width="40000" height="40000" fill="#fff" />
              <g>
                <text x="800" y="450" dominantBaseline="central" textAnchor="middle" fill="#000" style={{ fontFamily: "var(--font-shoulders), 'Big Shoulders', sans-serif", fontWeight: 800, fontSize: 290, letterSpacing: "-4px", textTransform: "uppercase" }}>
                  {word}
                </text>
              </g>
            </mask>
          </defs>
          {/* the coal sheet, with the word cut out of it */}
          <rect x="-20000" y="-20000" width="40000" height="40000" style={{ fill: "var(--color-coal)" }} mask={`url(#${maskId})`} />
        </svg>
        <p data-word-cap className="ed-mono absolute inset-x-0 bottom-[12vh] text-center text-bone/70">{kicker}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ film */
/**
 * A muted job-site film looping behind whatever sits on top of it (the
 * estimate form). It plays only while on screen, and not at all for people
 * who ask for reduced motion (they get the still).
 */
export function FilmBackdrop() {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (prefersReducedMotion()) { v.removeAttribute("autoplay"); v.pause(); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <video ref={video} className="absolute inset-0 h-full w-full object-cover" poster="/showreel/player-poster.webp" muted loop playsInline autoPlay preload="metadata">
          <source src="/showreel/showreel-av1.webm" type='video/webm; codecs="av01"' />
          <source src="/showreel/showreel.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(20_16_17/0.55),rgb(20_16_17/0.72)_60%,rgb(20_16_17/0.9))]" />
      </div>
    </div>
  );
}
