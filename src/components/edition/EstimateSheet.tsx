"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { EstimateForm } from "@/components/sections/panel/Contact";
import { site } from "@/data/site";
import { lockScroll } from "@/lib/animation/scroll";
import { prefersReducedMotion } from "@/lib/animation/prefs";

const EVENT = "a2z:estimate";

/** Opens the estimate sheet from code (e.g. after another sheet closes). */
export function openEstimate(from?: Element | null) {
  window.dispatchEvent(new CustomEvent<Element | null>(EVENT, { detail: from ?? null }));
}

type Box = { left: number; top: number; width: number; height: number; radius: number };

/**
 * The estimate form, opened where the visitor is instead of scrolling them to
 * the bottom of the page. The red button grows into the sheet (its own box,
 * corners and colour), turns bone, and the form rolls up into it; closing
 * runs it back into the button. Any link marked data-estimate-open opens it;
 * the link keeps its #estimate href for no-JS visitors.
 */
export default function EstimateSheet() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current, backdrop = backdropRef.current, panel = panelRef.current, label = labelRef.current, body = bodyRef.current;
    if (!dialog || !backdrop || !panel || !label || !body) return;
    const css = getComputedStyle(document.documentElement);
    const red = css.getPropertyValue("--color-red").trim() || "#c20913";
    const bone = css.getPropertyValue("--color-bone").trim() || "#f6f3f1";

    let origin: HTMLElement | null = null;
    let release: (() => void) | null = null;
    let tl: gsap.core.Timeline | null = null;
    let open = false;

    const fromBox = (): Box => {
      const r = origin?.getBoundingClientRect();
      if (origin && r && r.width) {
        const radius = parseFloat(getComputedStyle(origin).borderTopLeftRadius);
        return { left: r.left, top: r.top, width: r.width, height: r.height, radius: Math.min(Number.isFinite(radius) ? radius : r.height / 2, r.height / 2) };
      }
      // no button on screen: rise from the bottom centre
      const width = 240, height = 56;
      return { left: (innerWidth - width) / 2, top: innerHeight - height - 24, width, height, radius: height / 2 };
    };
    const toBox = (): Box => {
      const gap = innerWidth < 640 ? 8 : 24;
      const width = Math.min(920, innerWidth - gap * 2);
      const height = Math.min(900, innerHeight - gap * 2);
      return { left: (innerWidth - width) / 2, top: (innerHeight - height) / 2, width, height, radius: innerWidth < 640 ? 16 : 22 };
    };
    const place = (b: Box) => ({ left: b.left, top: b.top, width: b.width, height: b.height, borderRadius: b.radius });
    const items = () => body.querySelectorAll<HTMLElement>("[data-sheet-in], form > *, [role=status]");

    const show = (from: Element | null) => {
      if (open) return;
      open = true;
      origin = from instanceof HTMLElement ? from : null;
      const f = fromBox(), t = toBox();
      label.textContent = (origin?.textContent || "Get a free estimate").trim();
      // lay the form out at its final size from the start: no reflow mid-morph
      gsap.set(body, { width: t.width, height: t.height, opacity: 0 });
      body.scrollTop = 0;
      dialog.showModal();
      release = lockScroll({ allowWithin: body });
      const focusFirst = () => body.querySelector<HTMLElement>("input:not([tabindex='-1']), textarea")?.focus({ preventScroll: true });

      tl?.kill();
      if (prefersReducedMotion()) {
        gsap.set(panel, { ...place(t), backgroundColor: bone });
        gsap.set([label], { opacity: 0 });
        gsap.set([body, ...items()], { opacity: 1, y: 0 });
        tl = gsap.timeline().fromTo([backdrop, panel], { opacity: 0 }, { opacity: 1, duration: 0.2 }).add(focusFirst);
        return;
      }
      if (origin) gsap.set(origin, { visibility: "hidden" });
      gsap.set(panel, { ...place(f), backgroundColor: red, opacity: 1 });
      gsap.set(label, { opacity: 1, y: 0 });
      gsap.set(backdrop, { opacity: 0 });
      gsap.set(items(), { y: 48, opacity: 0 });
      tl = gsap.timeline()
        .to(label, { opacity: 0, y: -10, duration: 0.25, ease: "power2.in" }, 0)
        .to(backdrop, { opacity: 1, duration: 0.6, ease: "power2.out" }, 0)
        .to(panel, { ...place(t), duration: 0.9, ease: "expo.inOut" }, 0.05)
        .to(panel, { backgroundColor: bone, duration: 0.55, ease: "power2.inOut" }, 0.35)
        .set(body, { opacity: 1 }, 0.62)
        .to(items(), { y: 0, opacity: 1, duration: 0.8, stagger: 0.035, ease: "expo.out" }, 0.62)
        .add(focusFirst, 0.75);
    };

    const hide = () => {
      if (!open) return;
      open = false;
      tl?.kill();
      const done = () => {
        if (dialog.open) dialog.close();
        release?.();
        release = null;
        if (origin) {
          gsap.set(origin, { clearProps: "visibility" });
          origin.focus({ preventScroll: true });
        }
      };
      if (prefersReducedMotion()) {
        tl = gsap.timeline({ onComplete: done }).to([backdrop, panel], { opacity: 0, duration: 0.2 });
        return;
      }
      const f = fromBox();
      tl = gsap.timeline({ onComplete: done })
        .to(items(), { y: 28, opacity: 0, duration: 0.3, stagger: 0.008, ease: "power2.in" }, 0)
        .set(body, { opacity: 0 }, 0.3)
        .to(panel, { backgroundColor: red, duration: 0.4, ease: "power2.inOut" }, 0.22)
        .to(panel, { ...place(f), duration: 0.75, ease: "expo.inOut" }, 0.22)
        .to(label, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" }, 0.75)
        .to(backdrop, { opacity: 0, duration: 0.5, ease: "power2.inOut" }, 0.4);
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[data-estimate-open]");
      if (!link || dialog.contains(link)) return;
      event.preventDefault();
      show(link);
    };
    const onOpen = (event: Event) => show((event as CustomEvent<Element | null>).detail);
    // Esc: run the closing animation instead of the dialog's instant close
    const onCancel = (event: Event) => { event.preventDefault(); hide(); };
    const onResize = () => { if (open && tl && !tl.isActive()) { const t = toBox(); gsap.set(panel, place(t)); gsap.set(body, { width: t.width, height: t.height }); } };

    document.addEventListener("click", onClick);
    window.addEventListener(EVENT, onOpen);
    window.addEventListener("resize", onResize);
    dialog.addEventListener("cancel", onCancel);
    backdrop.addEventListener("click", hide);
    const closeButton = dialog.querySelector<HTMLButtonElement>("[data-sheet-close]");
    closeButton?.addEventListener("click", hide);
    return () => {
      tl?.kill();
      release?.();
      if (origin) gsap.set(origin, { clearProps: "visibility" });
      document.removeEventListener("click", onClick);
      window.removeEventListener(EVENT, onOpen);
      window.removeEventListener("resize", onResize);
      dialog.removeEventListener("cancel", onCancel);
      backdrop.removeEventListener("click", hide);
      closeButton?.removeEventListener("click", hide);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="sheet-estimate-heading"
      className="fixed inset-0 m-0 h-[100svh] max-h-none w-screen max-w-none overflow-hidden bg-transparent p-0 backdrop:bg-transparent"
    >
      <div ref={backdropRef} aria-hidden className="absolute inset-0 bg-coal/75 backdrop-blur-[6px]" />
      <div ref={panelRef} className="absolute overflow-hidden shadow-[0_30px_90px_rgb(0_0_0/0.45)]">
        {/* the button's own label, while the sheet is still a button */}
        <span ref={labelRef} aria-hidden className="pointer-events-none absolute inset-0 flex items-center whitespace-nowrap px-6 font-medium text-bone" />
        <div ref={bodyRef} data-lenis-prevent className="on-bone absolute left-0 top-0 overflow-y-auto overscroll-contain p-[clamp(1.25rem,3.5vw,3rem)]">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p data-sheet-in className="ed-mono text-rebar">Free estimate · {site.address.city}, {site.address.region}</p>
              <p data-sheet-in className="mt-2 text-[0.9375rem] text-rebar">
                Rather talk? Call or text <a href={site.phoneHref} className="whitespace-nowrap font-medium text-ink underline decoration-red underline-offset-4 hover:text-red">{site.phone}</a>
              </p>
            </div>
            <button data-sheet-in data-sheet-close type="button" aria-label="Close the estimate form" className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-bone transition-colors hover:bg-red">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
          <div className="mt-6">
            <EstimateForm idPrefix="sheet-" headingId="sheet-estimate-heading" />
          </div>
        </div>
      </div>
    </dialog>
  );
}
