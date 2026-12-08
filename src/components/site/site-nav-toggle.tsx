"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

/*
  The phone-width nav.

  There are only two links, so this is a disclosure rather than a drawer: the
  header stays one 64px bar and the sheet drops from its underside on the same
  ground, hairline-separated. No overlay, no scroll lock, no focus trap — the
  sheet is two links tall and the page behind it is not obscured. The CTA is
  deliberately absent here — it never leaves the bar above, so repeating it
  would only push the two links it exists to reveal further down.

  Hash links close it by navigating; the browser handles the scroll (see the
  note in site-header.tsx), so there is nothing to intercept — the click
  handler only has to put the sheet away.
*/
export function SiteNavToggle({
  items,
}: {
  items: ReadonlyArray<{ label: string; href: string }>;
}) {
  const [open, setOpen] = useState(false);

  // A rotation to landscape can cross the `sm` breakpoint with the sheet up,
  // which would leave it stranded under a nav that is now inline.
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia("(min-width: 640px)");
    const close = () => setOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="site-nav-sheet"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="-mr-2 inline-flex size-11 items-center justify-center rounded-lg text-ink transition-colors hover:bg-surface hover:text-brand sm:hidden"
      >
        {open ? (
          <X className="size-5" strokeWidth={1.8} aria-hidden="true" />
        ) : (
          <Menu className="size-5" strokeWidth={1.8} aria-hidden="true" />
        )}
      </button>

      <div
        id="site-nav-sheet"
        hidden={!open}
        // Opaque, not the header's translucent ground: the sheet drops over
        // the hero's photo scatter, and at 92% the images read straight
        // through the link text.
        className="absolute top-full right-0 left-0 border-b border-line bg-white sm:hidden"
      >
        <nav className="mx-auto flex max-w-[1240px] flex-col px-5 py-1">
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center text-[15px] font-medium text-ink hover:text-brand"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
