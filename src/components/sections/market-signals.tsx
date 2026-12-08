import { SignalLens } from "@/components/diagrams/signal-lens";
import { SignalLensStacked } from "@/components/diagrams/signal-lens-stacked";
import { Reveal } from "@/components/motion/reveal";
import {
  Section,
  SectionHeading,
  SectionLede,
  SunUnderline,
} from "@/components/site/section";

export function MarketSignals() {
  return (
    <Section
      id="market"
      index="02"
      eyebrow="Connected to what is changing"
      shapes="market"
    >
      <div>
        <Reveal>
          <SectionHeading>
            Turn market signals into{" "}
            <span className="whitespace-nowrap">
              <SunUnderline>brand-relevant</SunUnderline>
            </span>{" "}
            creative directions.
          </SectionHeading>
          <SectionLede>
            From &ldquo;this format is trending&rdquo; to &ldquo;here is how it
            works for this brand.&rdquo;
          </SectionLede>
        </Reveal>

        <Reveal delay={0.08}>
          {/*
            The lens draws straight on the washed canvas — no panel.

            Two drawings of one argument, swapped at `lg`. The wide lens is
            authored so its labels RENDER at ~14px, which takes about 1160px of
            width; below `lg` there is nowhere near that, so the portrait
            redraw takes over rather than the wide one scrolling sideways at
            720px with its type down at 8.7px and its output off-screen.
          */}
          <div data-signal-flow className="mt-9 sm:mt-11">
            <div className="hidden lg:block">
              <SignalLens />
            </div>
            <div className="lg:hidden">
              <SignalLensStacked />
            </div>
          </div>
        </Reveal>

      </div>
    </Section>
  );
}
