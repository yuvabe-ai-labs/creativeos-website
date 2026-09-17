/**
 * The signal lens, redrawn portrait for phones.
 *
 * `SignalLens` says its piece across 1080 units: five market signals on the
 * left, refracted through the brand-context lens in the middle, out as one
 * direction on the right. That composition cannot narrow. Its labels are sized
 * to RENDER at ~14px, which needs roughly 1160px of width — on a phone it was
 * scrolling sideways at 720px, where the same labels come out at 8.7px and half
 * the argument is off-screen.
 *
 * So this is the same argument turned through 90 degrees, not the same drawing
 * squeezed. Signals fan DOWN into a lens seen edge-on, and the direction leaves
 * from the bottom.
 *
 * WHY THE SIGNALS STAY IN A COLUMN. A literal rotation would put the five
 * labels in a row, and "Competitor pattern" alone is a third of a phone's
 * width. The labels have to stay stacked, so the fan turns instead: the dots
 * sit on a rail to the right of the labels and the rays sweep down-left into
 * the lens. That also keeps the right-aligned label column the wide version
 * uses, so the two read as the same diagram.
 *
 * IDS MUST NOT COLLIDE WITH `SignalLens`. Both SVGs are in the DOM at once —
 * the other one is only `hidden` — and SVG paint-server ids are resolved
 * document-wide, not per-SVG. A second `cosLensFill` here would lose to the
 * one already defined and the lens would render unfilled, on whichever of the
 * two happened to come second. Hence the `-v` suffix on every id below.
 *
 * Animation is shared with the wide version and needs no new keyframes: the
 * rays run `cosray` at "10 130" (period 140, matching its -140 travel) and the
 * output beam `cosbeam` at "10 80" against -90. Both hold at any path length
 * because the period equals the travel — see the note in globals.css.
 */

/* Five signals, top to bottom. `land` is where each ray meets the lens: spread
   across its top edge so they arrive as a fan rather than a single point, and
   ordered left-to-right with the column so no two rays cross. `delay` is
   carried over from the wide version, which staggers the comets 0.7s apart
   across the 3.6s cycle. */
const SIGNALS: Array<{
  label: string;
  /** Row baseline; the dot sits 4 units above it, on the 13px text's centre. */
  y: number;
  land: { x: number; y: number };
  delay: string;
}> = [
  { label: "Trending format", y: 62, land: { x: 120, y: 363.1 }, delay: "0s" },
  { label: "Competitor pattern", y: 104, land: { x: 140, y: 360.8 }, delay: "0.7s" },
  { label: "Seasonal moment", y: 146, land: { x: 160, y: 360 }, delay: "1.4s" },
  { label: "Audience shift", y: 188, land: { x: 180, y: 360.8 }, delay: "2.1s" },
  { label: "Past performance", y: 230, land: { x: 200, y: 363.1 }, delay: "2.8s" },
];

/** The rail the signal dots sit on, right of the longest label. */
const RAIL = 232;
/** Baseline of the lowest signal row — nothing may converge above this. */
const CLEAR = 300;

/**
 * Each ray leaves its dot straight down, stays in the corridor right of the
 * label column until it is past every label, and only then turns in to enter
 * the lens vertically.
 *
 * THE FIRST CONTROL POINT IS PINNED TO THE RAIL ON PURPOSE. A cubic stays
 * inside the hull of its four control points, so giving P0 and P1 the same `x`
 * guarantees the curve cannot drift left before it has dropped to `CLEAR`.
 * The first draft scaled both control points to a share of the drop instead,
 * which let the long upper rays turn early — and they ran straight through
 * "Seasonal moment", "Audience shift" and "Past performance".
 */
function ray(y: number, land: { x: number; y: number }) {
  return `M${RAIL},${y - 4} C${RAIL},${CLEAR} ${land.x},${land.y - 45} ${land.x},${land.y}`;
}

