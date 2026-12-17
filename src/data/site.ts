/**
 * A2Z Contracting — business facts. These are the only facts the site may
 * state. Anything not listed here is TODO(client) and renders nothing.
 */
export const site = {
  name: "A2Z Contracting",
  legalName: "A2Z Contracting LLC",
  type: "Commercial and residential contractor",
  email: "alecjtaylor.03@gmail.com", // TODO(client): domain email
  phone: "(740) 818-9770",
  phoneHref: "tel:+17408189770",
  smsHref: "sms:+17408189770",
  address: {
    street: "556 Verity Street",
    city: "Nelsonville",
    region: "OH",
    zip: "45764",
    country: "United States",
    map: "https://www.google.com/maps/search/?api=1&query=556+Verity+Street,+Nelsonville,+OH+45764",
    embed: "https://www.google.com/maps?q=556+Verity+Street,+Nelsonville,+OH+45764&output=embed",
  },
  region: "Nelsonville & Southeast Ohio",
  established: 2021,
  social: { facebook: "https://www.facebook.com/people/A2Z-Contracting/61594362115130/" },
  sister: { name: "A2Z Mowing & Plowing", href: "https://a2zmowingandplowingoh.vercel.app/" },
  // TODO(client): production domain. Until then the canonical URL comes from
  // NEXT_PUBLIC_SITE_URL, falling back to the local dev server.
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  // TODO(client): owners' names. Logo: public/brand/ (logo-dark, logo-light, mark), from the client's file.
  links: {
    about: "/about",
    services: "/services",
    gallery: "/gallery",
    contact: "/contact",
    privacy: "/privacy-policy",
    terms: "/terms-conditions",
  },
} as const;

/** The site's own pages, in nav order (top bar, footer, sitemap). */
export const pageLinks = [
  { href: site.links.about, label: "About" },
  { href: site.links.services, label: "Services" },
  { href: site.links.gallery, label: "Gallery" },
  { href: site.links.contact, label: "Contact" },
] as const;

/** The towns we work in. Coordinates place the pins on the home page's map. */
export const serviceArea = [
  { town: "Nelsonville", lat: 39.4587, lng: -82.2318, line: "Home base. Remodels, floors, decks and repairs around town." },
  { town: "Athens", lat: 39.3292, lng: -82.1013, line: "Remodels, gutters and build-outs across the county seat." },
  { town: "The Plains", lat: 39.3687, lng: -82.1332, line: "Flooring, porches and whole-house remodels." },
  { town: "Chauncey", lat: 39.3978, lng: -82.1293, line: "Repairs, gutters and remodels close to home." },
  { town: "Glouster", lat: 39.5031, lng: -82.0846, line: "Decks, porches, gutters and repairs." },
  { town: "Buchtel", lat: 39.4637, lng: -82.1832, line: "Flooring, repairs and remodels a few minutes up the road." },
  { town: "Logan", lat: 39.5401, lng: -82.4071, line: "Commercial build-outs, framing and remodels." },
] as const;

/** Numbered section index, shared by the nav, the menu and the footer. */
export const sections = [
  { id: "work", label: "The Work" },
  { id: "services", label: "Services" },
  { id: "approach", label: "Approach" },
  { id: "projects", label: "Projects" },
  { id: "process", label: "Process" },
  { id: "area", label: "Area" },
  { id: "faq", label: "FAQ" },
] as const;

export const estimateAnchor = "#estimate";
