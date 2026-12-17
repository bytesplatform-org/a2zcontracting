"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { lockScroll } from "@/lib/animation/scroll";
import Logo from "@/components/ui/Logo";
import { edition } from "@/data/edition";

/**
 * The home page loader. The tagline (edition.tagline) arrives on a curve, then
 * the curve bends into the outline of a house, the text running around it.
 * A red line draws the house over the words, the words let go, and the coal
 * lifts away: the red outline sits exactly on the hero's gable window (same
 * viewport percentages as the hero's clip-path), so the loader hands straight
 * over to the hero.
 */

const PHRASE = edition.tagline;
const COPIES = 4;
const N = 180;

/** The hero's gable, in viewport fractions (see Hero's clip-path in EditionExperience). */
const GABLE = { left: 0.37, right: 0.63, eave: 0.4, peak: 0.24, base: 0.78 };

type Pt = [number, number];

/** Evenly spaced points around the house, starting at the middle of its base, going left. */
function housePoints(w: number, h: number): Pt[] {
  const L = GABLE.left * w, R = GABLE.right * w, E = GABLE.eave * h, P = GABLE.peak * h, B = GABLE.base * h, C = (L + R) / 2;
  const corners: Pt[] = [[C, B], [L, B], [L, E], [C, P], [R, E], [R, B], [C, B]];
  const lens = corners.slice(1).map((c, i) => Math.hypot(c[0] - corners[i][0], c[1] - corners[i][1]));
  const total = lens.reduce((a, b) => a + b, 0);
  const out: Pt[] = [];
  for (let k = 0; k < N; k++) {
    let d = (k / (N - 1)) * total;
    let s = 0;
    while (s < lens.length - 1 && d > lens[s]) { d -= lens[s]; s++; }
    const t = lens[s] ? d / lens[s] : 0;
    const a = corners[s], b = corners[s + 1];
    out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
  }
  return out;
}

/** A gentle arch across the middle of the screen, left to right. */
function arcPoints(w: number, h: number): Pt[] {
  const narrow = w < 700;
  const x0 = w * (narrow ? 0.06 : 0.22), x1 = w * (narrow ? 0.94 : 0.78);
  const y = h * 0.52, lift = h * (narrow ? 0.07 : 0.11);
  return Array.from({ length: N }, (_, k) => {
    const u = k / (N - 1);
    return [x0 + (x1 - x0) * u, y - Math.sin(u * Math.PI) * lift] as Pt;
  });
}

const toPath = (pts: Pt[]) => "M" + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join("L");

