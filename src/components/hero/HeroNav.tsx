"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import NavButton from "../ui/NavButton";
import SiteMenu from "./SiteMenu";
import { estimateAnchor, sections, site } from "@/data/site";

/**
 * Deliberately not a navbar. An identity, one action, one control — thin
 * borders, no fills, no shadows, nothing that reads as a SaaS button bar.
 *
 * Fixed above the whole page, in its own layer: it never scrolls, fades or
 * takes part in any section's animation. The bar itself lets clicks through;
 * only its children catch them.
 */
export default function HeroNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [buttonActive, setButtonActive] = useState(false);
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [caseHost, setCaseHost] = useState<HTMLElement | null>(null);
  useEffect(() => {
    const moveHeader = (event: Event) => setCaseHost((event as CustomEvent<HTMLElement | null>).detail);
    window.addEventListener("work:case-header", moveHeader);
    return () => window.removeEventListener("work:case-header", moveHeader);
  }, []);
  // True while the menu is mid-animation; every toggle is ignored until it settles.
  const animating = useRef(false);
  const pendingNavigation = useRef<(() => void) | null>(null);

  const closeMenu = useCallback(() => {
    if (animating.current || !menuOpen) return;
    animating.current = true;
    setMenuOpen(false);
  }, [menuOpen]);

  const handleMenuOpened = useCallback(() => {
    if (pendingNavigation.current) {
      animating.current = true;
      setMenuOpen(false);
      return;
    }
    animating.current = false;
  }, []);

  const handleMenuClosed = useCallback(() => {
    animating.current = false;
    setButtonActive(false);
    const complete = pendingNavigation.current;
    pendingNavigation.current = null;
    complete?.();
  }, []);

  useEffect(() => {
    const closeForNavigation = (event: Event) => {
      const request = (event as CustomEvent<{ handled: boolean; complete: () => void }>).detail;
      request.handled = true;
      if (!menuOpen && !animating.current) {
        request.complete();
        return;
      }
      pendingNavigation.current = request.complete;
      if (menuOpen && !animating.current) {
        animating.current = true;
        setMenuOpen(false);
      }
    };
    window.addEventListener("site:close-menu-for-navigation", closeForNavigation);
    return () => window.removeEventListener("site:close-menu-for-navigation", closeForNavigation);
  }, [menuOpen]);

  const toggleMenu = () => {
    if (animating.current) return;
    if (menuOpen) {
      closeMenu();
      return;
    }
    animating.current = true;
    setButtonActive(true);
    setMenuOpen(true);
  };

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [closeMenu, menuOpen]);

  // The mark is bone on coal; over a bone surface (services, the stats
  // panel: data-surface="light") it turns ink. Checked on scroll and resize.
  const mark = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const el = mark.current;
    if (!el) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const hit = document.elementsFromPoint(box.left + box.width / 2, box.top + box.height / 2)
        .find(node => !node.closest("[data-hero-nav]"))
        ?.closest<HTMLElement>("[data-surface]");
      el.dataset.tone = hit?.dataset.surface === "light" ? "light" : "dark";
      // The section index and phone follow the same tone.
      const bar = el.closest<HTMLElement>("[data-hero-nav]");
      if (bar) bar.dataset.tone = el.dataset.tone;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const header = (
    <header data-hero-nav className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-3 px-[calc(var(--bp-gut)*0.6)] pt-[calc(var(--bp-gut)*0.6)] [&>*]:pointer-events-auto">
      <a
        href={onHome ? "#top" : "/"}
        aria-label={`${site.name} home`}
        ref={mark}
        data-tone="dark"
        className="flex h-11 items-center gap-2.5 rounded-full bg-paper/95 pl-1.5 pr-5 text-ink shadow-[0_8px_30px_rgb(0_0_0/0.18)] backdrop-blur transition-opacity duration-300 hover:opacity-90"
      >
        {/* TODO(client): logo files (public/brand/logo-dark.png / logo-light.png).
            Until they arrive, a text mark; never a redrawn logo. */}
        <span className="grid h-8 w-8 place-items-center rounded-full bg-red font-sans text-[0.7rem] font-bold tracking-[-0.02em] text-bone">A2Z</span>
        <span className="text-[0.95rem] font-semibold leading-none tracking-[-0.02em]">
          A2Z <span className="font-normal text-ink/60">Contracting</span>
        </span>
      </a>

      {/* The mowing site's link pill, on wide screens only. Not inside a case study. */}
      {!caseHost && <nav aria-label="Sections" className="hidden h-11 items-center rounded-full bg-paper/95 px-1.5 shadow-[0_8px_30px_rgb(0_0_0/0.18)] backdrop-blur xl:flex">
        {sections.map((section) => (
          <a
            key={section.id}
            href={onHome ? `#${section.id}` : `/#${section.id}`}
            className="rounded-full px-4 py-2 text-[0.875rem] text-ink transition-colors duration-300 hover:bg-ink/[0.07]"
          >
            {section.label}
          </a>
        ))}
      </nav>}

      <div className="relative flex items-center gap-2">
        <a href={site.phoneHref} className="hidden h-11 items-center gap-2 rounded-full bg-paper/95 px-4 text-[0.875rem] text-ink shadow-[0_8px_30px_rgb(0_0_0/0.18)] backdrop-blur transition-opacity duration-300 hover:opacity-90 lg:flex">
          <svg viewBox="0 0 16 16" aria-hidden className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="1.5"><path d="M5.2 2.5 3.4 2.6c-.6.1-1 .6-1 1.2.2 5.4 4.4 9.6 9.8 9.8.6 0 1.1-.4 1.2-1l.1-1.8-2.8-1.2-1.3 1.3a7 7 0 0 1-3.1-3.1l1.3-1.3z"/></svg>
          {site.phone}
        </a>
        <NavButton variant="action" href={onHome ? estimateAnchor : `/${estimateAnchor}`}>Free estimate</NavButton>
        <NavButton
          variant="menu"
          className="relative z-[2]"
          expanded={menuOpen}
          active={buttonActive}
          controls="site-menu"
          onClick={toggleMenu}
        >
          {buttonActive ? "Close" : "Menu"}
        </NavButton>
        <SiteMenu
          open={menuOpen}
          onClose={closeMenu}
          onOpened={handleMenuOpened}
          onClosed={handleMenuClosed}
        />
      </div>
    </header>
  );
  return caseHost ? createPortal(header, caseHost) : header;
}
