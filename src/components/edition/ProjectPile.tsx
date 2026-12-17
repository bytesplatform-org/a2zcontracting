"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects, type Project } from "@/data/projects";
import { estimateAnchor } from "@/data/site";
import { openEstimate } from "./EstimateSheet";
import { lockScroll } from "@/lib/animation/scroll";
import { prefersReducedMotion } from "@/lib/animation/prefs";

gsap.registerPlugin(ScrollTrigger);

/**
 * The projects as Shopify Editions' fanned card pile: seven bone cards dealt
 * across the stage on scroll, each turned a little. Hover lifts a card out
 * of the pile and nudges its neighbours aside; a click (or a tap) brings it
 * forward: the card flies from where it lay to the centre and opens into the
 * full job, and closing sends it back into its slot.
 */

// where each card lands: centre x (% of the stage), y nudge (px), turn (deg), stacking
const FAN = [
  { x: 11, y: 18, r: -7, z: 2 },
  { x: 24, y: 34, r: 9, z: 4 },
  { x: 38, y: -6, r: -3, z: 6 },
  { x: 51, y: 26, r: 4, z: 7 },
  { x: 64, y: -2, r: -5, z: 5 },
  { x: 77, y: 22, r: 6, z: 3 },
  { x: 90, y: -10, r: 7, z: 1 },
];
const FAN_COMPACT = [
  { x: 30, y: 10, r: -8, z: 2 },
  { x: 46, y: 34, r: 7, z: 4 },
  { x: 54, y: -14, r: -3, z: 6 },
  { x: 66, y: 22, r: 5, z: 5 },
  { x: 36, y: -30, r: 10, z: 3 },
  { x: 72, y: -26, r: -6, z: 1 },
  { x: 26, y: 44, r: -5, z: 0 },
];

const no = (i: number) => String(i + 1).padStart(2, "0");

function CardFace({ project, i }: { project: Project; i: number }) {
  return (
    <>
      <div className="flex items-center justify-between px-1 pb-2 pt-0.5">
        <span className="flex items-center gap-1.5 text-[0.8rem] font-medium text-ink"><i className="size-2 rounded-full bg-red" />{project.category}</span>
        <span className="rounded-full bg-ink/8 px-2.5 py-0.5 text-[0.7rem] text-ink/70">No. {no(i)}</span>
      </div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[0.9rem] bg-soot">
        <Image src={project.shots[0].card} alt="" fill sizes="(max-width: 767px) 60vw, 22vw" className="object-cover" />
      </div>
      <p className="ed-title mt-4 text-center text-[clamp(1.35rem,2vw,1.9rem)] leading-[1] text-ink">{project.name}</p>
      <p className="mt-3 flex items-center justify-center gap-1 pb-1 text-[0.85rem] font-medium text-ink/75">See the job <span aria-hidden>›</span></p>
    </>
  );
}

