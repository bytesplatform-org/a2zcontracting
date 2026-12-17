import type { Metadata } from "next";
import GalleryGrid from "@/components/pages/GalleryGrid";
import { CtaBand, PageHero, PageShell, gutter } from "@/components/pages/PageParts";
import { gallery } from "@/data/projects";
import { site } from "@/data/site";

const description = `Photos from ${site.name}'s own job sites around ${site.address.city} and Southeast Ohio: floors, build-outs, porches, roofs, kitchens, bathrooms, gutters, electrical, plumbing, HVAC and repairs.`;

export const metadata: Metadata = {
  title: "Gallery",
  description,
  alternates: { canonical: site.links.gallery },
  openGraph: { title: `Gallery · ${site.name}`, description, url: site.links.gallery },
};

export default function GalleryPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Gallery · Our own job sites"
        title={<>Work we can <span className="ed-serif italic text-red">show</span> you.</>}
        lede="Every photo here is A2Z's own work around Southeast Ohio. Filter by trade, or tap any photo for a closer look."
      />
      <section aria-label="Photos" className={gutter}>
        <GalleryGrid items={gallery} />
      </section>
      <CtaBand title="Your project next?" text="Like what you see? Tell us about your job and we'll come walk it." />
    </PageShell>
  );
}
