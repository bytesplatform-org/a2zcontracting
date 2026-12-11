import { site } from "@/data/site";

/** Phones only: a sticky Call / Text bar at the bottom of the screen. */
export default function MobileCallBar() {
  return (
    <nav
      aria-label="Call or text A2Z Contracting"
      className="fixed inset-x-0 bottom-0 z-[60] grid grid-cols-2 gap-px border-t border-[var(--bp-hairline)] bg-[var(--bp-hairline)] pb-[env(safe-area-inset-bottom)] sm:hidden"
    >
      <a href={site.phoneHref} className="label-mono flex h-14 items-center justify-center gap-2 bg-red text-bone active:bg-red-hover">
        <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 fill-none stroke-current" strokeWidth="1.6"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
        Call
      </a>
      <a href={site.smsHref} className="label-mono flex h-14 items-center justify-center gap-2 bg-coal text-bone active:bg-soot">
        <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 fill-none stroke-current" strokeWidth="1.6"><path d="M4 5h16v11H8l-4 4V5Z" /></svg>
        Text
      </a>
    </nav>
  );
}
