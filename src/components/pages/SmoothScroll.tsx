"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/animation/prefs";
import { glideTo, mountScroll } from "@/lib/animation/scroll";

/**
 * The home page's smooth scroll (Lenis, same feel) for the inner pages.
 * Same-page anchors glide too, and land below the fixed top bar: the target's
 * own scroll-margin-top is honoured (mountScroll's router lands at offset 0).
 */
export default function SmoothScroll() {
  useEffect(() => {
    const smooth = !prefersReducedMotion();
    const release = mountScroll({ smooth });
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = (event.target as HTMLElement | null)?.closest?.<HTMLAnchorElement>("a[href^='#']");
      const id = link?.getAttribute("href");
      if (!id || id === "#") return;
      const target = id === "#top" ? null : document.getElementById(decodeURIComponent(id.slice(1)));
      if (id !== "#top" && !target) return;
      event.preventDefault();
      const margin = target ? parseFloat(getComputedStyle(target).scrollMarginTop) || 0 : 0;
      const y = target ? target.getBoundingClientRect().top + window.scrollY - margin : 0;
      if (smooth) glideTo(y, Math.min(1.6, 0.6 + Math.abs(y - window.scrollY) / 4000));
      else window.scrollTo(0, y);
      history.replaceState(null, "", id === "#top" ? window.location.pathname : id);
    };
    // capture: runs before the home page's anchor router, which then stands down
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      release();
    };
  }, []);
  return null;
}
