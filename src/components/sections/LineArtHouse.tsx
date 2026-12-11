/**
 * Foakh's line-art building, A2Z's way: a house with a small storefront wing
 * in thin red lines, a job photo (or two black panes) in the big front window, and a tracked
 * caption underneath. Every stroke has pathLength=1 so the stats entrance can
 * draw it in with stroke-dashoffset ([data-draw]).
 */
export default function LineArtHouse({ photo, caption }: { photo?: { src: string; alt: string }; caption: string }) {
  const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, vectorEffect: "non-scaling-stroke" as const, pathLength: 1, "data-draw": "" };
  // studs on the house wall, siding lines, roof sheathing
  const studs = Array.from({ length: 13 }, (_, i) => 70 + i * 22);
  const siding = Array.from({ length: 9 }, (_, i) => 232 + i * 22);
  return (
    <figure className="text-red">
      <svg viewBox="0 0 760 460" className="h-auto w-full" role="img" aria-label={`Line drawing of a house and storefront.${photo ? ` ${photo.alt}` : ""}`}>
        <defs>
          <clipPath id="lineart-window"><rect x="268" y="262" width="148" height="112" rx="6" /></clipPath>
          <clipPath id="lineart-pane"><rect x="264" y="258" width="156" height="120" rx="7" /></clipPath>
        </defs>
        {/* ground */}
        <path d="M10 420H750" {...stroke} />
        {/* house walls + gable roof */}
        <path d="M60 420V220H420V420" {...stroke} />
        <path d="M40 228L240 92L440 228" {...stroke} />
        <path d="M76 218L240 108L404 218" {...stroke} opacity="0.5" />
        {/* chimney */}
        <path d="M330 150V96H360V170" {...stroke} />
        {/* siding */}
        {/* siding stops at the front window, so no lines run through its opening */}
        {siding.map((y) => <path key={y} d={`M60 ${y}H${y > 256 && y < 380 ? 262 : 420}`} {...stroke} opacity="0.28" />)}
        {/* framing studs ghosted through the left wall */}
        {studs.slice(0, 6).map((x) => <path key={x} d={`M${x} 228V420`} {...stroke} opacity="0.22" />)}
        {/* door + steps */}
        <path d="M100 420V300H160V420" {...stroke} />
        <path d="M92 420H168M86 432H174" {...stroke} opacity="0.6" />
        {/* upstairs window */}
        <path d="M212 160H268V206H212Z M240 160V206" {...stroke} />
        {/* front window frame (the photo sits inside) */}
        <rect data-window x="262" y="256" width="160" height="124" rx="9" {...stroke} />
        {/* porch roof + posts */}
        <path d="M70 300L130 268L190 300" {...stroke} opacity="0.7" />
        {/* storefront wing */}
        <path d="M440 420V270H720V420" {...stroke} />
        <path d="M430 270H730V246H430Z" {...stroke} />
        <path d="M470 420V316H560V420M600 420V316H690V420" {...stroke} />
        <path d="M470 346H560M600 346H690M515 316V420M645 316V420" {...stroke} opacity="0.4" />
        {/* gutter + downspout along the eave */}
        <path d="M40 232H446M446 232V420" {...stroke} opacity="0.85" />
        {photo ? (
          <g data-zoom-photo><image href={photo.src} x="268" y="262" width="148" height="112" preserveAspectRatio="xMidYMid slice" clipPath="url(#lineart-window)" data-draw-photo /></g>
        ) : (
          // No photo: a black window in two panes. The scroll push slides them
          // apart from the middle ([data-pane]) and fades them out.
          <g data-zoom-photo data-draw-photo clipPath="url(#lineart-pane)">
            <rect data-pane="left" x="264" y="258" width="78" height="120" fill="#050404" />
            <rect data-pane="right" x="342" y="258" width="78" height="120" fill="#050404" />
            {/* the seam where the panes meet; it fades as soon as they part */}
            <path data-pane-seam d="M342 258V378" stroke="currentColor" strokeOpacity={0.35} strokeWidth={1} vectorEffect="non-scaling-stroke" />
          </g>
        )}
      </svg>
      <figcaption className="mt-4 text-center font-mono text-[0.625rem] uppercase tracking-[0.3em] text-red">{caption}</figcaption>
    </figure>
  );
}
