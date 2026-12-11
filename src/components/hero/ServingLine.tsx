import { hero } from "@/data/content";

/**
 * The hero's descriptor and two-part tagline. Each word of the tagline sits
 * in its own clipped slot so the hero's entrance can lift it in
 * (data-meta-part); the descriptor rises with it.
 */
export default function ServingLine() {
  return (
    <div className="flex max-w-[34rem] flex-col gap-4">
      <p className="overflow-hidden text-[0.9375rem] leading-[1.5] text-bone/80 sm:text-base">
        <span data-meta-part className="inline-block">{hero.descriptor}</span>
      </p>
      <p className="hero-meta flex flex-wrap gap-x-[0.5em] !text-bone">
        {hero.tagline.map((part) => (
          <span key={part} className="inline-block overflow-hidden align-top">
            <span data-meta-part className="inline-block">{part}</span>
          </span>
        ))}
      </p>
    </div>
  );
}
