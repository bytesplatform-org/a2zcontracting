/**
 * Featured projects. Every photo is A2Z's own work from the client's media
 * folder; projects are named only by what they show (no client names or
 * addresses). Width/height are the full-size file's pixels.
 */
export type Shot = {
  src: string;
  /** 1200px version for cards and thumbnails. */
  card: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type Project = {
  slug: string;
  name: string;
  /** Category label used in the gallery and grid. */
  category: string;
  discipline: string[];
  summary: string;
  solution: string;
  caseTheme: { accent: string; bg: string; fg: string };
  media: "device" | "browser";
  shots: Shot[];
  extra?: Shot[];
  link?: { label: string; href: string };
};

const shot = (path: string, width: number, height: number, alt: string, caption: string): Shot => ({
  src: `${path}.webp`,
  card: `${path}-1200.webp`,
  width,
  height,
  alt,
  caption,
});

export const projects: Project[] = [
  {
    slug: "kitchen-living",
    name: "Kitchen & Living Room",
    category: "Kitchens",
    discipline: ["Kitchen", "Living room", "Cabinets", "Tile backsplash"],
    summary: "A kitchen and living room remodeled as one open space, with white shaker cabinets and a big stone-topped island in the middle.",
    solution:
      "Chevron tile runs up behind the dark counters, the island sits under a statement light, and a timber post and beam mark where the kitchen ends and the living room starts.",
    caseTheme: { accent: "#c9a679", bg: "#141011", fg: "#f6f3f1" },
    media: "browser",
    shots: [
      shot("/projects/kitchen-living/02", 2400, 1800,
        "Remodeled kitchen with white shaker cabinets, a stone-topped island on a dark slatted base and a dining table alongside",
        "Kitchen · island and dining"),
      shot("/projects/kitchen-living/01", 1800, 2400,
        "Remodeled kitchen with white shaker cabinets, a chevron tile backsplash, stainless appliances and a stone-topped island",
        "Kitchen · cabinets and backsplash"),
      shot("/projects/kitchen-living/03", 1152, 864,
        "Open kitchen and living room with a timber post and beam between them, dark wood-look floors and a fireplace wall",
        "Through to the living room"),
    ],
  },
  {
    slug: "floor-rebuild",
    name: "Floor Rebuild",
    category: "Flooring",
    discipline: ["Flooring", "Subfloor", "Underlayment", "LVP install"],
    summary: "An open room taken back to the subfloor and laid in wood-look LVP, row by row, wall to wall.",
    solution:
      "Underlayment rolled across the whole subfloor first, then the planks locked in from the long wall out, so the finished floor runs in one straight line across the room. Baseboards go back on last.",
    caseTheme: { accent: "#c20913", bg: "#141011", fg: "#f6f3f1" },
    media: "browser",
    shots: [
      shot("/projects/floor-rebuild/02", 2400, 1800,
        "Wood-look LVP planks locked together across most of the room, with underlayment still showing by the windows",
        "Planks going down · underlayment still showing"),
      shot("/projects/floor-rebuild/01", 1800, 2400,
        "Grey underlayment rolled across the subfloor as the first rows of wood-look LVP planks go down along the wall",
        "First rows · along the long wall"),
      shot("/projects/floor-rebuild/03", 1800, 2400,
        "Finished wood-look LVP floor running across an open room, baseboards still off along the walls",
        "Finished floor · trim next"),
    ],
  },
  {
    slug: "commercial-buildout",
    name: "Commercial Build-Out",
    category: "Commercial",
    discipline: ["Metal-stud framing", "Rough-in", "Drywall", "Commercial"],
    summary: "A commercial space opened to the studs and framed back out in metal studs, walls and new door openings.",
    solution:
      "New metal-stud walls laid out and stood up around the existing plumbing, door openings framed in, and drywall run down the corridor as each section closed in. One crew from layout to board.",
    caseTheme: { accent: "#ff5a5f", bg: "#0d0c0c", fg: "#f6f3f1" },
    media: "browser",
    shots: [
      shot("/projects/commercial-buildout/01", 1800, 2400,
        "Commercial room opened to the studs, with new metal studs, exposed plumbing and a rolling scaffold in the middle",
        "Opened to the studs · scaffold in"),
      shot("/projects/commercial-buildout/03", 1800, 2400,
        "Metal-stud framing for a new interior wall and door opening inside a commercial space",
        "New wall · door opening framed"),
      shot("/projects/commercial-buildout/02", 1800, 2400,
        "Long run of new metal studs with drywall going on along a commercial corridor",
        "Corridor · drywall going on"),
    ],
  },
  {
    slug: "covered-porch",
    name: "Covered Porch",
    category: "Decks & porches",
    discipline: ["Porch", "Timber posts", "Gable roof"],
    summary: "A covered front porch with cedar timber posts and an open gable roof, built onto a metal-sided house.",
    solution:
      "Heavy timber posts carry an open gable, so the roof reads as framing rather than a box, and the porch sits square to the house it was added to.",
    caseTheme: { accent: "#c9a679", bg: "#141011", fg: "#f6f3f1" },
    media: "browser",
    shots: [
      shot("/projects/covered-porch/01", 1199, 928,
        "Covered front porch with cedar timber posts and an open gable roof on a white metal-sided house",
        "Cedar posts · open gable"),
    ],
  },
  {
    slug: "porch-roof",
    name: "Porch Roof",
    category: "Decks & porches",
    discipline: ["Porch roof", "Framing", "Metal roofing"],
    summary: "A rear porch roof stripped back to its framing and closed in again under new burgundy ribbed metal.",
    solution: "Old roofing off, framing checked with scaffold underneath, then new ribbed metal panels run edge to edge.",
    caseTheme: { accent: "#b5313a", bg: "#120f10", fg: "#f6f3f1" },
    media: "browser",
    shots: [
      shot("/projects/porch-roof/02", 1800, 2400,
        "Rear porch finished with a new burgundy ribbed metal roof under a clear sky",
        "Finished · burgundy ribbed metal"),
      shot("/projects/porch-roof/01", 1800, 2400,
        "Rear porch roof stripped back to the framing, with scaffolding set up underneath",
        "Stripped to the framing"),
    ],
  },
  {
    slug: "metal-roof",
    name: "Metal Roof",
    category: "Commercial",
    discipline: ["Metal roofing", "Ridge cap", "Commercial"],
    summary: "New burgundy ribbed metal roof panels and ridge cap on a building beside a football field.",
    solution: "Panels run from eave to ridge, then the ridge cap walked and fastened along the full length.",
    caseTheme: { accent: "#d0574f", bg: "#141011", fg: "#f6f3f1" },
    media: "browser",
    shots: [
      shot("/projects/metal-roof/01", 1170, 1560,
        "New burgundy ribbed metal roof panels on a building beside a football field",
        "Panels on · beside the field"),
      shot("/projects/metal-roof/02", 1170, 1560,
        "Crew member walking the ridge cap of a new burgundy metal roof next to a stadium",
        "Ridge cap · walked and fastened"),
    ],
  },
  {
    slug: "steps-railings",
    name: "Steps & Railings",
    category: "Outside",
    discipline: ["Handrails", "Steps", "Repairs"],
    summary: "New black metal handrails along a concrete walkway and up a set of steps on a wooded slope.",
    solution: "Rails set along the full run of the walk and the steps, so there is something to hold the whole way up.",
    caseTheme: { accent: "#9aa3a8", bg: "#121314", fg: "#f6f3f1" },
    media: "browser",
    shots: [
      shot("/projects/steps-railings/02", 1800, 2400,
        "Black metal handrails installed along concrete steps climbing a wooded slope",
        "Steps · up the slope"),
      shot("/projects/steps-railings/01", 1800, 2400,
        "New black metal handrails along a concrete walkway beside a house, with the crew packing up by the truck",
        "Walkway · rails in, crew packing up"),
    ],
  },
];

export type GalleryItem = Shot & { category: string; title: string };

const g = (s: Shot, category: string, title: string): GalleryItem => ({ ...s, category, title });

/** A gallery category as a URL hash, e.g. "Decks & porches" → "decks-and-porches". */
export const categorySlug = (category: string) => category.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Every job photo, in gallery order. */
export const gallery: GalleryItem[] = [
  ...projects.flatMap((project) => project.shots.map((s) => g(s, project.category, project.name))),
  g(shot("/services/remodels", 1217, 1638,
    "Remodeled bathroom with a floating grey vanity, black fixtures, a backlit mirror and marble-look tile floor",
    "Bathroom remodel"), "Bathrooms", "Bathroom remodel"),
  g(shot("/services/repairs", 1800, 2400,
    "Fresh drywall hung in a small laundry room, with a soffit boxed out above the washer hookups",
    "Laundry room drywall"), "Repairs", "Laundry room drywall"),
  g(shot("/services/gutters", 2400, 1800,
    "Two crew members on ladders working along the gutter line of a two-story porch",
    "Gutter line"), "Gutters", "Two-story gutter line"),
  g(shot("/services/electrical", 1800, 2400,
    "New electrical service mast and meter base mounted on a pole beside a wooded road",
    "Service mast and meter base"), "Electrical", "Service mast and meter"),
  g(shot("/services/vanity-01", 2400, 1800,
    "Wall-hung double vanity with a white top, two basins and black faucets under a wide mirror",
    "Double vanity, white top"), "Plumbing", "Double vanity, white top"),
  g(shot("/services/vanity-02", 2400, 1800,
    "Wall-hung double vanity with a stone-look top, two oval basins and black faucets under a wide mirror",
    "Double vanity, stone-look top"), "Plumbing", "Double vanity, stone-look top"),
  g(shot("/services/hvac", 1800, 2400,
    "Furnace installed against a block wall, with insulated ductwork running up from it under the floor joists",
    "Furnace and ductwork"), "HVAC", "Furnace and ductwork"),
  g(shot("/services/junk-removal", 2400, 1800,
    "A2Z Contracting dump trailer loaded with old appliances and a grill, hitched to the A2Z truck on a residential street",
    "Trailer loaded, ready to haul"), "Junk removal", "Trailer loaded"),
  g(shot("/services/plumbing", 1800, 2400,
    "Crew member on a mini skid steer digging a trench along the side of a house",
    "Trench along the house"), "Plumbing", "Trench along the house"),
  g(shot("/gallery/windows-01", 1800, 2400,
    "Pair of new white double-hung windows trimmed out in a grey-walled room",
    "Window pair, trimmed out"), "Repairs", "Window pair, trimmed out"),
  g(shot("/gallery/windows-02", 1800, 2400,
    "New white double-hung window with fresh casing and sill above an LVP floor",
    "New window, casing and sill"), "Repairs", "Casing and sill"),
  g(shot("/gallery/windows-03", 1800, 2400,
    "Tall white double-hung window trimmed out in a green-grey room",
    "Tall window, trimmed out"), "Repairs", "Tall window"),
  g(shot("/gallery/deli-canopy", 2400, 1800,
    "Crew on ladders and lifts installing a deli sign canopy inside a grocery store",
    "Deli canopy install"), "Commercial", "Deli canopy install"),
];
