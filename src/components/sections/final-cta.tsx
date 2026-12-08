import { Reveal } from "@/components/motion/reveal";
import { CtaLink } from "@/components/site/cta-link";
import { HEADING_MEASURE } from "@/components/site/section";
import { cn } from "@/lib/utils";

export function FinalCta() {
  return (
    <section className="band-wash">
      <div className="mx-auto max-w-[1240px] px-5 pt-20 pb-24 sm:px-8 sm:pt-28 sm:pb-30">
        <Reveal>
          <h2
            className={cn(
              "font-display m-0 text-[clamp(2.125rem,4vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.025em] text-ink",
              HEADING_MEASURE,
            )}
          >
            Your next D2C creative should not start from zero.
          </h2>
          <p className="mt-5 mb-0 max-w-[780px] text-[17px] leading-[1.65] text-ink-soft text-pretty sm:mt-[22px] sm:text-[18px]">
            Pilot with one brand. Measure time, retries, and cost against your
            current process.
          </p>

          <div className="mt-[34px] flex flex-wrap gap-3">
            <CtaLink href="/pilot">Start with a Pilot</CtaLink>
            <CtaLink href="/pilot" tone="outline" withArrow={false}>
              Book a Product Walkthrough
            </CtaLink>
          </div>

          <p className="mt-6 mb-0 text-[14px] leading-[21px] text-ink-soft">
            For high-volume D2C agencies producing recurring reels and static
            posts.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