export function SignalLensStacked() {
  return (
    <svg
      viewBox="0 0 320 622"
      className="mx-auto block h-auto w-full max-w-[380px]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="cosLensGlow-v" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#5829c7" stopOpacity=".16" />
          <stop offset="1" stopColor="#5829c7" stopOpacity="0" />
        </radialGradient>
        {/* The wide lens runs its fill down the tall ellipse; this one runs it
            across the flat one, so the glass still lightens at both edges. */}
        <linearGradient
          id="cosLensFill-v"
          x1="56"
          y1="0"
          x2="264"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#ffffff" stopOpacity=".92" />
          <stop offset=".5" stopColor="#e9e4f6" stopOpacity=".85" />
          <stop offset="1" stopColor="#ffffff" stopOpacity=".92" />
        </linearGradient>
        <linearGradient
          id="cosBeam-v"
          x1="0"
          y1="440"
          x2="0"
          y2="541"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#9688c0" />
          <stop offset="1" stopColor="#5829c7" />
        </linearGradient>
      </defs>

      {/* Right-aligned to the same rail as the five signals, so it caps the
          column. `x` is 3 units past the items because letter-spacing adds a
          trailing space that an end anchor counts — the same correction the
          wide version makes. */}
      <text
        x="199"
        y="26"
        textAnchor="end"
        style={{ fontWeight: "500", fontSize: "12px", letterSpacing: "2.6px" }}
        fill="#5829c7"
      >
        MARKET SIGNALS
      </text>

      {SIGNALS.map((s) => (
        <text
          key={s.label}
          x="196"
          y={s.y}
          textAnchor="end"
          style={{ fontWeight: "500", fontSize: "13px" }}
          fill="#6b7280"
        >
          {s.label}
        </text>
      ))}

      {SIGNALS.map((s) => {
        const d = ray(s.y, s.land);
        return (
          <g key={s.label}>
            <path
              d={d}
              fill="none"
              stroke="#c3c9d4"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d={d}
              fill="none"
              stroke="#9688c0"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="10 130"
              style={{ animation: "cosray 3.6s linear infinite", animationDelay: s.delay }}
            />
          </g>
        );
      })}

      {SIGNALS.map((s) => (
        <circle
          key={s.label}
          cx={RAIL}
          cy={s.y - 4}
          r="4.5"
          fill="#fff"
          stroke="#c3c9d4"
          strokeWidth="1.8"
        />
      ))}

      {/* The lens, edge-on. */}
      <ellipse cx="160" cy="400" rx="150" ry="86" fill="url(#cosLensGlow-v)" />
      <ellipse
        cx="160"
        cy="400"
        rx="104"
        ry="40"
        fill="url(#cosLensFill-v)"
        stroke="#5829c7"
        strokeWidth="2"
      />
      {/* The specular: the wide lens carries it down the left edge, so here it
          runs along the top. */}
      <path
        d="M80,382 C118,372 202,372 240,382"
        fill="none"
        stroke="rgba(255,255,255,.9)"
        strokeWidth="3"
        strokeLinecap="round"
        opacity=".8"
      />
      <ellipse
        cx="160"
        cy="400"
        rx="104"
        ry="40"
        fill="rgba(88,41,199,.06)"
        style={{ animation: "cosglow 4s ease-in-out infinite", transformOrigin: "160px 400px" }}
      />
      {/* Inside the glass rather than above it: the wide version has clear air
          over the lens, this one has five rays landing there. */}
      <text
        x="160"
        y="405"
        textAnchor="middle"
        style={{ fontWeight: "500", fontSize: "12px", letterSpacing: "2.6px" }}
        fill="#5829c7"
      >
        BRAND CONTEXT
      </text>

      {/* Out the bottom: one direction. */}
      <path
        d="M160,440 L160,527"
        fill="none"
        stroke="url(#cosBeam-v)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M160,440 L160,527"
        fill="none"
        stroke="#fff"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeDasharray="10 80"
        style={{ animation: "cosbeam 2.4s linear infinite" }}
        opacity=".9"
      />
      <circle cx="160" cy="541" r="9" fill="#5829c7" />
      <circle
        cx="160"
        cy="541"
        r="16"
        fill="none"
        stroke="rgba(88,41,199,.30)"
        strokeWidth="2"
        style={{ animation: "cosglow 3s ease-in-out infinite", transformOrigin: "160px 541px" }}
      />
      <text
        x="160"
        y="581"
        textAnchor="middle"
        style={{ fontWeight: "500", fontSize: "12px", letterSpacing: "2.6px" }}
        fill="#5829c7"
      >
        ONE SHARP DIRECTION
      </text>
      <text
        x="160"
        y="605"
        textAnchor="middle"
        style={{ fontWeight: "500", fontSize: "13px", letterSpacing: "1px" }}
        fill="#9688c0"
      >
        fits the brand and the moment
      </text>
    </svg>
  );
}
