import Image from "next/image";

/**
 * The hero, built in layers at different depths: blueprint drafting lines
 * and a few job photos floating as cards. Each layer carries data-depth;
 * EditionExperience moves them with the pointer, the scroll and the etch.
 *
 * Positions are viewport percentages; the cards are decorative (aria-hidden).
 */

const bone = "var(--color-bone)";

/** Small job photos floating as cards between the props. */
export const CARDS = [
  { src: "/projects/floor-rebuild/03-1200.webp", x: 19, y: 64, w: 10, rot: -6, depth: 1.4 },
  { src: "/projects/commercial-buildout/01-1200.webp", x: 76, y: 76, w: 8.5, rot: 7, depth: 1.15 },
  { src: "/services/remodels-1200.webp", x: 70, y: 12, w: 7, rot: -4, depth: 0.7 },
];

/** Blueprint drafting lines (Shopify's Da Vinci lines): compass arcs, a crosshair on the gable, dimension lines. */
export function BlueprintLines({ className = "" }: { className?: string }) {
  const s = { fill: "none", stroke: bone, strokeWidth: 1, vectorEffect: "non-scaling-stroke" as const, pathLength: 1, "data-bp": "" };
  return (
    <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}>
      {/* compass arcs swung from the gable's peak and base */}
      <ellipse cx="50" cy="24" rx="34" ry="54" {...s} opacity="0.35" />
      <ellipse cx="50" cy="78" rx="44" ry="62" {...s} opacity="0.22" />
      {/* crosshair through the peak */}
      <path d="M50 0V100" {...s} opacity="0.18" />
      <path d="M0 24H100" {...s} opacity="0.18" />
      {/* diagonals: the roof pitch carried out to the edges */}
      <path d="M0 59.4L50 24L100 59.4" {...s} opacity="0.3" />
      <path d="M8 96L50 24" {...s} opacity="0.12" />
      {/* dimension lines with end ticks */}
      <path d="M37 86H63M37 84.5V87.5M63 84.5V87.5" {...s} opacity="0.5" />
      <path d="M68 40V78M66.6 40H69.4M66.6 78H69.4" {...s} opacity="0.5" />
      <path d="M12 8H30M12 6.5V9.5M30 6.5V9.5" {...s} opacity="0.3" />
      {/* a square-and-rule in the corner, like a drafting table */}
      <path d="M86 88H98V76" {...s} opacity="0.3" />
      <path d="M88 88V86H96V78H98" {...s} opacity="0.2" />
    </svg>
  );
}

export function PropLayer() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {CARDS.map((card, i) => (
        <div
          key={card.src}
          data-layer
          data-depth={card.depth}
          data-from={i % 2 ? "1,0.5" : "-1,0.5"}
          className="absolute"
          style={{ left: `${card.x}%`, top: `${card.y}%`, width: `${card.w}vw` }}
        >
          <div data-float style={{ rotate: `${card.rot}deg` }} className="relative aspect-[4/5] overflow-hidden rounded-[0.6rem] border-[5px] border-bone shadow-[0_25px_60px_rgb(0_0_0/0.5)]">
            <Image src={card.src} alt="" fill sizes="12vw" className="object-cover" />
            <div data-card-etch className="absolute inset-0 bg-coal/0" />
          </div>
        </div>
      ))}
    </div>
  );
}
