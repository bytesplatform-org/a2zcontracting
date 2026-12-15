"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { PageHero, PageShell, gutter } from "@/components/pages/PageParts";
import { site } from "@/data/site";

export const legalPages = [
  { href: site.links.privacy, label: "Privacy Policy" },
  { href: site.links.terms, label: "Terms & Conditions" },
] as const;

const slugify = (text: string) => text.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * Shared frame for the legal pages, in the inner pages' shell. The contents
 * list is read from the policy's own h2s, so it can never drift from the text.
 */
export default function LegalPage({ title, subtitle, updated, children }: {
  title: string;
  subtitle: string;
  updated: string;
  children: ReactNode;
}) {
  const prose = useRef<HTMLDivElement>(null);
  const [sections, setSections] = useState<{ id: string; text: string }[]>([]);
  const [active, setActive] = useState("");

  useEffect(() => {
    const headings = Array.from(prose.current?.querySelectorAll("h2") ?? []);
    headings.forEach((heading) => { heading.id ||= slugify(heading.textContent ?? ""); });
    setSections(headings.map((heading) => ({ id: heading.id, text: heading.textContent ?? "" })));
    // the heading nearest the top of the screen is the current one
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); }),
      { rootMargin: "-120px 0px -70% 0px" },
    );
    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, []);


  return (
    <PageShell>
      <PageHero eyebrow={`Legal · Last updated ${updated}`} title={title} lede={subtitle} />
      <div className={`${gutter} grid gap-12 border-t border-bone/12 pb-[clamp(5rem,12vh,8rem)] pt-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-[clamp(3rem,6vw,7rem)]`}>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          {sections.length > 0 && (
            <nav aria-label="On this page">
              <p className="ed-mono text-bone/50">On this page</p>
              <ol className="mt-4 flex flex-col gap-1.5 text-[0.95rem]">
                {sections.map((section, i) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      onClick={() => setActive(section.id)}
                      aria-current={active === section.id ? "true" : undefined}
                      className="flex gap-3 text-bone/60 transition-colors hover:text-bone aria-[current=true]:text-bone"
                    >
                      <span className="ed-serif w-6 shrink-0 italic text-red">{String(i + 1).padStart(2, "0")}</span>
                      {section.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <nav aria-label="Legal pages" className="mt-10">
            <p className="ed-mono text-bone/50">Policies</p>
            <ul className="mt-4 flex flex-col gap-1.5 text-[0.95rem]">
              {legalPages.map((page) => (
                <li key={page.href}><a href={page.href} className="text-bone/60 hover:text-bone">{page.label}</a></li>
              ))}
            </ul>
          </nav>
        </aside>
        <div
          ref={prose}
          className="legal-prose max-w-[44rem] text-[1.05rem] leading-[1.7] text-bone/80 [&_a]:text-bone [&_a]:underline [&_a]:decoration-red [&_a]:underline-offset-4 [&_h2]:mb-4 [&_h2]:mt-14 [&_h2]:scroll-mt-28 [&_h2]:text-[clamp(1.8rem,2.6vw,2.6rem)] [&_h2]:text-bone [&_h2:first-of-type]:mt-10 [&_li]:mt-1.5 [&_p]:mt-4 [&_strong]:text-bone [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:marker:text-red"
        >
          {children}
        </div>
      </div>
    </PageShell>
  );
}
