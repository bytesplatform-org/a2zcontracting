import type { Metadata } from "next";
import Image from "next/image";
import { Arrow, CtaBand, PageHero, PageShell, StepsBand, gutter } from "@/components/pages/PageParts";
import { chapters } from "@/data/edition";
import { categorySlug, gallery } from "@/data/projects";
import { inSentence, serviceGallery, serviceHref, services, TradeCount } from "@/data/services";
import { site } from "@/data/site";

const description = `Kitchen and bathroom remodels, flooring, framing and build-outs, decks and porches, seamless gutters, electrical, plumbing, HVAC, repairs, junk removal and whole-house remodels. ${site.legalName}, ${site.address.city}, Ohio.`;

export const metadata: Metadata = {
  title: "Services",
  description,
  alternates: { canonical: site.links.services },
  openGraph: { title: `Services · ${site.name}`, description, url: site.links.services },
};

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow={`Services · ${site.address.city}, Ohio`}
        title={<>{TradeCount} trades.<br /><span className="ed-serif italic text-red">One</span> call.</>}
        lede="From the frame to the finish, for homes, businesses and investors across Southeast Ohio."
      >
        {/* the index: one chip per trade, each jumps to its section */}
        <nav aria-label="Services on this page" className="mt-10 flex flex-wrap gap-2">
          {services.map((service, i) => (
            <a key={service.slug} href={`#${service.slug}`} className="flex items-baseline gap-2 rounded-full border border-bone/20 px-4 py-2 text-[0.95rem] transition-colors hover:border-red hover:text-red">
              <span className="ed-serif text-[0.85rem] italic text-red">{chapters[i]?.numeral}</span>
              {service.label}
            </a>
          ))}
        </nav>
      </PageHero>

      <div className={`${gutter} flex flex-col`}>
        {services.map((service, i) => {
          const chapter = chapters[i];
          const scope = service.spec.scope.split(/,\s*/);
          const filter = serviceGallery[service.slug];
          const hasPhotos = filter && gallery.some((item) => item.category === filter);
          return (
            <section
              key={service.slug}
              id={service.slug}
              aria-labelledby={`${service.slug}-title`}
              className="grid scroll-mt-24 items-center gap-10 border-t border-bone/12 py-[clamp(3.5rem,9vh,6rem)] md:grid-cols-2 md:gap-[clamp(2.5rem,5vw,6rem)]"
            >
              <div className={`relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-soot md:aspect-[5/6] ${i % 2 ? "md:order-2" : ""}`}>
                {service.image ? (
                  <Image src={service.image.card} alt={service.image.alt} fill sizes="(min-width:768px) 45vw, 92vw" className="object-cover" />
                ) : (
                  // TODO(client): a photo for this trade
                  <div className="grid h-full place-items-center text-[0.85rem] text-bone/50">Photo coming soon</div>
                )}
              </div>
              <div className="max-w-[38rem]">
                <p className="flex items-baseline gap-4">
                  <span className="ed-serif text-[clamp(2.6rem,5vw,4.5rem)] italic leading-none text-red">{chapter?.numeral}</span>
                  <span className="ed-mono text-bone/55">{service.audience}</span>
                </p>
                <h2 id={`${service.slug}-title`} className="ed-title mt-4 text-[clamp(2.6rem,5.4vw,5.5rem)]"><a href={serviceHref(service.slug)} className="transition-colors hover:text-red">{service.title}</a></h2>
                <p className="ed-serif ed-dropcap mt-6 text-[clamp(1.4rem,2vw,1.9rem)] text-bone/80">{chapter?.statement ?? service.line}</p>
                <dl className="mt-8 grid gap-5 border-t border-bone/12 pt-6 text-[0.98rem] sm:grid-cols-2">
                  <div>
                    <dt className="ed-mono text-bone/50">Includes</dt>
                    <dd className="mt-2 leading-[1.55] text-bone/80">{service.spec.includes}</dd>
                  </div>
                  <div>
                    <dt className="ed-mono text-bone/50">Typical scope</dt>
                    <dd className="mt-2">
                      <ul className="grid gap-1">
                        {scope.map((item) => (
                          <li key={item} className="flex items-center gap-2 text-bone/80">
                            <span aria-hidden className="grid size-4 shrink-0 place-items-center rounded-full bg-red/20 text-[0.6rem] text-red">✓</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
                <div className="mt-8 flex flex-wrap gap-2">
                  <a href={serviceHref(service.slug)} className="btn-primary">More on {inSentence(service.label)}<Arrow /></a>
                  <a href={site.links.contact} className="btn-ghost">Contact us</a>
                  {hasPhotos && <a href={`${site.links.gallery}#${categorySlug(filter)}`} className="btn-ghost">See the photos</a>}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <StepsBand />

      <CtaBand title="Not sure which trade you need?" text="Tell us what's going on and we'll work it out when we walk it." />
    </PageShell>
  );
}
