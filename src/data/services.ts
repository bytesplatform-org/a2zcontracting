/**
 * The nine A2Z services. Every list on the site (cards, form checkboxes, FAQ,
 * JSON-LD, footer) is built from this array; src/lib/coverage.ts fails the
 * build if one of them drops a service.
 */
export type Audience = "Homes & businesses" | "Homes" | "Businesses" | "Investors";

export type ServiceImage = { src: string; card: string; width: number; height: number; alt: string };

export type Service = {
  slug: string;
  /** Full name, e.g. "Framing & commercial build-outs". */
  title: string;
  /** Single-word tile label, e.g. "Framing". */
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
    slug: "remodels",
    title: "Remodels",
    label: "Remodels",
    audience: "Homes & businesses",
    line: "Kitchens, baths, basements and whole-house remodels, run start to finish by one crew.",
    spec: {
      for: "Homes & businesses",
      includes: "Kitchens, baths, basements, whole-house remodels",
      scope: "Demo, framing, electrical & plumbing, drywall, floors, trim",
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
    line: "5-inch seamless gutters formed on site to the length of the run.",
    spec: {
      for: "Homes & businesses",
      includes: "5-inch seamless gutters, downspouts",
      scope: "Measure, form on site, hang, downspouts, clean-up",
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
    // Stand-in until a plumbing photo arrives (TODO(client)): trench work along a house.
    image: {
      src: "/services/plumbing.webp",
      card: "/services/plumbing-1200.webp",
      width: 1800,
      height: 2400,
      alt: "Crew member on a mini skid steer digging a trench along the side of a house",
    },
    todo: "TODO(client): licensing wording for plumbing work; a real plumbing photo",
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
    slug: "flips",
    title: "House flipping",
    label: "Flips",
    audience: "Investors",
    line: "All-inclusive renovation for flips, from gut to listing-ready.",
    spec: {
      for: "Investors",
      includes: "All-inclusive renovation, every trade in-house",
      scope: "Gut, rebuild, finish, listing-ready",
    },
    // Stand-in until flip before/after photos arrive (TODO(client)): the porch-roof tear-out.
    image: {
      src: "/projects/porch-roof/01.webp",
      card: "/projects/porch-roof/01-1200.webp",
      width: 1800,
      height: 2400,
      alt: "Rear porch roof stripped back to the framing, with scaffolding set up underneath",
    },
    todo: "TODO(client): flip before/after photos",
  },
];

export const serviceTitles = services.map((service) => service.title);

/** Each trade's own page. */
export const serviceHref = (slug: string) => `/services/${slug}`;

/** Which gallery category holds each trade's photos (none yet for flips). */
export const serviceGallery: Record<string, string | undefined> = {
  remodels: "Remodels",
  flooring: "Flooring",
  framing: "Commercial",
  "decks-porches": "Decks & porches",
  gutters: "Gutters",
  electrical: "Electrical",
  plumbing: "Plumbing",
  repairs: "Repairs",
};
