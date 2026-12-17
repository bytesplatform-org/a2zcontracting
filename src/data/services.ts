/**
 * The twelve A2Z services. Every list on the site (cards, form checkboxes, FAQ,
 * JSON-LD, footer) is built from this array; src/lib/coverage.ts fails the
 * build if one of them drops a service.
 */
export type Audience = "Homes & businesses" | "Homes" | "Businesses" | "Homes & investors";

export type ServiceImage = { src: string; card: string; width: number; height: number; alt: string };

export type Service = {
  slug: string;
  /** Full name, e.g. "Framing & commercial build-outs". */
  title: string;
  /** Short tile label, e.g. "Framing". */
  label: string;
  audience: Audience;
  line: string;
  spec: { for: string; includes: string; scope: string };
  /** null → dark placeholder; the photo is TODO(client). */
  image: ServiceImage | null;
  /** Matching project slug for "See it built". */
  project?: string;
  todo?: string;
};

export const services: Service[] = [
  {
    slug: "kitchen-remodels",
    title: "Kitchen remodels",
    label: "Kitchen",
    audience: "Homes & businesses",
    line: "New cabinets, counters, backsplash, floors and lighting, run start to finish by one crew.",
    spec: {
      for: "Homes & businesses",
      includes: "Cabinets, counters, islands, backsplash, floors, lighting",
      scope: "Demo, framing, electrical & plumbing, drywall, cabinets, tile, trim",
    },
    image: {
      src: "/projects/kitchen-living/01.webp",
      card: "/projects/kitchen-living/01-1200.webp",
      width: 1800,
      height: 2400,
      alt: "Remodeled kitchen with white shaker cabinets, a chevron tile backsplash, stainless appliances and a stone-topped island",
    },
    project: "kitchen-living",
  },
  {
    slug: "bathroom-remodels",
    title: "Bathroom remodels",
    label: "Bathroom",
    audience: "Homes & businesses",
    line: "Vanities, tile, showers, fixtures and lighting, from tear-out to the last bead of caulk.",
    spec: {
      for: "Homes & businesses",
      includes: "Vanities, tile, showers, fixtures, lighting",
      scope: "Demo, plumbing & electrical, drywall, tile, fixtures, trim",
    },
    image: {
      src: "/services/remodels.webp",
      card: "/services/remodels-1200.webp",
      width: 1217,
      height: 1638,
      alt: "Remodeled bathroom with a floating grey vanity, black fixtures, a backlit mirror and marble-look tile floor",
    },
  },
  {
    slug: "flooring",
    title: "Flooring",
    label: "Flooring",
    audience: "Homes & businesses",
    line: "LVP, laminate, tile and subfloor repair. Old floors out, level base in, clean finish.",
    spec: {
      for: "Homes & businesses",
      includes: "LVP, laminate, tile, subfloor repair",
      scope: "Tear-out, subfloor and levelling, underlayment, install, trim",
    },
    image: {
      src: "/projects/floor-rebuild/03.webp",
      card: "/projects/floor-rebuild/03-1200.webp",
      width: 1800,
      height: 2400,
      alt: "Finished wood-look LVP floor running across an open room, baseboards still off along the walls",
    },
    project: "floor-rebuild",
  },
  {
    slug: "framing",
    title: "Framing & commercial build-outs",
    label: "Framing",
    audience: "Businesses",
    line: "Wood and metal-stud framing, walls, offices and storefront build-outs.",
    spec: {
      for: "Businesses",
      includes: "Wood and metal-stud framing, walls, offices, storefronts",
      scope: "Layout, framing, rough-in, drywall, doors, finish",
    },
    image: {
      src: "/projects/commercial-buildout/03.webp",
      card: "/projects/commercial-buildout/03-1200.webp",
      width: 1800,
      height: 2400,
      alt: "Metal-stud framing for a new interior wall and door opening inside a commercial space",
    },
    project: "commercial-buildout",
  },
  {
    slug: "decks-porches",
    title: "Decks & porches",
    label: "Decks",
    audience: "Homes",
    line: "New decks, covered porches and timber-frame roofs, built for Ohio winters.",
    spec: {
      for: "Homes",
      includes: "New decks, covered porches, timber-frame roofs",
      scope: "Footings, framing, decking, posts, roof, railings",
    },
    image: {
      src: "/projects/covered-porch/01.webp",
      card: "/projects/covered-porch/01-1200.webp",
      width: 1199,
      height: 928,
      alt: "Covered front porch with cedar timber posts and an open gable roof on a white metal-sided house",
    },
    project: "covered-porch",
  },
  {
    slug: "gutters",
    title: "Seamless gutters",
    label: "Gutters",
    audience: "Homes & businesses",
    line: "5-inch seamless gutters formed on site to the length of the run, with downpipes and drainage.",
    spec: {
      for: "Homes & businesses",
      includes: "5-inch seamless gutters, downpipes, drainage",
      scope: "Measure, form on site, hang, downpipes, drainage, clean-up",
    },
    image: {
      src: "/services/gutters.webp",
      card: "/services/gutters-1200.webp",
      width: 2400,
      height: 1800,
      alt: "Two crew members on ladders working along the gutter line of a two-story porch",
    },
  },
  {
    slug: "electrical",
    title: "Electrical",
    label: "Electrical",
    audience: "Homes & businesses",
    line: "Wiring for remodels, fixtures, panels and repairs.",
    spec: {
      for: "Homes & businesses",
      includes: "Remodel wiring, fixtures, panels, repairs",
      scope: "Rough-in, fixtures, panel work, repairs",
    },
    image: {
      src: "/services/electrical.webp",
      card: "/services/electrical-1200.webp",
      width: 1800,
      height: 2400,
      alt: "New electrical service mast and meter base mounted on a pole beside a wooded road",
    },
    todo: "TODO(client): licensing wording for electrical work",
  },
  {
    slug: "plumbing",
    title: "Plumbing",
    label: "Plumbing",
    audience: "Homes & businesses",
    line: "Fixtures, supply and drain work for remodels and repairs.",
    spec: {
      for: "Homes & businesses",
      includes: "Fixtures, supply lines, drains",
      scope: "Rough-in, fixture sets, repairs",
    },
    image: {
      src: "/services/vanity-01.webp",
      card: "/services/vanity-01-1200.webp",
      width: 2400,
      height: 1800,
      alt: "Wall-hung double vanity with a white top, two basins and black faucets under a wide mirror",
    },
    todo: "TODO(client): licensing wording for plumbing work",
  },
  {
    slug: "hvac",
    title: "HVAC",
    label: "HVAC",
    audience: "Homes & businesses",
    line: "Heating and cooling work, including furnace and ductwork installs.",
    spec: {
      for: "Homes & businesses",
      includes: "Heating, cooling, furnace installs, ductwork",
      scope: "Furnace set, duct runs, hook-up",
    },
    image: {
      src: "/services/hvac.webp",
      card: "/services/hvac-1200.webp",
      width: 1800,
      height: 2400,
      alt: "Furnace installed against a block wall, with insulated ductwork running up from it under the floor joists",
    },
    todo: "TODO(client): licensing wording for HVAC work; confirm the full list of heating and cooling services",
  },
  {
    slug: "repairs",
    title: "General repairs",
    label: "Repairs",
    audience: "Homes & businesses",
    line: "Drywall, doors, trim, leaks: the whole punch list.",
    spec: {
      for: "Homes & businesses",
      includes: "Drywall, doors, trim, leaks",
      scope: "The whole punch list, in one visit where it fits",
    },
    image: {
      src: "/services/repairs.webp",
      card: "/services/repairs-1200.webp",
      width: 1800,
      height: 2400,
      alt: "Fresh drywall hung in a small laundry room, with a soffit boxed out above the washer hookups",
    },
  },
  {
    slug: "junk-removal",
    title: "Junk removal",
    label: "Junk removal",
    audience: "Homes & businesses",
    line: "Old appliances, scrap and bulky junk, loaded on our trailer and hauled away.",
    spec: {
      for: "Homes & businesses",
      includes: "Old appliances, scrap, bulky items",
      scope: "Load, haul away, clean up",
    },
    image: {
      src: "/services/junk-removal.webp",
      card: "/services/junk-removal-1200.webp",
      width: 2400,
      height: 1800,
      alt: "A2Z Contracting dump trailer loaded with old appliances and a grill, hitched to the A2Z truck on a residential street",
    },
    todo: "TODO(client): confirm what junk removal takes and doesn't take",
  },
  {
    slug: "remodels",
    title: "Remodels",
    label: "Remodels",
    audience: "Homes & investors",
    line: "Whole-house remodels, basements and flips, from gut to move-in or listing-ready.",
    spec: {
      for: "Homes & investors",
      includes: "Whole-house remodels, basements, flips, every trade in-house",
      scope: "Gut, rebuild, finish, move-in or listing-ready",
    },
    // Stand-in until whole-house before/after photos arrive (TODO(client)): the porch-roof tear-out.
    image: {
      src: "/projects/porch-roof/01.webp",
      card: "/projects/porch-roof/01-1200.webp",
      width: 1800,
      height: 2400,
      alt: "Rear porch roof stripped back to the framing, with scaffolding set up underneath",
    },
    todo: "TODO(client): whole-house remodel / flip before-and-after photos",
  },
];

export const serviceTitles = services.map((service) => service.title);

const numberWords = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen"];
/** A count spelled out, e.g. 11 → "eleven". */
export const inWords = (n: number) => numberWords[n] ?? String(n);
/** How many trades there are, for copy: "eleven" / "Eleven". */
export const tradeCount = inWords(services.length);
export const TradeCount = tradeCount.charAt(0).toUpperCase() + tradeCount.slice(1);

/** A title or label inside a sentence: lowercase, but HVAC keeps its capitals. */
export const inSentence = (name: string) => (name === name.toUpperCase() ? name : name.toLowerCase());

/** Each trade's own page. */
export const serviceHref = (slug: string) => `/services/${slug}`;

/** Which gallery category holds each trade's photos (none yet for whole-house remodels). */
export const serviceGallery: Record<string, string | undefined> = {
  "kitchen-remodels": "Kitchens",
  "bathroom-remodels": "Bathrooms",
  flooring: "Flooring",
  framing: "Commercial",
  "decks-porches": "Decks & porches",
  gutters: "Gutters",
  electrical: "Electrical",
  plumbing: "Plumbing",
  hvac: "HVAC",
  repairs: "Repairs",
  "junk-removal": "Junk removal",
};
