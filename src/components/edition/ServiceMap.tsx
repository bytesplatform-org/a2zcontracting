import { serviceArea, site } from "@/data/site";

// The embed is centred on CENTER at zoom Z (Z - 1 on phones, where --k halves the
// offsets). Each town is projected to Web Mercator pixels at that zoom, measured
// from the centre, so its pin stays on the right spot at any map size.
const CENTER = { lat: 39.43, lng: -82.245 };
const Z = 11;

const mercator = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
const at = (lat: number, lng: number) => {
  const world = 256 * 2 ** Z;
  const x = ((lng - CENTER.lng) / 360) * world;
  const y = (-(mercator(lat) - mercator(CENTER.lat)) / (2 * Math.PI)) * world;
  return { left: `calc(50% + ${x.toFixed(1)}px * var(--k))`, top: `calc(50% + ${y.toFixed(1)}px * var(--k))` };
};

/** The bigger towns at the two ends of the area get the larger pin. */
const MAIN = ["Athens", "Logan"];
/** Towns whose label underneath would cover a neighbour: it goes beside the dot instead. */
const LABEL_SIDE: Record<string, string | undefined> = {
  Buchtel: "left-2.5 -translate-y-1/2",
  Chauncey: "left-2.5 -translate-y-1/2",
  "The Plains": "right-2.5 -translate-y-1/2",
};

const Pin = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden className={`fill-none stroke-current ${className}`} strokeWidth="1.8">
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

/**
 * A dark Google map of the service area with a pin per town. The map itself
 * isn't interactive, so the page scrolls straight past it and the pins stay
 * put; the button opens the real thing.
 */
export default function ServiceMap({ className = "" }: { className?: string }) {
  return (
    <div data-map className={`relative overflow-hidden rounded-[1.75rem] bg-soot text-bone [--k:0.5] md:[--k:1] ${className}`}>
      {[Z - 1, Z].map((z) => (
        <iframe
          key={z}
          src={`https://maps.google.com/maps?ll=${CENTER.lat},${CENTER.lng}&z=${z}&output=embed`}
          title={`Map of the area around ${site.address.city}, Ohio`}
          loading="lazy"
          tabIndex={-1}
          aria-hidden
          referrerPolicy="no-referrer-when-downgrade"
          className={`pointer-events-none absolute inset-0 size-full border-0 [filter:invert(0.92)_hue-rotate(180deg)_grayscale(1)_contrast(0.9)_brightness(0.85)] ${z === Z ? "hidden md:block" : "md:hidden"}`}
        />
      ))}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_45%,rgb(20_16_17/0.55))]" />

      <ul aria-label="Towns we serve">
        {serviceArea.map(({ town, lat, lng }) => {
          const home = town === site.address.city;
          const main = MAIN.includes(town);
          return (
            // a zero-size anchor on the exact spot; the dot centres on it, the label hangs off it
            <li key={town} className={`pointer-events-none absolute size-0 ${home || main ? "z-10" : ""}`} style={at(lat, lng)}>
              <div data-spot className="relative size-0">
                {home ? (
                  <span className="absolute grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-red shadow-[0_0_0_6px_rgb(194_9_19/0.28)] md:size-11 md:shadow-[0_0_0_8px_rgb(194_9_19/0.28)]">
                    <Pin className="size-4 md:size-5" />
                  </span>
                ) : main ? (
                  <span className="absolute grid size-4 -translate-x-1/2 -translate-y-1/2 place-items-center">
                    <span className="absolute inset-0 rounded-full bg-red motion-safe:animate-ping" />
                    <span className="relative size-3 rounded-full bg-red ring-2 ring-bone" />
                  </span>
                ) : (
                  <span className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red ring-2 ring-bone/80" />
                )}
                <span
                  className={`absolute w-max whitespace-nowrap rounded-full font-semibold ${
                    home ? "top-6 -translate-x-1/2 bg-bone px-3 py-1 text-xs text-red md:top-8"
                    : main ? "top-3.5 -translate-x-1/2 bg-red px-3 py-1 text-xs"
                    : `${LABEL_SIDE[town] ?? "top-2 -translate-x-1/2"} bg-coal/85 px-2 py-0.5 text-[11px] text-bone/90`
                  }`}
                >
                  {town}{home && " · home base"}
                </span>
              </div>
            </li>
          );
        })}
      </ul>

      <a
        href={site.address.map}
        target="_blank"
        rel="noopener"
        className="absolute left-3 top-3 z-20 flex items-center gap-3 rounded-full bg-red py-2 pl-2 pr-5 text-bone shadow-[0_12px_30px_-10px_rgb(0_0_0/0.6)] transition-colors hover:bg-red-hover"
      >
        <span className="grid size-9 place-items-center rounded-full bg-bone text-red"><Pin className="size-4" /></span>
        <span className="text-sm font-semibold">Open in Google Maps</span>
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  );
}
