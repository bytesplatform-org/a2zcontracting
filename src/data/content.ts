/**
 * Section copy for the one-page site. Facts come only from site.ts; anything
 * unconfirmed is TODO(client) and renders nothing.
 */
import { inSentence, services, tradeCount, TradeCount } from "./services";
import { serviceArea, site } from "./site";

export const hero = {
  lines: ["Built right,", "in-house,", "for your"],
  rotating: ["kitchen", "floors", "deck", "storefront", "gutters", "flip"],
  descriptor:
    "Family-run contractor for homes and businesses across Nelsonville and Southeast Ohio: remodels, flooring, framing, decks, gutters, electrical, plumbing and HVAC, one crew.",
  tagline: ["Bold work.", "Clean finish."],
  ctaEstimate: "Contact us",
  ctaWork: "See the Work",
  cue: "Scroll to discover",
};

/** The framed hero's photo, red callout card and two bottom cards (mowing site). */
export const heroCopy = {
  eyebrow: "Family-run · Nelsonville, Ohio",
  photo: {
    src: "/projects/covered-porch/01.webp",
    alt: "Covered front porch with cedar timber posts and an open gable roof on a white metal-sided house",
  },
  callout: {
    title: "One crew, every trade.",
    text: "Framing, floors, wiring and plumbing, done in-house. Nobody subbed out.",
    image: { src: "/brand/truck-1200.webp", alt: "A2Z Contracting truck towing an equipment trailer on a residential street" },
  },
  cards: [
    {
      kicker: "Homes",
      title: "Inside & out",
      text: "Remodels, floors, decks, gutters.",
      href: "#work",
      image: { src: "/projects/floor-rebuild/02-1200.webp", alt: "Wood-look LVP floor being laid across a room" },
    },
    {
      kicker: "Businesses",
      title: "Build-outs",
      text: "Framing, storefronts, repairs.",
      href: "#projects",
      image: { src: "/gallery/deli-canopy-1200.webp", alt: "Crew on lifts building a deli canopy inside a store" },
    },
  ],
};

export const stats = [
  { value: String(services.length).padStart(2, "0"), label: "Trades in-house", short: "Trades in-house" },
  { value: "01", label: "Crew, start to finish", short: "Crew, start to finish" },
  { value: "02", label: "Homes & businesses", short: "Homes & businesses" },
  { value: "00", label: "Subcontractor markup", short: "Sub markup" },
];

export const philosophy = {
  eyebrow: "00 — Philosophy",
  heading: "Most local outfits sub this work out. We do it ourselves.",
  pillars: [
    {
      word: "In-House.",
      text: "We don't sub it out. On homes and businesses alike, the framing, the floors, the wiring and the plumbing are done by the same family-run crew, so you're not paying a markup on every trade. That's better value, and one number to call.",
    },
    {
      word: "Start-to-Finish.",
      text: "One crew from demo to trim. The people who open the walls are the people who close them, so nothing gets lost between trades and nobody blames the last guy.",
    },
    {
      word: "Straight.",
      text: "We walk it, we quote it, and we do what we quoted. If something behind the wall changes the job, you hear about it before the work changes.",
    },
  ],
};

export const workTabs = {
  eyebrow: "01 — The Work",
  heading: "Inside, outside, and the storefront too.",
  tabs: [
    {
      letter: "A",
      name: "Inside",
      heading: "Rooms rebuilt from the floor up.",
      features: ["Kitchen and bathroom remodels", "Flooring: LVP, laminate, tile, subfloor", "Electrical & plumbing for the remodel"],
      image: {
        src: "/projects/floor-rebuild/03.webp",
        width: 1800,
        height: 2400,
        alt: "Finished wood-look LVP floor running across an open room, baseboards still off along the walls",
      },
      caption: "Bedroom floor, rebuilt from the joists up.",
    },
    {
      letter: "B",
      name: "Outside",
      heading: "Built for Ohio winters.",
      features: ["Decks & covered porches", "5-inch seamless gutters, formed on site", "Repairs: doors, trim, leaks"],
      image: {
        src: "/projects/covered-porch/01.webp",
        width: 1199,
        height: 928,
        alt: "Covered front porch with cedar timber posts and an open gable roof on a white metal-sided house",
      },
      caption: "Covered porch, timber posts and gable roof.",
    },
    {
      letter: "C",
      name: "Commercial",
      heading: "Framed, closed in, open for business.",
      features: ["Wood and metal-stud framing", "Build-outs & storefronts", "Flips for investors, gut to listing-ready"],
      image: {
        src: "/projects/commercial-buildout/01.webp",
        width: 1800,
        height: 2400,
        alt: "Commercial room opened to the studs, with new metal studs, exposed plumbing and a rolling scaffold in the middle",
      },
      caption: "Commercial build-out, framed to finished.",
    },
  ],
};

