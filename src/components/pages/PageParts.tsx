import Image from "next/image";
import type { ReactNode } from "react";
import PageFooter from "./PageFooter";
import PageTopBar from "./PageTopBar";
import SmoothScroll from "./SmoothScroll";
import { site } from "@/data/site";

export const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden className="fill-none stroke-current" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3.2 12.8 12.8 3.2m0 0H5.4m7.4 0v7.4" />
  </svg>
);

/** Shared padding for the inner pages' sections. */
export const gutter = "px-[clamp(1.25rem,3vw,2.5rem)]";

/** The frame every inner page sits in: top bar, the page, the footer. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="edition min-h-screen">
      <SmoothScroll />
      <PageTopBar />
      <main id="top">{children}</main>
      <PageFooter />
    </div>
  );
}

/** The opening of an inner page: eyebrow, big title, a serif lede and, if given, a photo. */
export function PageHero({ eyebrow, title, lede, image, children }: {
  eyebrow: string;
  title: ReactNode;
  lede: string;
  image?: { src: string; alt: string };
  children?: ReactNode;
}) {
  return (
    <section className={`${gutter} pb-[clamp(3rem,8vh,6rem)] pt-[clamp(8rem,20vh,12rem)]`}>
      <div className={image ? "grid items-end gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]" : ""}>
        <div className="ed-page-in">
          <p className="ed-mono text-bone/55">{eyebrow}</p>
          <h1 className="ed-title mt-6 text-[clamp(3.2rem,9vw,9.5rem)]">{title}</h1>
          <p className="ed-serif mt-8 max-w-[34ch] text-[clamp(1.4rem,2.2vw,2.1rem)] text-bone/75">{lede}</p>
          {children}
        </div>
        {image && (
          <div className="ed-page-in relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-soot [animation-delay:0.15s] lg:aspect-[5/6]">
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width:1024px) 42vw, 92vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}

/** A section heading: mono eyebrow over a display line. */
export function SectionHead({ eyebrow, title, id, tone = "dark" }: { eyebrow: string; title: ReactNode; id?: string; tone?: "dark" | "light" }) {
  return (
    <div>
      <p className={`ed-mono ${tone === "dark" ? "text-bone/55" : "text-ink/55"}`}>{eyebrow}</p>
      <h2 id={id} className="ed-title mt-5 text-[clamp(2.6rem,6vw,6rem)]">{title}</h2>
    </div>
  );
}

/** The closing call to action every inner page ends on. */
export function CtaBand({ title = "Have a project in mind?", text = "Tell us where the job is and what you need. We'll walk it, then quote it." }: { title?: string; text?: string }) {
  return (
    <section aria-label="Contact us" className={`${gutter} py-[clamp(4rem,10vh,7rem)]`}>
      <div className="relative overflow-hidden rounded-[2rem] bg-red px-[clamp(1.5rem,5vw,5rem)] py-[clamp(3rem,8vw,6rem)] text-bone">
        <p className="ed-mono text-bone/70">Contact us · {site.address.city}, {site.address.region}</p>
        <h2 className="ed-title mt-5 max-w-[16ch] text-[clamp(2.6rem,6vw,6.5rem)]">{title}</h2>
        <p className="ed-serif mt-6 max-w-[34ch] text-[clamp(1.3rem,2vw,1.9rem)] text-bone/85">{text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={site.links.contact} className="inline-flex items-center gap-3 rounded-full bg-bone py-1.5 pl-6 pr-1.5 font-medium text-ink transition-colors hover:bg-paper">
            Contact us
            <span className="grid size-9 place-items-center rounded-full bg-ink text-bone [&>svg]:size-3.5"><Arrow /></span>
          </a>
          <a href={site.phoneHref} className="inline-flex items-center rounded-full border border-bone/50 px-6 py-3 font-medium transition-colors hover:bg-bone/10">Call {site.phone}</a>
        </div>
      </div>
    </section>
  );
}

/** How every job runs, from the first call to the walk at the end. */
export const jobSteps = [
  { n: "01", title: "Tell us about it", text: "Call, text or send the form with the address and what you need." },
  { n: "02", title: "We walk it, then quote it", text: "Measurements, the trades involved, a written quote and a schedule." },
  { n: "03", title: "We build it", text: "The work runs on the schedule, then we walk it with you at the end." },
];

/** The three steps on bone. */
export function StepsBand({ id = "steps-title" }: { id?: string }) {
  return (
    <section aria-labelledby={id} className={`on-bone mt-[clamp(3rem,8vh,5rem)] bg-bone ${gutter} py-[clamp(5rem,14vh,9rem)] text-ink`}>
      <SectionHead tone="light" id={id} eyebrow="How a job runs" title={<>Walk it, quote it, <span className="ed-serif italic text-red">build</span> it.</>} />
      <ol className="mt-14 grid gap-8 md:grid-cols-3">
        {jobSteps.map((step) => (
          <li key={step.n} className="border-t border-ink/15 pt-6">
            <span className="ed-mono text-red">{step.n}</span>
            <h3 className="ed-title mt-4 text-[clamp(1.8rem,2.6vw,2.6rem)]">{step.title}</h3>
            <p className="ed-serif mt-4 max-w-[30ch] text-[1.4rem] text-ink/75">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
