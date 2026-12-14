/**
 * The A to Z Edition: the home page as a chaptered edition, after Shopify
 * Editions (Winter '26). Facts come from site.ts / services.ts / projects.ts
 * only; this file adds the editorial voice (titles, serif statements).
 */
import { services, type Service } from "./services";
import { site } from "./site";

export const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

/** The serif statement under each trade's giant title. */
const statements: Record<string, string> = {
  remodels: "Kitchens, baths and basements, rebuilt by the same crew that opened them up.",
  flooring: "Old floors out, a level base in, and new planks laid row by row.",
  framing: "Wood or metal studs, framed square for homes, offices and storefronts.",
  "decks-porches": "Decks and covered porches with real timber posts, built for Ohio winters.",
  gutters: "Five-inch seamless gutters, formed on site to the length of the run.",
  electrical: "Wiring, fixtures and panels, done in-house as part of the job.",
  plumbing: "Supply, drain and fixture work, on the same schedule as the rest of the remodel.",
  repairs: "Drywall, doors, trim and leaks. The whole punch list, handled.",
  flips: "From gut to listing-ready, with every trade in-house.",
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

/** The rail: nine trades, then the closing chapters. */
export const railItems = [
  ...chapters.map((c) => ({ id: c.id, label: c.rail, numeral: c.numeral })),
  { id: "projects", label: "Projects", numeral: roman[9] },
  { id: "area", label: "Service area", numeral: roman[10] },
  { id: "estimate", label: "Estimate", numeral: roman[11] },
];

export const edition = {
  topLeft: "A2Z Contracting",
  season: `Est. ${site.established}`,
  /** The script line over the hero title, and the words the loader runs round the house. */
  tagline: "trusted crew, long-time partners",
  titleTop: "The",
  titleMid: ["A ", "to", " Z"],
  titleBottom: "Edition",
  lede: ["One family crew. Nine trades, in-house.", "Homes and businesses across Athens County."],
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
