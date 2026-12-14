import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Bricolage_Grotesque, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { serviceArea, site } from "@/data/site";
import { services } from "@/data/services";
import { homeDescription, homeTitle } from "@/data/meta";
import MobileCallBar from "@/components/ui/MobileCallBar";
import RouteTransition from "@/components/ui/RouteTransition";

// Display: Bricolage Grotesque with its optical-size and width axes, so
// headlines can run at opsz 96 / wdth 80 (see .display in globals.css).
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-bricolage",
  display: "swap",
});
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
// Canal Street's statement face: uppercase, condensed, 800. Statement lines only.
// Shopify Editions' serif voice: statements and the swash initial.
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const shoulders = Big_Shoulders({ subsets: ["latin"], weight: ["800"], variable: "--font-shoulders", display: "swap" });


const TITLE = homeTitle;
const DESCRIPTION = homeDescription;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: TITLE, template: `%s · ${site.name}` },
  description: DESCRIPTION,
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.legalName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#141011", // --color-coal
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

// No ratings, reviews or prices: none are confirmed facts. Founded 2021 (client).
const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: site.name,
  legalName: site.legalName,
  foundingDate: String(site.established),
  url: site.url,
  image: `${site.url}/projects/covered-porch/01.webp`,
  logo: `${site.url}/brand/logo-light.png`,
  description: DESCRIPTION,
  email: site.email,
  telephone: site.phoneHref.slice(4),
  sameAs: [site.social.facebook],
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.zip,
    addressCountry: "US",
  },
  areaServed: serviceArea.map(({ town }) => ({ "@type": "City", name: `${town}, OH` })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Contracting services",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service.title, description: service.line },
    })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${geist.variable} ${geistMono.variable} ${shoulders.variable} ${serif.variable}`}
      // The hold script below marks <html> before React hydrates.
      suppressHydrationWarning
    >
      <head>
        {/* Runs as the HTML parses, before first paint and long before the JS
            bundle: holds every CSS intro (and their failsafes) under the
            loader from the very first frame. RouteTransition releases it; if
            the loader never comes alive, let go with its own 8s failsafe. */}
        <script
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.setAttribute('data-site-loading','');d.setAttribute('data-site-transition','');setTimeout(function(){if(!document.querySelector('[data-live]')){d.removeAttribute('data-site-loading');d.removeAttribute('data-site-transition')}},8000)}}catch(e){}`,
          }}
        />
      </head>
      <body className="relative antialiased">
        <Script id="restart-on-refresh" strategy="beforeInteractive">
          {`if (performance.getEntriesByType('navigation')[0]?.type === 'reload') {
            history.scrollRestoration = 'manual';
            if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
          }`}
        </Script>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-[var(--bp-radius)] focus:bg-red focus:px-5 focus:py-2.5 focus:text-bone"
        >
          Skip to content
        </a>
        {/* First in the body: the HTML streams, so the loader must arrive
            (and paint) before any of the page beneath it. */}
        <RouteTransition />
        <main id="main">{children}</main>
        <MobileCallBar />
      </body>
    </html>
  );
}
