import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Arrow, CtaBand, PageHero, PageShell, SectionHead, StepsBand, gutter } from "@/components/pages/PageParts";
import { faq } from "@/data/content";
import { chapters, roman } from "@/data/edition";
import { categorySlug, gallery, projects } from "@/data/projects";
import { inSentence, inWords, serviceGallery, serviceHref, services } from "@/data/services";
import { serviceArea, site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

/** Only the trades in services.ts exist; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

const find = (slug: string) => services.findIndex((service) => service.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services[find(slug)];
  if (!service) return {};
  const description = `${service.line} ${site.legalName}, ${site.address.city}, Ohio.`;
  const url = serviceHref(service.slug);
  return {
    title: service.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${service.title} · ${site.name}`,
      description,
      url,
      ...(service.image ? { images: [{ url: service.image.card, alt: service.image.alt }] } : {}),
    },
  };
}

/** The general questions every trade's page answers, plus the trade's own. */
const sharedQuestions = ["How do quotes work?", "How long will my project take?", "What should I have ready for the walkthrough?", "Which towns do you serve?"];
const tradeQuestions: Record<string, string[]> = {
  gutters: ["What kind of gutters do you install?"],
  electrical: ["Do you handle electrical and plumbing?"],
  plumbing: ["Do you handle electrical and plumbing?"],
  hvac: ["Do you do heating and cooling work?"],
};

const list = (text: string) => text.split(/,\s*/).filter(Boolean);

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const index = find(slug);
  const service = services[index];
  if (!service) notFound();

  const chapter = chapters[index];
  const numeral = roman[index];
  const next = services[(index + 1) % services.length];
  const others = services.map((s, i) => ({ s, i })).filter(({ s }) => s.slug !== service.slug);

  const category = serviceGallery[service.slug];
  const photos = category ? gallery.filter((item) => item.category === category && item.src !== service.image?.src).slice(0, 6) : [];
  // Two or four photos sit two-up; three, five or six, three-up.
  const threeUp = photos.length % 2 === 1 || photos.length === 6;
  const project = service.project ? projects.find((p) => p.slug === service.project) : undefined;

  const wanted = [...(tradeQuestions[service.slug] ?? []), ...sharedQuestions];
  const questions = wanted.map((q) => faq.items.find((item) => item.q === q)).filter((item) => item !== undefined);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.line,
    url: `${site.url}${serviceHref(service.slug)}`,
    serviceType: service.title,
    audience: service.audience,
    areaServed: serviceArea.map(({ town }) => ({ "@type": "City", name: `${town}, OH` })),
    provider: {
      "@type": "GeneralContractor",
      name: site.legalName,
      telephone: site.phone,
      foundingDate: String(site.established),
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: site.address.region,
        postalCode: site.address.zip,
        addressCountry: "US",
      },
    },
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        eyebrow={`Services · ${numeral} of ${roman[services.length - 1]} · ${service.audience}`}
        title={service.title}
        lede={chapter?.statement ?? service.line}
        image={service.image ? { src: service.image.src, alt: service.image.alt } : undefined}
      >
        <nav aria-label="Breadcrumb" className="ed-mono mt-8 flex flex-wrap items-center gap-2 text-bone/50">
          <a href="/" className="hover:text-red">Home</a>
          <span aria-hidden>/</span>
          <a href={site.links.services} className="hover:text-red">Services</a>
          <span aria-hidden>/</span>
          <span aria-current="page" className="text-bone/80">{service.label}</span>
        </nav>
        <div className="mt-8 flex flex-wrap gap-2">
          <a href={site.links.contact} className="btn-primary">Contact us<Arrow /></a>
          <a href={site.phoneHref} className="btn-ghost">Call {site.phone}</a>
        </div>
      </PageHero>

      {/* What the trade covers: the same facts as the overview, given room. */}
      <section aria-labelledby="included-title" className={`${gutter} border-t border-bone/12 py-[clamp(4rem,10vh,7rem)]`}>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[clamp(3rem,6vw,7rem)]">
          <SectionHead id="included-title" eyebrow={`${numeral} · ${service.label}`} title={<>What we <span className="ed-serif italic text-red">handle</span>.</>} />
          <div>
            <p className="ed-serif ed-dropcap text-[clamp(1.5rem,2.3vw,2.2rem)] text-bone/85">{service.line}</p>
            <dl className="mt-10 grid gap-10 border-t border-bone/12 pt-8 sm:grid-cols-2">
              <div>
                <dt className="ed-mono text-bone/50">Includes</dt>
                <dd className="mt-4">
                  <ul className="grid gap-2.5">
                    {list(service.spec.includes).map((item) => (
                      <li key={item} className="flex items-center gap-3 text-[1.05rem] text-bone/85">
                        <span aria-hidden className="grid size-5 shrink-0 place-items-center rounded-full bg-red/20 text-[0.65rem] text-red">✓</span>
                        {item.charAt(0).toUpperCase() + item.slice(1)}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt className="ed-mono text-bone/50">Typical scope</dt>
                <dd className="mt-4">
                  <ol className="grid gap-2.5">
                    {list(service.spec.scope).map((item, i) => (
                      <li key={item} className="flex items-baseline gap-3 text-[1.05rem] text-bone/85">
                        <span className="ed-mono w-6 shrink-0 text-red">{String(i + 1).padStart(2, "0")}</span>
                        {item.charAt(0).toUpperCase() + item.slice(1)}
                      </li>
                    ))}
                  </ol>
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="ed-mono text-bone/50">For</dt>
                <dd className="mt-2 text-[1.05rem] text-bone/85">{service.spec.for}, across {site.region}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Photos of this trade, and the featured job if there is one. */}
      {(photos.length > 0 || project) && (
        <section aria-labelledby="photos-title" className={`${gutter} border-t border-bone/12 py-[clamp(4rem,10vh,7rem)]`}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead id="photos-title" eyebrow={`From the gallery · ${category ?? service.label}`} title={<>On the <span className="ed-serif italic text-red">job</span>.</>} />
            {category && <a href={`${site.links.gallery}#${categorySlug(category)}`} className="btn-ghost">See them all in the gallery</a>}
          </div>
          {project && (
            <div className="mt-12 grid gap-4 rounded-[1.5rem] border border-bone/12 p-[clamp(1.5rem,3vw,2.5rem)] md:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] md:gap-10">
              <div>
                <p className="ed-mono text-bone/50">Featured job</p>
                <h3 className="ed-title mt-3 text-[clamp(2rem,3.4vw,3.2rem)]">{project.name}</h3>
              </div>
              <div className="ed-serif text-[clamp(1.2rem,1.6vw,1.5rem)] text-bone/80">
                <p>{project.summary}</p>
                <p className="mt-4 text-bone/60">{project.solution}</p>
              </div>
            </div>
          )}
          {photos.length > 0 && (
            <ul className={`mt-8 grid grid-cols-2 gap-3 md:gap-4 ${threeUp ? "md:grid-cols-3" : ""}`}>
              {photos.map((photo) => (
                <li key={photo.src}>
                  <figure>
                    <div className={`relative aspect-[4/5] overflow-hidden rounded-[1.1rem] bg-soot ${threeUp ? "" : "md:aspect-[5/4]"}`}>
                      <Image src={photo.card} alt={photo.alt} fill sizes={threeUp ? "(min-width:768px) 31vw, 46vw" : "46vw"} className="object-cover transition-transform duration-700 hover:scale-[1.03]" />
                    </div>
                    <figcaption className="mt-2.5 text-[0.85rem] text-bone/55">{photo.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {questions.length > 0 && (
        <section aria-labelledby="faq-title" className={`${gutter} border-t border-bone/12 py-[clamp(4rem,10vh,7rem)]`}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[clamp(3rem,6vw,7rem)]">
            <SectionHead id="faq-title" eyebrow="Questions" title={<>Before you <span className="ed-serif italic text-red">call</span>.</>} />
            <div className="border-t border-bone/12">
              {questions.map((item) => (
                <details key={item.q} className="group border-b border-bone/12">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[clamp(1.1rem,1.5vw,1.3rem)] font-medium [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full border border-bone/20 text-red transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="ed-serif max-w-[52ch] pb-6 text-[1.25rem] text-bone/75">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <StepsBand />

      {/* The other trades. */}
      <section aria-labelledby="more-title" className={`${gutter} py-[clamp(4rem,10vh,7rem)]`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead id="more-title" eyebrow="More from A2Z" title={<>The other <span className="ed-serif italic text-red">{inWords(others.length)}</span>.</>} />
          <a href={serviceHref(next.slug)} className="btn-ghost">Next: {next.title}<Arrow /></a>
        </div>
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {others.map(({ s, i }) => (
            <li key={s.slug}>
              <a href={serviceHref(s.slug)} className="group block overflow-hidden rounded-[1.25rem] border border-bone/12 transition-colors hover:border-red">
                <div className="relative aspect-[16/11] overflow-hidden bg-soot">
                  {s.image && <Image src={s.image.card} alt="" fill sizes="(min-width:1024px) 19vw, (min-width:640px) 46vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />}
                </div>
                <div className="p-5">
                  <p className="flex items-baseline justify-between gap-3">
                    <span className="ed-serif text-[1.1rem] italic text-red">{roman[i]}</span>
                    <span className="ed-mono text-bone/45">{s.audience}</span>
                  </p>
                  <h3 className="ed-title mt-2 text-[1.9rem] transition-colors group-hover:text-red">{s.label}</h3>
                  <p className="mt-2 text-[0.92rem] leading-[1.5] text-bone/65">{s.line}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand title={`Talk to us about ${inSentence(service.label)}.`} text="Tell us where the job is and what you need. We'll walk it, then quote it." />
    </PageShell>
  );
}
