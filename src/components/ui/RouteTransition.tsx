"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { INTRO_WEBGL_MAX_WAIT_MS, shouldWaitForIntro, waitForIntroWebGLReady, setIntroLoaderWaiting, markIntroWebGLTimeout } from "@/lib/introWebGLReadiness";
import Logo from "@/components/ui/Logo";
import { site } from "@/data/site";
import styles from "./RouteTransition.module.css";

/**
 * Site loader and page transition: a wall of lap siding. Leaving a page, the
 * boards are hung from the bottom course up, each sliding in from alternating
 * sides with a red leading edge, and the logo mark settles onto the middle
 * board. The next page (a full load) opens on that same wall, then the boards
 * come down from the top, the way they went up in reverse.
 */

const BOARDS = 7;
/** Each board's own slide, and the beat between one board and the next. */
const BOARD_MS = 640;
const STAGGER_MS = 62;
/** The mark lifts off first; the top board starts moving just after. */
const MARK_MS = 300;
const BOARDS_AFTER_MS = 170;
/** The whole opening, start to finish. Leaving runs the same in reverse. */
const TOTAL_MS = BOARDS_AFTER_MS + (BOARDS - 1) * STAGGER_MS + BOARD_MS;
/** Hanging the siding (leaving) runs a little quicker than taking it down. */
const EXIT_SPEED = 1.2;
/** The wall always holds on screen for at least this beat. */
const HOLD_MS = 350;
/** The counter only appears when loading is actually taking this long. */
const COUNTER_AFTER_MS = 500;
/** Set while leaving a page, so the next one skips the full count. */
const TRANSITION_KEY = "bp:page-transition";
/** Once shown, the counter's run from 000 toward 100. */
const COUNT_MS = 900;
/** Give up waiting on slow assets; the page is usable well before this. */
const MAX_LOAD_MS = 6000;
const SCROLL_KEYS = new Set([" ", "PageUp", "PageDown", "Home", "End", "ArrowUp", "ArrowDown"]);

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Hold every intro from the first client tick (GSAP timelines, and CSS
 * animations via html[data-site-loading] in globals.css) so pages build their
 * entrances as usual but only play them once the reveal has finished.
 */
function holdIntros() {
  gsap.globalTimeline.pause();
  document.documentElement.setAttribute("data-site-loading", "");
}
function playIntros() {
  document.documentElement.removeAttribute("data-site-loading");
  gsap.globalTimeline.resume();
}
/**
 * html[data-site-transition] is present while the overlay is up (loading,
 * revealing, or hanging the boards for another page), so pointer effects such
 * as the home page's trail can stand down until the page is actually in view.
 */
function markTransition(active: boolean) {
  document.documentElement.toggleAttribute("data-site-transition", active);
}

