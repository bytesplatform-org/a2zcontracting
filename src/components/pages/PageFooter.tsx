import Logo from "@/components/ui/Logo";
import { serviceHref, services } from "@/data/services";
import { pageLinks, site } from "@/data/site";

/** The inner pages' footer: the home page's footer, plus the page and service links. */
export default function PageFooter() {
  return (
    <footer className="bg-ink px-[clamp(1.25rem,3vw,2.5rem)] pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-20 text-bone max-sm:pb-24">
      <p className="ed-mono text-bone/50">Call or text</p>
      <a href={site.phoneHref} className="ed-title mt-4 block whitespace-nowrap text-[clamp(3rem,11vw,12rem)] leading-[0.86] transition-colors hover:text-red">{site.phone}</a>

      <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-[0.9rem] font-semibold">{site.legalName}</p>
          <p className="ed-serif mt-2 text-[1.25rem] leading-[1.15] text-bone/75">
            {site.address.street}<br />{site.address.city}, {site.address.region} {site.address.zip}
          </p>
          <p className="ed-mono mt-4 text-bone/50">Est. {site.established}</p>
        </div>
        <nav aria-label="Pages">
          <p className="ed-mono text-bone/50">Pages</p>
          <ul className="mt-4 flex flex-col gap-1.5 text-[0.95rem]">
            <li><a href="/" className="hover:text-red">Home</a></li>
            {pageLinks.map((link) => (
              <li key={link.href}><a href={link.href} className="hover:text-red">{link.label}</a></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Services">
          <p className="ed-mono text-bone/50">Services</p>
          <ul className="mt-4 flex flex-col gap-1.5 text-[0.95rem]">
            {services.map((service) => (
              <li key={service.slug}><a href={serviceHref(service.slug)} className="hover:text-red">{service.title}</a></li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-1.5 text-[0.95rem]">
          <p className="ed-mono mb-2.5 text-bone/50">Contact</p>
          <a href={site.phoneHref} className="hover:text-red">{site.phone}</a>
          <a href={site.smsHref} className="hover:text-red">Text us</a>
          <a href={`mailto:${site.email}`} className="hover:text-red">Email</a>
          <a href={site.social.facebook} target="_blank" rel="noopener" className="hover:text-red">Facebook ↗</a>
          <a href={site.sister.href} target="_blank" rel="noopener" className="ed-serif mt-4 text-[1.3rem] leading-[1.1] hover:text-red">
            Need mowing or snow plowing? Same family: {site.sister.name} ↗
          </a>
        </div>
      </div>

      <Logo variant="dark" alt="" sizes="(min-width:768px) 420px, 70vw" className="mt-14 h-auto w-[min(70vw,26rem)]" />
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-[0.75rem] text-bone/55">
        <span>© 2026 {site.legalName} · Est. {site.established}. All rights reserved.</span>
        <span className="flex gap-5">
          <a href={site.links.privacy} className="hover:text-bone">Privacy Policy</a>
          <a href={site.links.terms} className="hover:text-bone">Terms &amp; Conditions</a>
          <span>Dev. by Bytes Platform</span>
        </span>
      </div>
    </footer>
  );
}
