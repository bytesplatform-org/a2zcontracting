/**
 * The A2Z Edition: the home page as a chaptered edition, after Shopify
 * Editions (Winter '26). Facts come from site.ts / services.ts / projects.ts
 * only; this file adds the editorial voice (titles, serif statements).
 */
import { services, TradeCount, type Service } from "./services";
import { site } from "./site";

export const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI"];

/** The serif statement under each trade's giant title. */
const statements: Record<string, string> = {
  "kitchen-remodels": "Cabinets, counters and tile, rebuilt by the trusted crew that opened it up.",
  "bathroom-remodels": "Vanities, showers and tile, plumbed, wired and finished by one crew.",
  flooring: "Old floors out, a level base in, and new planks laid row by row.",
  framing: "Wood or metal studs, framed square for homes, offices and storefronts.",
  "decks-porches": "Decks and covered porches, concrete or wood finishes to fit your needs.",
  gutters: "Five-inch seamless gutters formed on site, plus the downpipes and drainage.",
  electrical: "Wiring, fixtures and panels, done for both interior and exterior.",
  plumbing: "Supply, drain and fixture work, on the same schedule as the rest of the remodel.",
  hvac: "Heating and cooling, with furnaces and ductwork set by our own crew.",
  repairs: "Drywall, doors, trim and leaks. The whole punch list, handled.",
  "junk-removal": "Old appliances, scrap and bulky junk, loaded up and hauled away.",
  remodels: "Whole houses, basements and flips, from gut to finish with every trade in-house.",
};

export type Chapter = {
  id: string;
  numeral: string;
  /** Rail label (one or two words). */
  rail: string;
  /** Giant opener title. */
  title: string;
  statement: string;
  service: Service;
};

export const chapters: Chapter[] = services.map((service, i) => ({
  id: service.slug,
  numeral: roman[i],
  rail: service.label,
  title: service.label,
  statement: statements[service.slug] ?? service.line,
  service,
}));

/** The closing chapters carry on numbering after the last trade. */
export const closingNumerals = {
  projects: roman[chapters.length],
  area: roman[chapters.length + 1],
  estimate: roman[chapters.length + 2],
};

/** The rail: every trade, then the closing chapters. */
export const railItems = [
  ...chapters.map((c) => ({ id: c.id, label: c.rail, numeral: c.numeral })),
  { id: "projects", label: "Projects", numeral: closingNumerals.projects },
  { id: "area", label: "Service area", numeral: closingNumerals.area },
  { id: "estimate", label: "Contact", numeral: closingNumerals.estimate },
];

export const edition = {
  topLeft: "A2Z Contracting",
  season: `Est. ${site.established}`,
  /** The script line over the hero title, and the words the loader runs round the house. */
  tagline: "trusted crew, long-time partners",
  titleTop: "The",
  titleMid: ["A", "2", "Z"],
  titleBottom: "Edition",
  lede: [`One family crew. ${TradeCount} trades, in-house.`, "Homes and businesses across Southeast Ohio."],
  heroPhoto: {
    src: "/projects/covered-porch/01.webp",
    alt: "Covered front porch with cedar timber posts and an open gable roof on a white metal-sided house",
  },
  projects: {
    statement: "Work we can show you, photographed on our own job sites.",
  },
  estimate: {
    statement: "Tell us about the project. We walk it, then we quote it.",
  },
  faq: {
    statement: "Questions people ask before the first walkthrough.",
  },
};
