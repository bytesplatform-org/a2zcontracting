"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/animation/prefs";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll entrances for the closing panel's sections. Inside it:
 * [data-rule] draws in, [data-word] rises out of its slot, [data-reveal]
 * lifts and fades in. Like StatsSection, hidden states are set up front and
 * tweened *to* rest, measured after Work's pin (refreshPriority -1).
 */
export default function Reveal({ children, className, id, label }: { children: ReactNode; className?: string; id?: string; label?: string }) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = root.current;
    if (!section || prefersReducedMotion()) return;
    const context = gsap.context(() => {
      const ease = "expo.out";
      const trigger = { trigger: section, start: "top 78%", toggleActions: "play none none reverse", refreshPriority: -1 };
      const rules = section.querySelectorAll("[data-head] [data-rule]");
      const words = section.querySelectorAll("[data-head] [data-word]");
      if (rules.length) gsap.set(rules, { scaleX: 0 });
      if (words.length) gsap.set(words, { yPercent: 115 });
      const head = gsap.timeline({ scrollTrigger: trigger });
      if (rules.length) head.to(rules, { scaleX: 1, duration: 1.4, ease: "power3.inOut" }, 0);
      if (words.length) head.to(words, { yPercent: 0, duration: 1.2, stagger: 0.05, ease }, 0.2);
      gsap.utils.toArray<HTMLElement>("[data-reveal]", section).forEach((el) => {
        gsap.set(el, { y: 28, opacity: 0 });
        gsap.to(el, {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease,
          scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none reverse", refreshPriority: -1 },
        });
      });
    }, section);
    return () => context.revert();
  }, []);
  return (
    <section ref={root} id={id} aria-labelledby={label} className={className}>
      {children}
    </section>
  );
}
