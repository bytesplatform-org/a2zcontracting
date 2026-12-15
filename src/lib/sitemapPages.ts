import pageDates from "@/data/pageDates.json";
import { serviceHref, services } from "@/data/services";
import { pageLinks, site } from "@/data/site";

/**
 * Every page the sitemap lists, with the date its content last changed.
 * Dates come from src/data/pageDates.json (scripts/page-dates.mjs).
 */
export type SitemapPage = { url: string; lastModified: Date };

const dates: Record<string, { lastmod: string }> = pageDates;

const page = (path: string): SitemapPage => ({
  url: path === "/" ? site.url : `${site.url}${path}`,
  lastModified: new Date(dates[path]?.lastmod ?? Date.now()),
});

export function getSitemapPages(): SitemapPage[] {
  return [page("/"), ...pageLinks.map((link) => page(link.href)), ...services.map((service) => page(serviceHref(service.slug))), page(site.links.privacy), page(site.links.terms)];
}