if (typeof window !== "undefined" && !reducedMotion()) {
  markTransition(true);
  holdIntros();
  // Should the loader never mount, never leave the site frozen.
  window.setTimeout(() => {
    if (document.querySelector('[data-state="open"]') || !document.querySelector("[data-live]")) {
      markTransition(false);
      playIntros();
    }
  }, MAX_LOAD_MS + 4000);
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const easeIn = (t: number) => t ** 2;
/** Quick through the middle, soft at both ends: a board pushed into place. */
const easeInOut = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

export default function RouteTransition() {
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const boardsRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const boardWrap = boardsRef.current;
    const mark = markRef.current;
    const counter = counterRef.current;
    const reduced = reducedMotion();
    overlay?.setAttribute("data-live", "");
    // The home page has its own loader (the house outline, HomeLoader).
    const ownLoader = window.location.pathname === "/";
    if (!overlay || !boardWrap || !mark || !counter || reduced || ownLoader) {
      playIntros();
      if (overlay) overlay.dataset.state = "open";
      markTransition(false);
      return;
    }

    holdIntros();
    const boards = Array.from(boardWrap.children) as HTMLElement[];

    let disposed = false;
    let cancelLoadWait = () => {};
    let frame = 0;
    /** Where the opening stands, in ms: 0 = the wall is up, TOTAL_MS = page open. */
    let time = 0;
    let navigating = false;
    let unlockInput: (() => void) | null = null;
    /** Whether the counter came in during this load (it usually doesn't). */
    let counterShown = false;

    const setState = (state: "cover" | "flight" | "open") => {
      overlay.dataset.state = state;
      markTransition(state !== "open");
    };
    const setCounter = (value: number) => { counter.textContent = `${String(Math.round(value * 100)).padStart(3, "0")}%`; };

    /** One frame of the opening timeline (leaving plays it backwards). */
    function paint(at: number) {
      const lift = easeIn(clamp01(at / MARK_MS));
      mark!.style.opacity = String(1 - lift);
      mark!.style.transform = `translate3d(0, ${-1.25 * lift}rem, 0) scale(${1 - 0.04 * lift})`;
      if (counterShown) counter!.style.opacity = String(1 - lift);
      boards.forEach((board, i) => {
        // Down from the top course when opening; so, hung bottom-up when leaving.
        const p = easeInOut(clamp01((at - BOARDS_AFTER_MS - i * STAGGER_MS) / BOARD_MS));
        const side = i % 2 === 0 ? -1 : 1;
        board.style.transform = p > 0 ? `translate3d(${side * p * 102}%, 0, 0)` : "";
      });
    }

    function play(to: number, duration: number, done: () => void) {
      cancelAnimationFrame(frame);
      const from = time;
      const start = performance.now();
      const tick = (now: number) => {
        if (disposed) return;
        const t = duration > 0 ? clamp01((now - start) / duration) : 1;
        time = from + (to - from) * t;
        paint(time);
        if (t < 1) frame = requestAnimationFrame(tick);
        else done();
      };
      frame = requestAnimationFrame(tick);
    }

    /** Blocks user scrolling (not programmatic) while the loader is up. */
    function lockInput() {
      const block = (e: Event) => {
        if (e.cancelable) e.preventDefault();
        e.stopImmediatePropagation();
      };
      const blockKeys = (e: KeyboardEvent) => { if (SCROLL_KEYS.has(e.key)) block(e); };
      window.addEventListener("wheel", block, { passive: false, capture: true });
      window.addEventListener("touchmove", block, { passive: false, capture: true });
      window.addEventListener("keydown", blockKeys, { capture: true });
      return () => {
        window.removeEventListener("wheel", block, { capture: true });
        window.removeEventListener("touchmove", block, { capture: true });
        window.removeEventListener("keydown", blockKeys, { capture: true });
      };
    }

    function reveal() {
      paint(time);
      setState("flight");
      play(TOTAL_MS, TOTAL_MS - time, () => {
        setState("open");
        counterShown = false;
        counter!.style.opacity = "0";
        unlockInput?.();
        unlockInput = null;
        // Only now, with the page fully on screen, do its intros play.
        playIntros();
      });
    }

    /**
     * A fresh visit or refresh counts 000 → 100 over at least COUNT_MS (and
     * for as long as the page is really loading). Arriving through a page
     * transition just holds the wall for a beat, and only brings the counter
     * in if the page is genuinely still loading after COUNTER_AFTER_MS.
     */
    function load(full: boolean) {
      setState("cover");
      unlockInput = lockInput();
      const started = performance.now();
      let loaded = false;
      const waitForWebGL = shouldWaitForIntro(window.location.pathname, reduced);
      const waiting = new AbortController();
      let deadline = 0;
      cancelLoadWait = () => {
        waiting.abort();
        clearTimeout(deadline);
        if (waitForWebGL) setIntroLoaderWaiting(false);
      };
      if (waitForWebGL) setIntroLoaderWaiting(true);
      const fonts = "fonts" in document ? document.fonts.ready : Promise.resolve();
      const windowLoaded = document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => window.addEventListener("load", () => resolve(), { once: true, signal: waiting.signal }));
      const visual = waitForWebGL ? waitForIntroWebGLReady(waiting.signal) : Promise.resolve();
      const timeout = new Promise<void>(resolve => {
        deadline = window.setTimeout(() => {
          if (waitForWebGL) markIntroWebGLTimeout();
          resolve();
        }, waitForWebGL ? INTRO_WEBGL_MAX_WAIT_MS : MAX_LOAD_MS);
      });
      // All requirements share a deadline starting now, never 6s + 8s.
      void Promise.race([Promise.all([fonts, windowLoaded, visual]), timeout]).then(() => {
        if (disposed || waiting.signal.aborted) return;
        loaded = true;
        cancelLoadWait();
      });

      let counting = false;
      let shown = 0;
      const tick = (now: number) => {
        if (disposed) return;
        const elapsed = now - started;
        if (!counting && (full || (!loaded && elapsed >= COUNTER_AFTER_MS))) {
          counting = true;
          counterShown = true;
          setCounter(0);
          counter!.style.opacity = "1";
        }
        if (counting) {
          const timed = easeOut(clamp01((elapsed - (full ? 0 : COUNTER_AFTER_MS)) / COUNT_MS));
          // Creep toward 90 until everything has loaded, then finish. A full
          // load always runs the whole count; a transition's can finish early.
          const goal = loaded ? (full ? timed : 1) : Math.min(timed, 0.9);
          shown += (goal - shown) * (loaded ? 0.25 : 0.18);
          if (Math.abs(goal - shown) < 0.004) shown = goal;
          setCounter(shown);
        }
        // 0.995 already reads as 100; don't sit on it while the curve's tail settles.
        if (loaded && elapsed >= HOLD_MS && (!counting || shown >= 0.995)) {
          frame = window.setTimeout(reveal, counting ? 140 : 0) as unknown as number;
          return;
        }
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }

    /** Hangs the boards back up, then loads the next page behind them. */
    function leave(href: string) {
      navigating = true;
      // Tells the next page it was reached by a transition, not a refresh.
      try { sessionStorage.setItem(TRANSITION_KEY, "1"); } catch {}
      unlockInput?.();
      unlockInput = lockInput();
      counterShown = false;
      counter!.style.opacity = "0";
      // From a fully open page the boards start off screen.
      if (overlay!.dataset.state === "open") time = TOTAL_MS;
      paint(time);
      setState("flight");
      play(0, time / EXIT_SPEED, () => {
        setState("cover");
        window.location.assign(href);
      });
    }

    function onClick(event: MouseEvent) {
      if (navigating || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target instanceof Element) ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download") || link.hasAttribute("data-no-page-transition")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      // Same page (or just a hash on it): leave it to the page's own handling.
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;

      event.preventDefault();
      event.stopPropagation();
      navigating = true;
      // The menu closes first, then the transition plays (see HeroNav).
      const request = { handled: false, complete: () => leave(url.href) };
      window.dispatchEvent(new CustomEvent("site:close-menu-for-navigation", { detail: request }));
      if (!request.handled) request.complete();
    }

    // Back/forward cache restores the page as we left it: behind the wall.
    function onPageShow(event: PageTransitionEvent) {
      if (!event.persisted) return;
      navigating = false;
      time = 0;
      counterShown = false;
      counter!.style.opacity = "0";
      holdIntros();
      reveal();
    }

    let arrived = false;
    try {
      arrived = sessionStorage.getItem(TRANSITION_KEY) === "1";
      sessionStorage.removeItem(TRANSITION_KEY);
    } catch {}
    paint(0);
    load(!arrived);
    window.addEventListener("pageshow", onPageShow);
    document.addEventListener("click", onClick, true);
    return () => {
      disposed = true;
      cancelLoadWait();
      cancelAnimationFrame(frame);
      clearTimeout(frame);
      unlockInput?.();
      // Intros stay held: in development React remounts this straight away,
      // and the remount (not this cleanup) decides when they play.
      window.removeEventListener("pageshow", onPageShow);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  // The home page brings its own loader (HomeLoader): no siding wall there.
  if (pathname === "/") return null;
  return (
    <div ref={overlayRef} className={styles.overlay} data-state="cover" aria-hidden="true">
      <div ref={boardsRef} className={styles.boards}>
        {Array.from({ length: BOARDS }, (_, i) => (
          <div
            key={i}
            className={styles.board}
            data-side={i % 2 === 0 ? "left" : "right"}
            style={{ top: `${(i * 100) / BOARDS}%`, height: `calc(${100 / BOARDS}% + 1px)` }}
          />
        ))}
      </div>
      <div ref={markRef} className={styles.mark}>
        <Logo variant="mark" alt="" priority sizes="320px" className={styles.logo} />
        <span className={styles.caption}>Est. {site.established} · {site.address.city}, {site.address.region}</span>
      </div>
      <span ref={counterRef} className={styles.counter}>000%</span>
    </div>
  );
}
