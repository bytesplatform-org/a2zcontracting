import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, PageHero, PageShell, SectionHead, gutter } from "@/components/pages/PageParts";
import { services } from "@/data/services";
import { serviceArea, site } from "@/data/site";

const description = `${site.legalName} is a family-run contractor in ${site.address.city}, Ohio, established in ${site.established}. Kitchen and bathroom remodels, flooring, framing, decks, gutters, electrical, plumbing, HVAC, repairs, junk removal and whole-house remodels for homes and businesses across Southeast Ohio.`;

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: site.links.about },
  openGraph: { title: `About · ${site.name}`, description, url: site.links.about },
};

// TODO(client): owners' names, roles and portraits. Until then the page names no one.
const ways = [
  {
    title: "One number to call",
    text: `Call or text ${site.phone}. You talk to the family that runs the jobs, from the first question to the last walkthrough.`,
  },
  {
    title: "We walk it, then we quote it",
    text: "We come out, measure and look at the job with you. Then you get a written quote and a schedule, not a guess over the phone.",
  },
  {
    title: "A trusted crew, long-time partners",
    text: "Our own crew runs the job, alongside the same partners we have worked with for years. You know who is coming, and they know how we work.",
  },
  {
    title: "Homes and businesses",
    text: "Kitchens, baths and floors for homeowners. Framing, build-outs and storefronts for businesses. Flips for investors.",
  },
];

const steps = [
  { n: "01", title: "Tell us about it", text: "Call, text or send the form. Tell us where the job is and what you need, with photos if you have them." },
  { n: "02", title: "We walk it, then quote it", text: "We measure and look at it with you, then send a written quote and a schedule." },
  { n: "03", title: "We build it", text: "The work runs on the schedule, and we walk it with you at the end." },
];

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow={`About A2Z Contracting · Est. ${site.established}`}
        title={<>Family-run,<br /><span className="ed-serif italic text-red">Nelsonville</span> built.</>}
        lede={`A family-run contractor based in ${site.address.city}, Ohio. Since ${site.established} we have been remodeling, framing, flooring and fixing homes and businesses across Southeast Ohio.`}
        image={{ src: "/brand/truck.webp", alt: "A2Z Contracting truck with a ladder rack, towing an equipment trailer on a residential street" }}
      />

      {/* the numbers, all from site facts */}
      <section aria-label="A2Z in numbers" className={gutter}>
        <dl className="grid grid-cols-2 overflow-hidden rounded-[1.25rem] border border-bone/15 bg-soot/40 lg:grid-cols-4">
          {[
            { value: String(site.established), label: "Established" },
            { value: String(services.length).padStart(2, "0"), label: "Trades" },
            { value: String(serviceArea.length).padStart(2, "0"), label: "Towns we work in" },
            { value: "02", label: "Homes & businesses" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col border-b border-l border-bone/10 p-[clamp(1.25rem,2.4vw,2rem)] lg:border-b-0">
              <dd className="ed-title text-[clamp(3rem,6vw,6rem)] leading-none">{stat.value}</dd>
              <dt className="ed-mono mt-4 text-bone/55">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* how we work */}
      <section aria-labelledby="ways-title" className={`${gutter} py-[clamp(5rem,14vh,9rem)]`}>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead id="ways-title" eyebrow="How we work" title={<>The way a job <span className="ed-serif italic text-red">should</span> go.</>} />
          </div>
          <ol className="grid gap-px overflow-hidden rounded-[1.25rem] bg-bone/10 sm:grid-cols-2">
            {ways.map((way, i) => (
              <li key={way.title} className="bg-coal p-[clamp(1.5rem,3vw,2.5rem)]">
                <span className="ed-serif text-[2.4rem] italic leading-none text-red">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="ed-title mt-6 text-[clamp(1.7rem,2.4vw,2.4rem)]">{way.title}</h3>
                <p className="mt-4 text-[1rem] leading-[1.6] text-bone/70">{way.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* the three steps, on bone */}
      <section aria-labelledby="steps-title" className={`on-bone bg-bone ${gutter} py-[clamp(5rem,14vh,9rem)] text-ink`}>
        <SectionHead tone="light" id="steps-title" eyebrow="From the first call" title={<>Three steps, <span className="ed-serif italic text-red">start</span> to finish.</>} />
        <ol className="mt-14 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.n} className="border-t border-ink/15 pt-6">
              <span className="ed-mono text-red">{step.n}</span>
              <h3 className="ed-title mt-4 text-[clamp(1.8rem,2.6vw,2.6rem)]">{step.title}</h3>
              <p className="ed-serif mt-4 max-w-[30ch] text-[1.4rem] text-ink/75">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* where we work, and the family's other company */}
      <section aria-labelledby="area-title" className={`${gutter} py-[clamp(5rem,14vh,9rem)]`}>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead id="area-title" eyebrow="Where we work" title={<>Based in {site.address.city}.</>} />
            <p className="ed-serif mt-6 max-w-[32ch] text-[1.6rem] text-bone/75">Home base is {site.address.street}. We work across Southeast Ohio and the towns around it.</p>
            <ul className="mt-10 flex flex-wrap gap-2">
              {serviceArea.map((t) => (
                <li key={t.town} className="rounded-full border border-bone/20 px-4 py-2 text-[0.95rem]">{t.town}</li>
              ))}
            </ul>
            <a href={site.address.map} target="_blank" rel="noopener" className="mt-8 inline-block text-[0.95rem] underline decoration-red underline-offset-4 hover:text-red">Open in Google Maps ↗</a>
          </div>
          <a href={site.sister.href} target="_blank" rel="noopener" className="group relative block min-h-[24rem] overflow-hidden rounded-[1.5rem]">
            <Image src="/brand/sister-lawn.webp" alt="Freshly striped lawn in front of a two-story house" fill sizes="(min-width:1024px) 46vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgb(20_16_17/0.85))]" />
            <div className="absolute inset-x-0 bottom-0 p-[clamp(1.25rem,3vw,2.5rem)]">
              <p className="ed-mono text-bone/70">Same family</p>
              <p className="ed-title mt-3 text-[clamp(2rem,3.4vw,3.4rem)]">Need mowing or snow plowing?</p>
              <p className="mt-3 text-bone/80">{site.sister.name} ↗</p>
            </div>
          </a>
        </div>
      </section>

      <CtaBand />
    </PageShell>
  );
}