export const servicesCopy = {
  eyebrow: "02 — Services",
  heading: "we build.",
  intro: `${TradeCount} trades for homes and businesses, one crew. Pick one to see what it covers.`,
  seeIt: "See it built",
};

export const approach = {
  eyebrow: "03 — Our Approach",
  heading: "One crew plans it — the same crew builds it.",
  items: [
    { tag: "Direction", title: "Walk It Before We Quote", text: "Every quote starts on site. We measure, look behind what we can, and write down what the job really needs before a number goes on paper." },
    { tag: "System", title: "Every Trade, One Crew", text: "Framing, floors, electrical, plumbing, drywall and trim run on one schedule, so there's no waiting on a sub who's booked somewhere else." },
    { tag: "System", title: "Right Material, Right Spot", text: "Underlayment where the floor needs it, metal studs where the code or the space calls for them, seamless gutter cut to the length of the run." },
    { tag: "Resolution", title: "The Finish Is the Job", text: "Trim tight, lines straight, site swept. The walkthrough at the end is where we show you, not where you find the list." },
  ],
};

export const reel = {
  lines: ["On the job.", "Start to finish."],
  lede: "Real footage from our own job sites.",
  cta: "See the projects",
  // TODO(client): LVP time-lapse, metal roof and build-out reels from Facebook.
};

export const projectsCopy = {
  eyebrow: "04 — Featured Projects",
  heading: "Work we can show you.",
  // TODO(client): more projects (flip before/after, kitchen, deck) as photos arrive.
};

export const audiences = {
  eyebrow: "05 — Who We Build For",
  heading: "One contractor, four kinds of job.",
  items: [
    { name: "Homeowners", intro: "The whole house, one contractor.", features: ["Remodels", "Floors", "Decks & porches", "Gutters"], bestFor: "One contractor for the whole house" },
    { name: "Businesses", intro: "Build-outs that open on time.", features: ["Build-outs & storefronts", "Framing", "Repairs"], bestFor: "Opening on schedule" },
    { name: "Investors", intro: "Flips with every trade in-house.", features: ["Remodels", "Flips, gut to listing-ready"], bestFor: "One crew from gut to listing" },
    { name: "Landlords & property managers", intro: "Turnovers and repairs without the runaround.", features: ["Repairs", "Turnovers", "Gutters"], bestFor: "One number to call" },
  ],
};

export const process = {
  eyebrow: "06 — Process",
  heading: "Three steps, one crew.",
  stages: [
    { title: "Tell Us", text: "Call, text or send the form. Tell us where the job is and what you need.", scope: ["Address", "What you need", "Photos if you have them"] },
    { title: "We Walk It, Then Quote It", text: "We come out, measure and look at it with you, then you get a written quote and a schedule.", scope: ["Measurements", "Trades needed", "Written quote", "Schedule"] },
    { title: "One Crew Builds It", text: "The same crew runs it start to finish, then walks it with you at the end.", scope: ["Demo", "Rough-in", "Close-in", "Finish", "Clean-up", "Walkthrough"] },
  ],
};

export const galleryCopy = { eyebrow: "07 — Gallery", heading: "From the job site.", prompt: "Swipe" };

export const crew = {
  eyebrow: "08 — Crew",
  heading: "Family-run.",
  // TODO(client): owners' names, roles and 4:5 portraits.
  card: {
    title: "The A2Z crew",
    role: "Family-run, Nelsonville",
    image: {
      src: "/brand/truck.webp",
      width: 2316,
      height: 1605,
      alt: "A2Z Contracting truck with a ladder rack, towing an equipment trailer on a residential street",
    },
  },
  sister: {
    lead: "Need mowing or snow plowing?",
    text: `Same family — ${site.sister.name}`,
    href: site.sister.href,
    image: { src: "/brand/sister-lawn-1200.webp", width: 900, height: 1200, alt: "Freshly striped lawn in front of a two-story house" },
  },
};

export const area = {
  eyebrow: "09 — Service Area",
  heading: "Based in Nelsonville. Building across Southeast Ohio.",
  towns: serviceArea,
  directions: "Get directions",
};

export const contact = {
  eyebrow: "10 — Let's Talk",
  heading: "Get in touch.",
  lines: [
    { value: site.phone, label: "Call", href: site.phoneHref },
    { value: "Text us", label: "Quick questions & photos", href: site.smsHref },
    { value: "Email", label: "Questions & quotes", href: `mailto:${site.email}` },
  ],
  formHeading: "Contact us",
  consent: "I agree to be contacted about my request by call, text or email. Message and data rates may apply; reply STOP to opt out of texts.",
  success: "Thanks, we've got your message. We'll call or text you back soon.",
  error: "That didn't send. Please call or text us at " + site.phone + ".",
};

const serviceList = services.map((service) => inSentence(service.title)).join(", ");