export default function ProjectPile() {
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const [shot, setShot] = useState(0);
  const sheet = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const closing = useRef(false);

  /* deal the pile on scroll ------------------------------------------------ */
  useEffect(() => {
    const host = stage.current;
    if (!host) return;
    const reduced = prefersReducedMotion();
    const mm = gsap.matchMedia();
    mm.add({ compact: "(max-width: 767px)", wide: "(min-width: 768px)" }, (ctx) => {
      const fan = ctx.conditions?.compact ? FAN_COMPACT : FAN;
      const nodes = cards.current.filter(Boolean) as HTMLButtonElement[];
      nodes.forEach((node, i) => {
        node.style.zIndex = String(fan[i].z);
        node.dataset.z = String(fan[i].z);
        node.dataset.r = String(fan[i].r);
        gsap.set(node, { xPercent: -50, yPercent: -50, left: "50%", top: "50%", y: 60, rotation: 0, opacity: 0 });
      });
      const tl = gsap.timeline({ scrollTrigger: reduced ? undefined : { trigger: host, start: "top 88%", end: "top 30%", scrub: 0.8 } });
      nodes.forEach((node, i) => {
        tl.to(node, { opacity: 1, duration: 0.2 }, i * 0.04)
          .to(node, { left: `${fan[i].x}%`, y: fan[i].y, rotation: fan[i].r, duration: 1, ease: "power3.out" }, i * 0.04);
      });
      if (reduced) tl.progress(1);
    });
    return () => mm.revert();
  }, []);

  /* hover: lift this one, nudge the neighbours ------------------------------ */
  const lift = useCallback((index: number | null) => {
    if (window.matchMedia("(hover: none)").matches) return;
    const nodes = cards.current.filter(Boolean) as HTMLButtonElement[];
    nodes.forEach((node, i) => {
      const face = node.firstElementChild as HTMLElement;
      const base = Number(node.dataset.z);
      if (index === null) {
        node.style.zIndex = String(base);
        gsap.to(face, { y: 0, x: 0, scale: 1, rotation: 0, duration: 0.55, ease: "power3.out" });
      } else if (i === index) {
        node.style.zIndex = "20";
        gsap.to(face, { y: -34, x: 0, scale: 1.07, rotation: -Number(node.dataset.r) * 0.6, duration: 0.5, ease: "power3.out" });
      } else {
        node.style.zIndex = String(base);
        const push = Math.sign(i - index) * Math.max(0, 46 - Math.abs(i - index) * 14);
        gsap.to(face, { x: push, y: 6, scale: 0.98, rotation: 0, duration: 0.55, ease: "power3.out" });
      }
    });
  }, []);

  /* open: the card flies forward and opens into the full job ----------------- */
  useEffect(() => {
    if (open === null) return;
    const card = cards.current[open];
    const panel = sheet.current;
    if (!card || !panel) return;
    const release = lockScroll({ allowWithin: panel });
    const from = (card.firstElementChild as HTMLElement).getBoundingClientRect();
    const to = panel.getBoundingClientRect();
    const reduced = prefersReducedMotion();
    gsap.set(card, { visibility: "hidden" });
    gsap.fromTo(backdrop.current, { opacity: 0 }, { opacity: 1, duration: reduced ? 0 : 0.45 });
    gsap.fromTo(panel, {
      x: from.left + from.width / 2 - (to.left + to.width / 2),
      y: from.top + from.height / 2 - (to.top + to.height / 2),
      scale: from.width / to.width,
      rotation: Number(card.dataset.r),
    }, { x: 0, y: 0, scale: 1, rotation: 0, duration: reduced ? 0 : 0.85, ease: "expo.out", onComplete: () => closeBtn.current?.focus() });
    gsap.fromTo(panel.querySelectorAll("[data-sheet-in]"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, stagger: 0.05, duration: 0.5, delay: reduced ? 0 : 0.35 });
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); release(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const close = () => {
    if (open === null || closing.current) return;
    const card = cards.current[open];
    const panel = sheet.current;
    if (!card || !panel) { setOpen(null); return; }
    closing.current = true;
    const to = (card.firstElementChild as HTMLElement).getBoundingClientRect();
    gsap.set(panel, { x: 0, y: 0, scale: 1, rotation: 0 });
    const from = panel.getBoundingClientRect();
    const reduced = prefersReducedMotion();
    gsap.to(backdrop.current, { opacity: 0, duration: reduced ? 0 : 0.4 });
    gsap.to(panel.querySelectorAll("[data-sheet-in]"), { opacity: 0, duration: 0.15 });
    gsap.to(panel, {
      x: to.left + to.width / 2 - (from.left + from.width / 2),
      y: to.top + to.height / 2 - (from.top + from.height / 2),
      scale: to.width / from.width,
      rotation: Number(card.dataset.r),
      duration: reduced ? 0 : 0.6,
      ease: "power3.inOut",
      onComplete: () => {
        gsap.set(card, { visibility: "visible" });
        closing.current = false;
        setOpen(null);
        card.focus({ preventScroll: true });
      },
    });
  };

  const project = open === null ? null : projects[open];
  const gallery = project ? [...project.shots, ...(project.extra ?? [])] : [];

  return (
    <>
      <div ref={stage} className="relative mx-auto h-[clamp(30rem,74vh,44rem)] w-full" onMouseLeave={() => lift(null)}>
        {projects.slice(0, FAN.length).map((p, i) => (
          <button
            key={p.slug}
            ref={(node) => { cards.current[i] = node; }}
            type="button"
            aria-haspopup="dialog"
            aria-label={`${p.name}, ${p.category}. Open the job.`}
            data-z={FAN[i].z}
            data-r={FAN[i].r}
            onMouseEnter={() => lift(i)}
            onFocus={() => lift(i)}
            onClick={() => { setShot(0); setOpen(i); }}
            className="absolute w-[clamp(13.5rem,56vw,16rem)] text-left outline-none md:w-[clamp(14rem,20vw,20rem)]"
          >
            <div className="rounded-[1.4rem] bg-bone p-3 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.7),0_2px_0_rgb(255_255_255/0.6)_inset] ring-red/0 transition-[box-shadow] [button:focus-visible_&]:ring-4 [button:focus-visible_&]:ring-red">
              <CardFace project={p} i={i} />
            </div>
          </button>
        ))}
      </div>

      {project && open !== null && (
        <div className="fixed inset-0 z-[200] grid place-items-center p-[clamp(0.75rem,3vw,2.5rem)]" role="dialog" aria-modal="true" aria-labelledby="pile-sheet-title">
          <div ref={backdrop} className="absolute inset-0 bg-coal/80 backdrop-blur-sm" onClick={close} />
          <div ref={sheet} className="relative grid max-h-[92svh] w-[min(100%,68rem)] overflow-y-auto overscroll-contain rounded-[1.75rem] bg-bone p-3 text-ink shadow-[0_40px_120px_-30px_rgb(0_0_0/0.8)] md:grid-cols-[1.15fr_1fr] md:gap-2">
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.2rem] bg-soot md:aspect-auto md:h-full md:min-h-[30rem]">
                <Image key={gallery[shot]?.src} src={gallery[shot]?.src ?? project.shots[0].src} alt={gallery[shot]?.alt ?? ""} fill sizes="(max-width: 767px) 92vw, 40rem" className="object-cover" />
                <span data-sheet-in className="absolute bottom-3 left-3 rounded-full bg-coal/70 px-3 py-1 text-[0.75rem] text-bone backdrop-blur">{gallery[shot]?.caption}</span>
              </div>
            </div>
            <div className="flex flex-col p-[clamp(1rem,2.5vw,2rem)]">
              <div className="flex items-center justify-between">
                <span data-sheet-in className="flex items-center gap-1.5 text-[0.85rem] font-medium"><i className="size-2 rounded-full bg-red" />{project.category} · No. {no(open)}</span>
                <button ref={closeBtn} type="button" onClick={close} aria-label="Close" className="grid size-10 place-items-center rounded-full bg-ink/8 text-[1.3rem] leading-none transition-colors hover:bg-red hover:text-bone">×</button>
              </div>
              <h3 id="pile-sheet-title" data-sheet-in className="ed-title mt-5 text-[clamp(2.4rem,4.6vw,4rem)] leading-[0.92]">{project.name}</h3>
              <p data-sheet-in className="ed-serif mt-4 text-[clamp(1.2rem,1.7vw,1.5rem)] leading-[1.2] text-ink/85">{project.summary}</p>
              <p data-sheet-in className="mt-4 text-[0.95rem] leading-[1.6] text-ink/70">{project.solution}</p>
              <div data-sheet-in className="mt-5 flex flex-wrap gap-2">
                {project.discipline.map((d) => <span key={d} className="rounded-full border border-ink/15 px-3 py-1 text-[0.75rem]">{d}</span>)}
              </div>
              {gallery.length > 1 && (
                <div data-sheet-in className="mt-6 flex gap-2">
                  {gallery.map((g, k) => (
                    <button key={g.src} type="button" onClick={() => setShot(k)} aria-label={`Show photo ${k + 1}: ${g.caption}`} aria-pressed={k === shot} className={`relative size-16 overflow-hidden rounded-[0.6rem] ring-2 transition ${k === shot ? "ring-red" : "ring-transparent opacity-70 hover:opacity-100"}`}>
                      <Image src={g.card} alt="" fill sizes="64px" className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
              <a
                data-sheet-in
                href={estimateAnchor}
                onClick={(e) => {
                  e.preventDefault();
                  close();
                  // the estimate sheet opens right here once this sheet has gone
                  window.setTimeout(() => openEstimate(), 700);
                }}
                className="btn-primary mt-6 w-full justify-between md:mt-auto"
              >Get a quote for a job like this<span aria-hidden>↗</span></a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
