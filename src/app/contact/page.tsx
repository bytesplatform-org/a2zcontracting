import type { Metadata } from "next";
import { PageHero, PageShell, SectionHead, gutter } from "@/components/pages/PageParts";
import { EstimateForm } from "@/components/sections/panel/Contact";
import { serviceArea, site } from "@/data/site";

const description = `Contact ${site.legalName} in ${site.address.city}, Ohio. Call or text ${site.phone}, email us, or send the form and we'll get back to you.`;

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: site.links.contact },
  openGraph: { title: `Contact · ${site.name}`, description, url: site.links.contact },
};

// TODO(client): business hours. Until confirmed, the page shows none.
const channels = [
  { label: "Call", value: site.phone, note: "The fastest way to reach us.", href: site.phoneHref },
  { label: "Text", value: "Send a text", note: "Photos of the job help.", href: site.smsHref },
  { label: "Email", value: "Email us", note: "Plans, lists and longer notes.", href: `mailto:${site.email}` },
  { label: "Follow", value: "Facebook", note: "Recent jobs and updates.", href: site.social.facebook, external: true },
];

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow={`Contact · ${site.address.city}, Ohio`}
        title={<>Let&rsquo;s <span className="ed-serif italic text-red">talk</span>.</>}
        lede="Send the address, what you need done and the best way to reach you. We'll get back to you, and we walk every job before we quote it."
      />

      {/* the ways to reach us */}
      <section aria-label="Ways to reach us" className={gutter}>
        <ul className="grid gap-px overflow-hidden rounded-[1.25rem] bg-bone/10 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((c) => (
            <li key={c.label} className="bg-coal">
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener" } : {})}
                className="group flex h-full flex-col p-[clamp(1.25rem,2.4vw,2rem)] transition-colors hover:bg-soot"
              >
                <span className="ed-mono text-bone/50">{c.label}</span>
                <span className="ed-title mt-5 text-[clamp(1.7rem,2.4vw,2.4rem)] transition-colors group-hover:text-red">{c.value}{c.external ? " ↗" : ""}</span>
                <span className="mt-2 text-[0.95rem] text-bone/60">{c.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* the form, and where we are */}
      <section aria-labelledby="contact-form-heading" className={`${gutter} py-[clamp(4rem,10vh,7rem)]`}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="on-bone rounded-[1.75rem] bg-bone p-[clamp(1.5rem,4vw,3.5rem)] text-ink">
            <EstimateForm idPrefix="page-" headingId="contact-form-heading" />
          </div>
          <div className="flex flex-col gap-8">
            <div>
              <SectionHead eyebrow="Visit" title="Find us." />
              <address className="ed-serif mt-6 text-[1.7rem] not-italic leading-[1.15] text-bone/80">
                {site.legalName}<br />{site.address.street}<br />{site.address.city}, {site.address.region} {site.address.zip}
              </address>
              <a href={site.address.map} target="_blank" rel="noopener" className="mt-4 inline-block text-[0.95rem] underline decoration-red underline-offset-4 hover:text-red">Get directions ↗</a>
            </div>
            <div className="relative min-h-[18rem] flex-1 overflow-hidden rounded-[1.5rem] border border-bone/10 bg-soot">
              <iframe
                title={`Map: ${site.address.street}, ${site.address.city}`}
                src={site.address.embed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full grayscale-[0.4]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* service area */}
      <section aria-labelledby="area-title" className={`on-bone bg-bone ${gutter} py-[clamp(4rem,10vh,7rem)] text-ink`}>
        <SectionHead tone="light" id="area-title" eyebrow="Service area" title={<>Based in {site.address.city}. Working across <span className="ed-serif italic text-red">Southeast Ohio</span>.</>} />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-[1.25rem] bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {serviceArea.map((t) => (
            <li key={t.town} className="bg-bone p-6">
              <p className="ed-title text-[1.8rem]">{t.town}</p>
              <p className="mt-2 text-[0.95rem] leading-[1.5] text-ink/65">{t.line}</p>
            </li>
          ))}
          <li className="bg-bone p-6 text-[0.95rem] text-ink/60">Not sure you&rsquo;re in range? Call or text <a href={site.phoneHref} className="underline decoration-red underline-offset-4">{site.phone}</a>.</li>
        </ul>
      </section>
    </PageShell>
  );
}
