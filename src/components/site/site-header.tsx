import Link from "next/link";

import { CtaLink } from "@/components/site/cta-link";
import { PlentyWordmark } from "@/components/site/plenty-wordmark";
import { SiteNavToggle } from "@/components/site/site-nav-toggle";

/*
  Hrefs are root-relative (`/#workflow`, not `#workflow`) so the links resolve
  from /pilot, /privacy and /terms as well as from the homepage. A bare hash
  resolves against the current route and silently scrolls nowhere.
*/
const NAV = [
  { label: "How it works", href: "/#workflow" },
  { label: "Pricing", href: "/#pricing" },
];

export function SiteHeader() {
  return (
    <header
      // `relative` anchors the phone nav sheet, which drops from the bar's
      // underside rather than covering the page.
      className="relative sticky top-0 z-40 border-b border-line bg-white/92 backdrop-blur-[10px]"
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-5 sm:h-[72px] sm:gap-6 sm:px-8">
        <Link href="/" className="flex shrink-0 items-center">
          <PlentyWordmark className="h-8 w-[66px] sm:h-9 sm:w-[75px]" />
        </Link>

        <nav className="flex items-center gap-5 sm:gap-[30px]">
          {/* Hash links are native <a>s — the client router is unreliable at
              scrolling to same-page fragments; the browser always lands. */}
          {NAV.map((item) => {
            const Anchor = item.href.includes("#") ? "a" : Link;
            return (
              <Anchor
                key={item.label}
                href={item.href}
                className="hidden text-[15px] leading-none font-medium text-ink hover:text-brand sm:inline"
              >
                {item.label}
              </Anchor>
            );
          })}
          {/*
            The CTA stays in the bar at every width — it is the page's one
            persistent conversion point — but at 320px a wordmark, a labelled
            button and a menu control do not all fit at full size. So below
            `sm` it drops the arrow, tightens its padding and shortens its
            label, which is what buys the menu control its room.
          */}
          <CtaLink
            href="/pilot"
            size="compact"
            className="rounded-full px-3 py-2.5 text-[13px] max-sm:gap-0 max-sm:[&>svg]:hidden sm:px-5 sm:py-[11px] sm:text-[14px]"
          >
            <span className="sm:hidden">Start a Pilot</span>
            <span className="hidden sm:inline">Start with a Pilot</span>
          </CtaLink>
          <SiteNavToggle items={NAV} />
        </nav>
      </div>
    </header>
  );
}
