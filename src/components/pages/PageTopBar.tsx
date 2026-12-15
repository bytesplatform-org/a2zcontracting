"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "@/components/ui/Logo";
import ServicesMenu from "./ServicesMenu";
import { edition, roman } from "@/data/edition";
import { serviceHref, services } from "@/data/services";
import { pageLinks, site } from "@/data/site";

/**
 * The inner pages' top bar: the home page's bar (mark, name, Est. year, links,
 * phone, Contact us) on a coal strip that stays put. Below lg the links fold
 * into a small menu.
 */
export default function PageTopBar() {
  const path = (usePathname() || "/").replace(/\/+$/, "") || "/";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-bone/10 bg-coal/85 text-bone backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 px-[clamp(1rem,2vw,1.5rem)] py-3 text-[0.9rem]">
        <a href="/" className="flex items-center gap-2 whitespace-nowrap font-semibold tracking-[-0.02em]">
          <Logo variant="mark" alt="" priority sizes="80px" className="h-7 w-auto" />
          {edition.topLeft}
          <span className="hidden font-normal opacity-55 sm:inline">{edition.season}</span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          <a href="/" className="transition-colors hover:text-red">Home</a>
          {pageLinks.map((link) => link.href === site.links.services ? <ServicesMenu key={link.href} path={path} /> : (
            <a
              key={link.href}
              href={link.href}
              aria-current={path === link.href ? "page" : undefined}
              className="relative transition-colors hover:text-red aria-[current=page]:text-red"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={site.phoneHref} className="hidden whitespace-nowrap hover:text-red md:inline">{site.phone}</a>
          <a href={site.links.contact} className="hidden whitespace-nowrap rounded-full bg-red px-4 py-2 font-medium text-bone transition-colors hover:bg-red-hover sm:inline-block">Contact us</a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="page-menu"
            onClick={() => setOpen((value) => !value)}
            className="rounded-full border border-bone/25 px-4 py-2 font-medium lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <nav id="page-menu" aria-label="Pages" hidden={!open} className="border-t border-bone/10 px-[clamp(1rem,2vw,1.5rem)] pb-6 pt-2 lg:hidden">
        <ul className="flex flex-col">
          {[{ href: "/", label: "Home" }, ...pageLinks].map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={path === link.href ? "page" : undefined}
                className="ed-title block border-b border-bone/10 py-3 text-[2rem] aria-[current=page]:text-red"
              >
                {link.label}
              </a>
              {link.href === site.links.services && (
                <ul aria-label="Services" className="grid grid-cols-2 gap-x-4 border-b border-bone/10 py-3">
                  {services.map((service, i) => (
                    <li key={service.slug}>
                      <a href={serviceHref(service.slug)} aria-current={path === serviceHref(service.slug) ? "page" : undefined} className="flex items-baseline gap-2 py-1.5 text-bone/80 aria-[current=page]:text-red">
                        <span className="ed-serif w-6 shrink-0 text-[0.8rem] italic text-red">{roman[i]}</span>
                        {service.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <a href={site.phoneHref} className="mt-5 inline-block text-bone/80">Call or text {site.phone}</a>
      </nav>
    </header>
  );
}
