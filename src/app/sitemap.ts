import { getSitemapPages } from "@/lib/sitemapPages";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  // Only url and lastmod: Google ignores changefreq and priority.
  return getSitemapPages();
}
