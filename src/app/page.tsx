import type { Metadata } from "next";
import EditionExperience from "@/components/edition/EditionExperience";
import { homeDescription, homeTitle } from "@/data/meta";
import { site } from "@/data/site";
import { coverageChecked } from "@/lib/coverage";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_US", siteName: site.name, title: homeTitle, description: homeDescription, url: "/" },
  twitter: { title: homeTitle, description: homeDescription },
};

export default function HomePage() {
  // Importing coverage runs its assertions at build time; this keeps the import.
  if (!coverageChecked) return null;
  return <EditionExperience />;
}
