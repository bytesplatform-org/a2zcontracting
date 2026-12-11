import { Words } from "../reveal";

/**
 * Section head, the mowing site's way: a mono eyebrow pill with a red dot,
 * then the display heading. When the heading is two sentences, the second
 * runs in grey on its own line ("Two seasons. / One crew.").
 */
export function splitHeading(heading: string): [string, string | null] {
  const m = heading.match(/^(.+?[.!?])\s+(.+)$/);
  return m ? [m[1], m[2]] : [heading, null];
}

export default function Head({ id, eyebrow, heading, className = "", tone = "dark" }: { id: string; eyebrow: string; heading: string; className?: string; tone?: "dark" | "light" }) {
  const [first, second] = splitHeading(heading);
  const label = eyebrow.replace(/^\d+\s*—\s*/, "");
  return (
    <div data-head className={`relative ${className}`}>
      <p className="eyebrow-pill">{label}</p>
      <h2 id={id} className={`display mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[20ch] text-[clamp(2.6rem,5vw,5.25rem)] ${tone === "light" ? "text-ink" : "text-bone"}`}>
        <Words text={first} />
        {second && (
          <span className={`block ${tone === "light" ? "text-ink/45" : "text-bone/45"}`}>
            <Words text={second} />
          </span>
        )}
      </h2>
    </div>
  );
}
