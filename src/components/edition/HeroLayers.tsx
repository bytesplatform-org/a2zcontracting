import Image from "next/image";

/**
 * The hero, built in layers like Shopify Editions' Renaissance scene
 * (separate figures, props and Da Vinci construction lines at different
 * depths), in A2Z's trade: blueprint drafting lines, the tools of nine trades
 * drawn as flat SVG props, and a few job photos floating as cards. Each layer
 * carries data-depth; EditionExperience moves them with the pointer, the
 * scroll and the etch (fills fade to line work as the photo etches).
 *
 * Positions are viewport percentages; the props are decorative (aria-hidden).
 */

const ink = "var(--color-ink)";
const bone = "var(--color-bone)";
const red = "var(--color-red)";
const steel = "var(--color-steel)";
const oak = "var(--color-oak)";

/** Shared stroke for every prop: when etched, fills drop and this line work is what's left. */
const line = { stroke: bone, strokeWidth: 2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const, vectorEffect: "non-scaling-stroke" as const };

function Hammer() {
  return (
    <svg viewBox="0 0 220 220">
      <rect data-fill x="98" y="70" width="22" height="140" rx="9" fill={oak} {...line} />
      <path data-fill d="M104 196h10" {...line} />
      <path data-fill d="M40 46h112c10 0 18 8 18 18v6H40c-10 0-16-6-16-12s6-12 16-12z" fill={steel} {...line} />
      <path data-fill d="M170 52c18 2 30 14 34 34-12-6-22-10-34-10z" fill={steel} {...line} />
      <path d="M60 58h80" {...line} opacity="0.5" />
    </svg>
  );
}

function Level() {
  return (
    <svg viewBox="0 0 360 90">
      <rect data-fill x="6" y="18" width="348" height="54" rx="10" fill={red} {...line} />
      <rect data-fill x="150" y="30" width="60" height="30" rx="15" fill="#d9e98a" {...line} />
      <path d="M180 30v30" {...line} />
      <rect data-fill x="34" y="34" width="22" height="22" rx="11" fill="#d9e98a" {...line} />
      <rect data-fill x="304" y="34" width="22" height="22" rx="11" fill="#d9e98a" {...line} />
      <path d="M80 72v-10M100 72v-6M120 72v-10M240 72v-10M260 72v-6M280 72v-10" {...line} opacity="0.7" />
    </svg>
  );
}

function Tape() {
  return (
    <svg viewBox="0 0 260 200">
      <path data-fill d="M150 120h104v26H150z" fill="#f0c33c" {...line} />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${158 + i * 10} 120v${i % 2 ? 8 : 14}`} {...line} />)}
      <path data-fill d="M250 112v42" {...line} />
      <rect data-fill x="10" y="40" width="150" height="150" rx="34" fill={ink} {...line} />
      <circle data-fill cx="85" cy="115" r="36" fill={red} {...line} />
      <circle cx="85" cy="115" r="10" fill="none" {...line} />
      <rect data-fill x="30" y="28" width="40" height="18" rx="6" fill={steel} {...line} />
    </svg>
  );
}

function SawBlade() {
  const teeth = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2, b = a + Math.PI / 24;
    const r1 = 96, r2 = 82;
    const f = (n: number) => n.toFixed(2); // fixed digits: server and client must print the same
    return `${f(100 + Math.cos(a) * r1)},${f(100 + Math.sin(a) * r1)} ${f(100 + Math.cos(b) * r2)},${f(100 + Math.sin(b) * r2)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 200 200">
      <polygon data-fill points={teeth} fill={steel} {...line} />
      <circle data-fill cx="100" cy="100" r="58" fill="#c8cdd2" {...line} />
      <circle data-fill cx="100" cy="100" r="16" fill={red} {...line} />
      <path d="M100 52a48 48 0 0 1 44 30" fill="none" {...line} opacity="0.6" />
    </svg>
  );
}

function Roller() {
  return (
    <svg viewBox="0 0 220 260">
      <rect data-fill x="20" y="18" width="180" height="62" rx="28" fill={red} {...line} />
      <path d="M48 30v38M76 30v38M104 30v38M132 30v38M160 30v38" {...line} opacity="0.35" />
      <path data-fill d="M200 50h12v56H110v36" fill="none" {...line} />
      <rect data-fill x="96" y="140" width="28" height="104" rx="12" fill={ink} {...line} />
    </svg>
  );
}

function Stud() {
  return (
    <svg viewBox="0 0 120 420">
      <rect data-fill x="14" y="8" width="92" height="404" rx="4" fill={oak} {...line} />
      <path d="M40 30c8 60-6 120 4 200s-6 140 2 170M74 20c-6 80 10 150 0 230s8 110-2 150" fill="none" {...line} opacity="0.45" />
      <ellipse cx="62" cy="250" rx="9" ry="16" fill="none" {...line} opacity="0.6" />
    </svg>
  );
}

/** The props, where they sit, how deep, and how they're turned. */
export const PROPS = [
  { id: "hammer", El: Hammer, x: 7, y: 16, w: 13, depth: 1.25, rot: -28, from: [-1, -0.4] },
  { id: "level", El: Level, x: 2, y: 80, w: 24, depth: 1.6, rot: 9, from: [-1, 0.6] },
  { id: "tape", El: Tape, x: 79, y: 13, w: 13, depth: 1.05, rot: 14, from: [1, -0.5] },
  { id: "saw", El: SawBlade, x: 83, y: 63, w: 12, depth: 1.8, rot: 0, from: [1, 0.6] },
  { id: "roller", El: Roller, x: 18, y: 40, w: 9, depth: 0.75, rot: -16, from: [-1, 0] },
  { id: "stud", El: Stud, x: 71, y: 34, w: 4.4, depth: 0.85, rot: 18, from: [1, 0] },
] as const;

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
      {PROPS.map(({ id, El, x, y, w, depth, rot, from }) => (
        <div
          key={id}
          data-layer
          data-prop={id}
          data-depth={depth}
          data-from={from.join(",")}
          className="absolute"
          style={{ left: `${x}%`, top: `${y}%`, width: `${w}vw` }}
        >
          <div data-float style={{ rotate: `${rot}deg` }} className="[filter:drop-shadow(0_24px_30px_rgb(0_0_0/0.45))]">
            <El />
          </div>
        </div>
      ))}
    </div>
  );
}
