import Image from "next/image";
import Link from "next/link";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SITE } from "@/lib/site";

const COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "Pricing", href: "/#pricing" },
      { label: "Reels", href: "/#workflow" },
      { label: "Static posts", href: "/#workflow" },
      { label: "Market intelligence", href: "/#market" },
      /* `#system` went with the "production system" band; the closest thing the
         page still says about learning is stage 06 of the workflow loop. */
      { label: "Production learning", href: "/#workflow" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Yuvabe Studios", href: "https://yuvabe.com" },
      { label: "Pilot programme", href: "/pilot" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Refund & Cancellation", href: "/terms#refunds" },
      // Meta App Review looks for a reachable deletion route from the policy;
      // this shortcut points at the section that documents it.
      { label: "Data deletion", href: "/privacy#deletion" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-night bg-[linear-gradient(180deg,#1a1237_0%,#0f0c22_100%)]">
      <RevealGroup className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 px-5 pt-14 pb-10 sm:px-8 sm:pt-16 sm:pb-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.1fr]">
        <RevealItem>
          <div className="mb-[18px]">
            <span className="font-display text-[19px] leading-none font-medium tracking-[-0.02em] text-white">
              Plenty
            </span>
          </div>
          <p className="mt-0 mb-6 max-w-[34ch] text-[14px] leading-[21px] text-white/55">
            A market-connected creative production system for high-volume D2C
            agencies.
          </p>
          {/* The source mark is dark-on-transparent; invert it for the night footer. */}
          <Image
            src="/assets/yuvabe-logo.png"
            alt="Yuvabe Studios"
            width={171}
            height={28}
            className="block h-7 w-auto opacity-80 [filter:invert(1)_brightness(2)]"
          />
        </RevealItem>

        {COLUMNS.map((column) => (
          <RevealItem key={column.heading} className="flex flex-col gap-1 sm:gap-3">
            <div className="mb-1 text-[12px] leading-none font-medium tracking-[0.22em] text-white/40 uppercase">
              {column.heading}
            </div>
            {/* Hash links are native <a>s — the client router is unreliable
                at scrolling to fragments; the browser always lands. */}
            {column.links.map((link) => {
              const Anchor = link.href.includes("#") ? "a" : Link;
              return (
                <Anchor
                  key={link.label}
                  href={link.href}
                  className="flex min-h-9 items-center text-[14px] leading-none text-white/75 hover:text-white sm:min-h-0"
                >
                  {link.label}
                </Anchor>
              );
            })}
          </RevealItem>
        ))}

        {/* The site's one "Contact us" block: the footer is on every page, so
            no separate page is needed. Styled as a fifth column so it lines up
            with the link columns. The legal pages no longer carry their own
            Contact sections; this is the one place the details appear. Every
            value comes from SITE, the same source the legal pages quote. */}
        <RevealItem>
          {/* Read as information, not links: one paragraph in the muted tone
              of the brand blurb, rather than the brighter, spaced-out rows the
              link columns use. */}
          <address id="contact-us" className="scroll-mt-24 not-italic">
            <div className="mb-4 text-[12px] leading-none font-medium tracking-[0.22em] text-white/40 uppercase">
              Contact us
            </div>
            <p className="m-0 max-w-[30ch] text-[14px] leading-[21px] text-white/55">
              {SITE.legalEntity}
              <br />
              {SITE.address}
              <br />
              <a
                href={`mailto:${SITE.contactEmail}`}
                className="text-white/75 underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white"
              >
                {SITE.contactEmail}
              </a>
            </p>
          </address>
        </RevealItem>
      </RevealGroup>

      <div className="mx-auto max-w-[1240px] px-5 pb-10 sm:px-8">
        <div className="border-t border-white/10 pt-6 text-[13px] leading-none text-white/40">
          © 2026 Yuvabe Studios. Auroville, India.
        </div>
      </div>
    </footer>
  );
}
