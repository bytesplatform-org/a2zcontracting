import Link from "next/link";
import { site } from "@/data/site";
import Logo from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <section className="flex min-h-[100svh] flex-col justify-between px-[var(--bp-gut)] py-[var(--bp-gut)]">
      <Link href="/" aria-label="A2Z Contracting home" className="w-fit">
        <Logo variant="dark" alt="" priority sizes="160px" className="h-auto w-40" />
      </Link>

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
