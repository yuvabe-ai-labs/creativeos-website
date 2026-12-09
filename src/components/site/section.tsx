import { Reveal } from "@/components/motion/reveal";
import { BandShapes, type BandShapesVariant } from "@/components/site/band-shapes";
import { cn } from "@/lib/utils";

/**
 * The page is a stack of numbered, rule-separated bands sharing one measure
 * (`max-w-page`, set in globals.css). `Section` owns that chrome so each section file is only its content.
 *
 * Every band stands on the same ground — white washing to a 4% brand tint —
 * with its own arrangement of brand shapes behind the content.
 */
export function Section({
  id,
  index,
  eyebrow,
  shapes,
  className,
  children,
}: {
  id?: string;
  /** Two-digit counter set before the eyebrow, e.g. "01". */
  index?: string;
  eyebrow?: string;
  /** Which band's arrangement of brand shapes to draw behind the content. */
  shapes?: BandShapesVariant;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        // scroll-mt keeps anchored sections from landing under the sticky
        // header — it must track the header's own responsive height (h-16,
        // then 72px from `sm`), or every /#hash lands 8px short on a phone.
        "band-wash relative scroll-mt-16 overflow-hidden border-b border-line sm:scroll-mt-[72px]",
        className,
      )}
    >
      {shapes ? <BandShapes variant={shapes} /> : null}
      <div className="relative z-[1] mx-auto flex max-w-page flex-col gap-7 px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        {eyebrow ? (
          <Reveal>
            <Eyebrow>{index ? `${index} · ${eyebrow}` : eyebrow}</Eyebrow>
          </Reveal>
        ) : null}
        {children}
      </div>
    </section>
  );
}

/** The board's eyebrow: tracked caps in the muted ink. */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "text-[12px] leading-[1.4] font-semibold tracking-[0.12em] text-ink-soft uppercase",
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * Section headline. Bricolage Grotesque at a viewport-fluid size.
 *
 * One measure for every section, so set it here rather than per call site:
 * up to 32ch (~900px at the 44px top size; Bricolage's `ch` is a wide 0.64em,
 * so 32ch holds ~42 characters). A headline that short stays on one line; a
 * longer one breaks into two even lines — `text-balance` — rather than three,
 * and never leaves a single word alone on the last line. It does not run the
 * full 1176px: a 60-character display line is too long to take in at a glance.
 */
export const HEADING_MEASURE = "max-w-[32ch] text-balance";

export function SectionHeading({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "font-display m-0 text-[clamp(1.875rem,3.6vw,2.75rem)] leading-[1.1] font-bold tracking-[-0.025em] text-ink",
        HEADING_MEASURE,
        className,
      )}
    >
      {children}
    </h2>
  );
}

/** Supporting paragraph under a section heading. */
export function SectionLede({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "mt-4 mb-0 max-w-[60ch] text-[17px] leading-[1.65] text-ink-soft text-pretty sm:mt-5",
        className,
      )}
    >
      {children}
    </p>
  );
}

/** The one word a headline turns on, underlined in sun. */
export function SunUnderline({ children }: { children: React.ReactNode }) {
  return <span className="sun-underline">{children}</span>;
}

/** The white, hairline-bordered panel every diagram sits inside. */
export function DiagramFrame({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "panel",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
