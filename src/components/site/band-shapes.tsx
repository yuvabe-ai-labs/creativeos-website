/*
  The "primary as lines and shapes" layer from the v1 board: the brand colour
  carried into each band as faint discs, rings, rotated tiles and dot patches,
  sitting behind the content.

  No free-standing rules. The board's paired diagonal strokes were dropped:
  every other line on the page carries meaning (the hero's comet rays, the
  lens's signals, the capsule's track), so loose blue diagonals read as part
  of that flow — or as a broken line — rather than as background.

  Each band has its own small arrangement so the page does not repeat itself,
  but every piece is the same few devices at the same few tints. They are pure
  decoration — aria-hidden, no pointer events — and need the band to be
  `relative overflow-hidden` with its content lifted above them.
*/

type Shape = React.CSSProperties;
/** A shape, optionally kept off phones, where it would sit behind the copy. */
type Piece = Shape & { wideOnly?: true };

const wide = (shape: Shape): Piece => ({ ...shape, wideOnly: true });

/** The brand colour at `pct`% over transparent. */
const tint = (pct: number) =>
  `color-mix(in srgb, var(--color-brand) ${pct}%, transparent)`;

const disc = (pct: number): Shape => ({
  borderRadius: "50%",
  background: tint(pct),
});
const ring = (pct: number, style = "solid"): Shape => ({
  borderRadius: "50%",
  border: `1.5px ${style} ${tint(pct)}`,
});
const tile = (deg: number, pct: number): Shape => ({
  borderRadius: 72,
  transform: `rotate(${deg}deg)`,
  background: tint(pct),
});
const dots: Shape = {
  backgroundImage: `radial-gradient(${tint(35)} 1.5px, transparent 1.8px)`,
  backgroundSize: "16px 16px",
};

const BANDS = {
  hero: [
    { right: -160, top: -180, width: 560, height: 560, ...disc(7) },
    { left: -120, top: 120, width: 300, height: 300, ...ring(22) },
  ],
  context: [
    { left: -140, bottom: -140, width: 360, height: 360, ...tile(28, 6) },
  ],
  market: [
    { right: -120, bottom: -100, width: 360, height: 360, ...tile(68, 6) },
    wide({ right: -200, top: 56, width: 520, height: 520, ...ring(16) }),
    wide({ right: -120, top: 120, width: 360, height: 360, ...ring(22, "dashed") }),
    wide({ left: "3%", bottom: 56, width: 120, height: 96, ...dots }),
  ],
  workflow: [
    { left: -80, bottom: 120, width: 220, height: 220, borderRadius: 44, transform: "rotate(20deg)", border: `1.5px solid ${tint(22)}` },
    wide({ right: "8%", top: 58, width: 110, height: 110, ...ring(28) }),
  ],
  pipeline: [wide({ right: "8%", top: 80, width: 110, height: 110, ...ring(28) })],
  pilot: [
    { right: -150, bottom: -150, width: 360, height: 360, ...tile(-24, 6) },
    { right: "6%", bottom: 60, width: 90, height: 90, ...disc(8) },
  ],
  pricing: [wide({ right: "6%", top: 64, width: 120, height: 96, ...dots })],
  faq: [
    { left: -160, top: -140, width: 360, height: 360, ...tile(34, 6) },
    { right: -180, bottom: -180, width: 420, height: 420, ...ring(20) },
    { right: -90, bottom: -90, width: 240, height: 240, ...disc(7) },
  ],
} satisfies Record<string, Piece[]>;

export type BandShapesVariant = keyof typeof BANDS;

export function BandShapes({ variant }: { variant: BandShapesVariant }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {(BANDS[variant] as Piece[]).map(({ wideOnly, ...style }, i) => (
        <div
          key={i}
          className={wideOnly ? "absolute max-sm:hidden" : "absolute"}
          style={style}
        />
      ))}
    </div>
  );
}