export default function HomeLoader() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveal = () => {
      (window as Window & { __a2zRevealed?: boolean }).__a2zRevealed = true;
      window.dispatchEvent(new Event("a2z:reveal"));
    };
    if (reduced) { reveal(); setGone(true); return; }

    const svg = el.querySelector<SVGSVGElement>("svg")!;
    const guide = el.querySelector<SVGPathElement>("#loader-path")!;
    const outline = el.querySelector<SVGPathElement>("[data-outline]")!;
    const text = el.querySelector<SVGTextElement>("[data-loader-text]")!;
    const textPath = text.querySelector<SVGTextPathElement>("textPath")!;
    const counter = el.querySelector<HTMLElement>("[data-counter]")!;
    const release = lockScroll();

    let w = window.innerWidth, h = window.innerHeight;
    let arc = arcPoints(w, h), house = housePoints(w, h);
    const state = { morph: 0, offset: 0, draw: 0, words: 0, count: 0 };
    let copyLen = 1;

    const layout = () => {
      w = window.innerWidth; h = window.innerHeight;
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      arc = arcPoints(w, h); house = housePoints(w, h);
      // size the type so one copy of the phrase spans most of the arch
      guide.setAttribute("d", toPath(arc));
      const arcLen = guide.getTotalLength();
      text.style.fontSize = "40px";
      const at40 = text.getComputedTextLength() / COPIES;
      const size = Math.max(18, Math.min(64, (40 * arcLen * 0.9) / at40));
      text.style.fontSize = `${size}px`;
      copyLen = text.getComputedTextLength() / COPIES;
    };

    const render = () => {
      const m = state.morph;
      const pts = arc.map(([ax, ay], k) => [ax + (house[k][0] - ax) * m, ay + (house[k][1] - ay) * m] as Pt);
      const d = toPath(pts);
      guide.setAttribute("d", d);
      outline.setAttribute("d", d);
      textPath.setAttribute("startOffset", String(state.offset));
      text.style.opacity = String(state.words);
      outline.style.strokeDashoffset = String(1 - state.draw);
      counter.textContent = `${String(Math.round(state.count * 100)).padStart(3, "0")}%`;
    };

    layout();
    // start with the second copy centred on the arch; the others wait off its ends
    state.offset = -copyLen * 1.12;
    render();

    const loaded = new Promise<void>((resolve) => {
      const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
      const win = document.readyState === "complete" ? Promise.resolve() : new Promise<void>((r) => window.addEventListener("load", () => r(), { once: true }));
      Promise.race([Promise.all([fonts, win]), new Promise((r) => setTimeout(r, 5000))]).then(() => resolve());
    });

    const tl = gsap.timeline({ onUpdate: render });
    tl.to(state, { words: 1, duration: 0.7, ease: "power2.out" }, 0)
      .fromTo(state, { offset: -copyLen * 1.6 }, { offset: -copyLen * 1.05, duration: 1.1, ease: "expo.out" }, 0)
      .to(state, { count: 0.55, duration: 1.4, ease: "power1.out" }, 0)
      // the arch bends into the house, the words running round it
      .to(state, { morph: 1, duration: 1.5, ease: "power3.inOut" }, 1.0)
      .to(state, { offset: 0, duration: 1.9, ease: "power2.inOut" }, 1.0)
      // the red line draws the house over the words
      .to(state, { draw: 1, duration: 1.0, ease: "power2.inOut" }, 2.2)
      .to(state, { count: 0.9, duration: 1.2, ease: "power1.out" }, 1.4);

    let exited = false;
    const exit = () => {
      if (exited) return;
      exited = true;
      gsap.delayedCall(0.45, reveal); // the hero's layers come in as the cover clears
      gsap.timeline({ onUpdate: render, onComplete: () => { release(); setGone(true); } })
        .to(state, { count: 1, duration: 0.35, ease: "power1.out" }, 0)
        .to(state, { words: 0, duration: 0.5, ease: "power2.in" }, 0.1)
        .to(el, { backgroundColor: "rgba(20,16,17,0)", duration: 0.8, ease: "power2.inOut" }, 0.45)
        .to(counter, { opacity: 0, duration: 0.3 }, 0.45)
        .to(outline, { opacity: 0, duration: 0.5 }, 1.0);
    };
    Promise.all([loaded, new Promise((r) => tl.eventCallback("onComplete", () => r(null)))]).then(exit);

    const onResize = () => { layout(); render(); };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      tl.kill();
      release();
    };
  }, []);

  if (gone) return null;
  return (
    <div ref={root} aria-hidden className="fixed inset-0 z-[300] bg-coal">
      <svg className="absolute inset-0 h-full w-full overflow-visible">
        <path id="loader-path" fill="none" />
        <text data-loader-text className="fill-bone" style={{ fontFamily: "var(--font-serif), 'Instrument Serif', Georgia, serif", fontStyle: "italic", letterSpacing: "-0.01em", opacity: 0 }}>
          <textPath href="#loader-path">{Array.from({ length: COPIES }, () => `${PHRASE} · `).join("")}</textPath>
        </text>
        <path data-outline fill="none" stroke="var(--color-red)" strokeWidth={1.5} strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
      </svg>
      {/* the logo, inside the house the outline draws (GABLE: walls 40–78% high);
          same spot and size as the hero's, so one hands over to the other */}
      <div className="ed-logo-in absolute left-1/2 top-[59%] w-[min(20vw,19rem)] -translate-x-1/2 -translate-y-1/2">
        <Logo variant="dark" alt="" priority sizes="(min-width:768px) 304px, 20vw" className="h-auto w-full" />
      </div>
      <span data-counter className="ed-mono absolute bottom-6 left-1/2 -translate-x-1/2 text-bone/70">000%</span>
    </div>
  );
}
