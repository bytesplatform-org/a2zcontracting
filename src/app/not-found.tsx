import Link from "next/link";
import { site } from "@/data/site";

export default function NotFound() {
  return (
    <section className="flex min-h-[100svh] flex-col justify-between px-[var(--bp-gut)] py-[var(--bp-gut)]">
      <span className="hero-mark text-bone">
        A2Z<span className="text-red">.</span>
      </span>

      <div>
        <p className="hero-meta mb-5">Error 404</p>
        <h1 className="hero-word !opacity-100" style={{ fontSize: "clamp(2.5rem,8vw,7rem)" }}>
          Not found<span className="text-red">.</span>
        </h1>
        <Link href="/" className="btn-primary mt-9">
          Back to the home page
        </Link>
      </div>

      <a href={site.phoneHref} className="hero-meta">{site.name} · {site.phone}</a>
    </section>
  );
}
