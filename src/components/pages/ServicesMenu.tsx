"use client";

import { useEffect, useRef, useState } from "react";
import { roman } from "@/data/edition";
import { serviceHref, services, TradeCount } from "@/data/services";
import { site } from "@/data/site";

/**
 * "Services" in the top bar, with every trade in a dropdown under it.
 * Opens on hover and on keyboard focus; Esc or moving away closes it. The
 * link itself still goes to the services overview.
 */
export default function ServicesMenu({ path, className = "" }: { path?: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const timer = useRef(0);
  const current = path === site.links.services || path?.startsWith(`${site.links.services}/`);

  const show = () => { window.clearTimeout(timer.current); setOpen(true); };
  // A short grace period, so crossing the gap to the panel doesn't close it.
  const hide = () => { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setOpen(false), 160); };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <div
      className="relative"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) hide(); }}
    >
      <a
        href={site.links.services}
        aria-current={current ? "page" : undefined}
        aria-expanded={open}
        aria-controls="services-menu"
        className={`inline-flex items-center gap-1.5 transition-colors hover:text-red aria-[current=page]:text-red ${className}`}
      >
        Services
        <svg viewBox="0 0 12 12" aria-hidden className={`size-2.5 fill-none stroke-current transition-transform duration-300 ${open ? "rotate-180" : ""}`} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
        </svg>
      </a>

      <div
        id="services-menu"
        data-open={open}
        className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4 transition-[opacity,transform,visibility] duration-200 ease-out data-[open=false]:invisible data-[open=false]:translate-y-1.5 data-[open=false]:opacity-0"
      >
        <div className="w-[min(42rem,92vw)] rounded-[1.25rem] bg-bone p-2.5 text-ink shadow-[0_28px_70px_-24px_rgba(0,0,0,0.6)] ring-1 ring-ink/5">
          <ul className="grid grid-cols-2 gap-x-1">
            {services.map((service, i) => {
              const href = serviceHref(service.slug);
              return (
                <li key={service.slug}>
                  <a
                    href={href}
                    aria-current={path === href ? "page" : undefined}
                    className="group/item flex items-baseline gap-3 rounded-xl px-4 py-2.5 transition-colors hover:bg-ink/[0.06] aria-[current=page]:bg-red/10"
                  >
                    <span className="ed-serif w-7 shrink-0 text-[0.95rem] italic text-red">{roman[i]}</span>
                    <span className="min-w-0">
                      <span className="block font-medium leading-tight transition-colors group-hover/item:text-red">{service.title}</span>
                      <span className="mt-0.5 block text-[0.78rem] text-ink/50">{service.audience}</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-1.5 flex items-center justify-between gap-4 border-t border-ink/10 px-4 pb-1.5 pt-3 text-[0.85rem]">
            <span className="text-ink/55">{TradeCount} trades. One call.</span>
            <a href={site.links.services} className="inline-flex items-center gap-1.5 font-medium text-red hover:underline">
              All services
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