export const faq = {
  eyebrow: "11 — FAQ",
  heading: "Questions.",
  items: [
    { q: "What do you do in-house?", a: `All ${tradeCount} trades: ${serviceList}. One family-run crew does the work, so you're not paying a markup on every trade.` },
    { q: "Do you work on homes and businesses?", a: "Both. Remodels, floors, decks and gutters for homeowners; framing, build-outs, storefronts and repairs for businesses; flips for investors." },
    { q: "Which towns do you serve?", a: `${serviceArea.map(({ town }) => town).join(", ")}, and around Southeast Ohio. Not sure if you're in range? Call or text.` },
    { q: "How do quotes work?", a: "We walk the job first, then quote it. You get a written quote with the trades involved and a schedule." },
    { q: "How long will my project take?", a: "It depends on scope — you get a schedule with the quote." },
    { q: "What kind of gutters do you install?", a: "5-inch seamless gutters, formed on site to the length of the run. We also do the downpipes and drainage." },
    // TODO(client): electrical/plumbing licensing wording. Until confirmed, the answer says only what is known.
    { q: "Do you handle electrical and plumbing?", a: "Yes. Wiring, fixtures, panels and repairs, plus supply, drain and fixture work, done in-house as part of the job. Ask us about your project's specifics when we walk it." },
    // TODO(client): HVAC licensing wording, as above.
    { q: "Do you do heating and cooling work?", a: "Yes. HVAC is a trade of its own here, including furnace and ductwork installs. Tell us what you have now and what it's doing, and we'll take a look when we walk it." },
    { q: "What should I have ready for the walkthrough?", a: "The address, what you want done, and any photos or measurements you already have. Access to the area we're quoting helps." },
  ],
};

export const footer = {
  copyright: [`Copyright © 2026 ${site.legalName}`, "All Rights Reserved"],
  credit: "Dev. by Bytes Platform",
  backToTop: "Back to top",
};

/** Canal Street: the uppercase statement over a dark job-site photo. */
export const manifesto = {
  kicker: "Built in-house, not subbed out",
  lines: ["No subs.", "No runaround.", "Just the [crew]", "that shows up."],
  text: "Framing, floors, wiring and plumbing done by one family crew. You call one number, the same people show up, and nobody passes the job down the line.",
  image: {
    src: "/projects/commercial-buildout/02.webp",
    alt: "Commercial room framed in new metal studs under a drop ceiling",
  },
};

/** Canal Street intro panel: one big sentence with a marker on the key phrase. */
export const intro = {
  before: "A family-run contractor in Nelsonville, doing the whole job ",
  mark: "all in-house",
  after: ": remodels, floors, framing, decks, gutters, electrical, plumbing and HVAC, for homes and businesses across Southeast Ohio.",
  ctaPrimary: "Contact us",
  ctaSecondary: "See the work",
  cards: [
    { label: "Flooring", text: "Old floor out, level base in, LVP down row by row.", image: { src: "/projects/floor-rebuild/03-1200.webp", alt: "Finished wood-look LVP floor across an open room" } },
    { label: "Build-outs", text: "Metal-stud framing for commercial space.", image: { src: "/projects/commercial-buildout/01-1200.webp", alt: "Commercial room opened to the studs with new metal studs" } },
    { label: "Roofs & porches", text: "Metal roofs and covered porches, built for Ohio winters.", image: { src: "/projects/metal-roof/01-1200.webp", alt: "New red metal roof over a porch" } },
  ],
};

/** Canal Street ticker. */
export const ticker = ["Frame", "Wire", "Plumb", "Close in", "Floor", "Finish"];

/** Canal Street comparison, the honest version: no prices, no names. */
export const comparison = {
  eyebrow: "One crew vs. five subs",
  heading: "One crew. Not five subs.",
  columns: ["A2Z Contracting", "Typical general contractor"],
  rows: [
    { label: "Who you call", a2z: "One number, the family that runs the crew", other: "A GC who calls the subs" },
    { label: "Who shows up", a2z: "The same crew, start to finish", other: "A different sub for each trade" },
    { label: "Scheduling between trades", a2z: "One schedule, no waiting on outside trades", other: "Gaps while the next sub gets free" },
    { label: "Who owns the mistakes", a2z: "We do. It's all our work", other: "Each trade points at the last one" },
    { label: "Markup per trade", a2z: "None. We don't sub it out", other: "Added on every subbed trade" },
  ],
};

/** Canal Street closing call to action. */
export const closing = {
  kicker: "Nelsonville & Southeast Ohio",
  lines: ["Your project", "starts with", "[one call]."],
};

/** Santal-style showpiece: the trades floating in a wireframe frame. */
export const framing = {
  eyebrow: "Frame to finish",
  heading: "Every trade, inside one frame.",
  text: "Framing, wiring, plumbing, HVAC, drywall, floors, decks and gutters. Scroll through the frame: it's all the same crew.",
  words: ["Frame", "Wire", "Plumb", "Drywall", "Floor", "Deck", "Gutter", "Trim", "Finish", "In-House", "A2Z", "Remodel", "Build-out", "Roof", "Porch"],
};
