"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { categorySlug, type GalleryItem } from "@/data/projects";
import { lockScroll } from "@/lib/animation/scroll";

const ALL = "Everything";

/**
 * The gallery: filter chips (one per category, with counts; the URL hash keeps
 * the filter, so /gallery#flooring opens on floors), a masonry of photos, and a
 * lightbox (a native dialog) with previous / next and the arrow keys.
 */
export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    items.forEach((item) => counts.set(item.category, (counts.get(item.category) ?? 0) + 1));
    return [{ name: ALL, count: items.length }, ...[...counts].map(([name, count]) => ({ name, count }))];
  }, [items]);

  const [filter, setFilter] = useState(ALL);
  const shown = filter === ALL ? items : items.filter((item) => item.category === filter);

  // the hash picks the filter on load and on back/forward
  useEffect(() => {
    const read = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      const match = categories.find((c) => c.name !== ALL && categorySlug(c.name) === hash);
      setFilter(match ? match.name : ALL);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [categories]);

  const choose = (name: string) => {
    setFilter(name);
    const url = name === ALL ? window.location.pathname : `#${categorySlug(name)}`;
    history.replaceState(null, "", url);
  };

  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  /** the page (and Lenis) hold still while a photo is open */
  const unlock = useRef<(() => void) | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : shown[index];

  const open = (i: number, from: HTMLElement) => {
    opener.current = from;
    setIndex(i);
    dialog.current?.showModal();
    unlock.current?.();
    unlock.current = dialog.current ? lockScroll({ allowWithin: dialog.current }) : null;
  };
  const close = useCallback(() => dialog.current?.close(), []);
  const step = useCallback((by: number) => setIndex((i) => (i === null ? i : (i + by + shown.length) % shown.length)), [shown.length]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onClose = () => {
      unlock.current?.();
      unlock.current = null;
      setIndex(null);
      opener.current?.focus({ preventScroll: true });
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    el.addEventListener("close", onClose);
    el.addEventListener("keydown", onKey);
    return () => { el.removeEventListener("close", onClose); el.removeEventListener("keydown", onKey); unlock.current?.(); };
  }, [step]);

  return (
    <>
      <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c.name}
            type="button"
            aria-pressed={filter === c.name}
            onClick={() => choose(c.name)}
            className="flex items-baseline gap-2 rounded-full border border-bone/20 px-4 py-2 text-[0.95rem] transition-colors hover:border-red aria-pressed:border-red aria-pressed:bg-red aria-pressed:text-bone"
          >
            {c.name}
            <span className="text-[0.75rem] opacity-60">{c.count}</span>
          </button>
        ))}
      </div>

      <p aria-live="polite" className="sr-only">{shown.length} photos</p>

      <ul className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 2xl:columns-4">
        {shown.map((item, i) => (
          <li key={item.src} className="mb-4 break-inside-avoid">
            <button
              type="button"
              onClick={(event) => open(i, event.currentTarget)}
              className="group relative block w-full overflow-hidden rounded-[1.25rem] bg-soot text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red"
            >
              <Image
                src={item.card}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(min-width:1536px) 24vw, (min-width:1024px) 31vw, (min-width:640px) 46vw, 92vw"
                className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(20_16_17/0.8))] opacity-90" />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                <span>
                  <span className="ed-mono block text-bone/70">{item.category}</span>
                  <span className="ed-title mt-1.5 block text-[1.45rem]">{item.title}</span>
                </span>
                <span className="sr-only">Open larger view</span>
                <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-bone text-ink opacity-0 transition-opacity group-hover:opacity-100">↗</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={current ? current.title : "Photo"}
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
        className="m-0 h-full max-h-none w-full max-w-none bg-coal/95 p-0 text-bone backdrop:bg-coal/80"
      >
        {current && (
          <div className="flex h-full flex-col p-[clamp(0.75rem,2vw,1.5rem)]" onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
            <div className="flex items-center justify-between gap-4">
              <p className="ed-mono text-bone/60">{(index ?? 0) + 1} / {shown.length} · {current.category}</p>
              <button type="button" onClick={close} aria-label="Close" className="grid size-11 place-items-center rounded-full bg-bone text-ink">✕</button>
            </div>
            <div className="relative my-4 min-h-0 flex-1" onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
              <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
            </div>
            <div className="flex items-center justify-between gap-4">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="grid size-11 place-items-center rounded-full border border-bone/30 hover:border-red">←</button>
              <p className="text-center">
                <span className="ed-title block text-[1.5rem]">{current.title}</span>
                <span className="mt-1 block text-[0.9rem] text-bone/65">{current.caption}</span>
              </p>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className="grid size-11 place-items-center rounded-full border border-bone/30 hover:border-red">→</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
