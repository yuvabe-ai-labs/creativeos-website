import { WorkflowCapsuleLoop } from "@/components/diagrams/workflow-capsule-loop";
import { WorkflowCapsuleLoopStacked } from "@/components/diagrams/workflow-capsule-loop-stacked";
import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeading } from "@/components/site/section";

const DEMO_VIDEO_SRC =
  "https://storage.googleapis.com/creativeos-assets/demo-assets/Demo(comp).mp4";

/**
 * Stand-in for the source's `<image-slot>`, which ships empty in the Design
 * Canvas file — the canvas screenshot was never dropped into it. Now filled
 * with a screen-capture demo of the production canvas.
 */
function ProductionCanvas() {
  return (
    // Aspect-ratio rather than a fixed height: the capture is a wide screen
    // recording, and `object-cover` in a 560px-tall box on a phone crops it to
    // a vertical sliver of the canvas. It keeps the fixed height from `lg`,
    // where 560px and the column width are already close to 16:9.
    <div className="relative aspect-[16/10] bg-surface lg:aspect-auto lg:h-[560px]">
      <video
        src={DEMO_VIDEO_SRC}
        autoPlay
        loop
        muted
        playsInline
        controls
        className="h-full w-full object-cover"
      />
    </div>
  );
}

/*
  The loop draws directly on the band's wash — no panel — with the board's
  workflow shapes (an outlined tile off the left, a ring top-right) behind it.
*/
export function Workflow() {
  return (
    <Section
      id="workflow"
      index="03"
      eyebrow="How it works"
      shapes="workflow"
    >
      <div>
        <Reveal>
          <SectionHeading>
            Work compounds instead of restarting.
          </SectionHeading>
        </Reveal>

        {/*
          The capsule loop from Sales Deck slide 03. Its viewBox is 1560 wide
          and the stage labels sit at 19-20px, so it needs roughly 1160px to
          stay legible — below `lg` the upright redraw runs instead. It used to
          scroll sideways inside an 860px box, which cut "Produce the asset"
          off the edge; half a loop is not a loop. No top padding: the loop
          sits close under its heading, as section 02's lens does.
        */}
        <Reveal delay={0.08}>
          <div data-signal-flow className="mt-8 sm:mt-10">
            <div className="hidden px-4 pb-6 lg:block">
              <WorkflowCapsuleLoop />
            </div>
            <div className="lg:hidden">
              <WorkflowCapsuleLoopStacked />
            </div>
          </div>
        </Reveal>

        {/* The one framed thing in the band: the window holding the canvas
            capture, a white frame lifted off the wash. */}
        <Reveal delay={0.08}>
          <div className="mt-9 overflow-hidden rounded-[16px] border border-line bg-white shadow-[0_24px_60px_rgba(12,18,48,.12)]">
            <div className="flex items-center gap-2.5 border-b border-line px-5 py-3.5">
              <span className="size-[9px] rounded-full bg-line" />
              <span className="size-[9px] rounded-full bg-line" />
              <span className="size-[9px] rounded-full bg-line" />
              <span className="ml-2 text-[13px] leading-none text-ink-soft">
                The production canvas
              </span>
            </div>
            <ProductionCanvas />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
