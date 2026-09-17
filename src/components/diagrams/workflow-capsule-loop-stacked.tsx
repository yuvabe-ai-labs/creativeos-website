import { DEFAULT_GLOW_LAYERS } from "@/components/diagrams/workflow-capsule-loop";

/**
 * The create/learn capsule loop, stood on its end for phones.
 *
 * `WorkflowCapsuleLoop` is 1560 units wide with 19-20px stage labels, so it
 * needs roughly 1160px to stay legible. On a phone it was scrolling sideways
 * inside an 860px box, which cut "Produce the asset" off the right edge — and
 * cutting a loop in half loses the only thing it is drawing.
 *
 * This is the same capsule turned upright, running the same devices: the
 * dashed guide track, the trail drawing in behind the dot, the three-layer
 * comet glow, the amber and purple clouds, and markers that latch as the dot
 * reaches them and hold until the loop restarts.
 *
 * WHAT CHANGES, AND WHY. On the wide version the stages straddle the capsule:
 * 01-04 along the top run, 05-06 along the bottom. Upright, that would put
 * 05 and 06 outside the left edge with 24 units of room for "Reuse what was
 * learned". So all six sit on the right edge instead and their labels run
 * outward into the clear half of the frame. The two runs are then told by the
 * gradient, the divider and the CREATE/LEARN labels rather than by which side
 * a stage is on; the left edge carries no stages, which reads as the return.
 *
 * CREATE AND LEARN ARE SET SMALL, NOT ROTATED. They were turned on their side
 * to keep the wide version's display size, and sideways words are not
 * readable. Upright the capsule's interior is 88 units across, so they take
 * the site's eyebrow treatment — tracked caps, horizontal — instead. Smaller
 * than the wide version's 38px, and legible, which it was not.
 *
 * `pathLength` IS WHAT MAKES THE EFFECTS PORTABLE. The wide version sums every
 * dash pattern to the capsule's literal 2488 units and warns that nothing may
 * drift. Declaring `pathLength={2488}` here re-bases this path to those same
 * units whatever its real length (996.5), so the dot's `18 2470` and all three
 * `DEFAULT_GLOW_LAYERS` patterns are reused verbatim rather than recomputed.
 * Only stroke widths and the blur are converted, because those are absolute.
 *
 * WHAT COULD NOT BE SHARED is anything keyed to where the stages sit: the
 * travel keyframe (paced — see globals.css) and the six latches. Their
 * percentages belong to the wide geometry, so this has its own `cosstageV1`-`V6`.
 */

/* Dark tone only: this diagram is used in one place, the night workflow band.
   Values lifted from `TONES.dark` in the wide version so the two match. */
const IN = {
  gradTop: "#ffca2d",
  gradMid: "#9688c0",
  gradBot: "#7343e3",
  guide: "rgba(255,255,255,.16)",
  divider: "rgba(255,255,255,.25)",
  create: "#ffca2d",
  learn: "#9688c0",
  marker: "#1a1237",
  markerEdge: "rgba(255,255,255,.35)",
  ringY: "rgba(255,202,45,.55)",
  ringP: "rgba(150,136,192,.6)",
  num: "#9688c0",
  label: "rgba(255,255,255,.6)",
  cloudY: ["rgba(255,202,45,.20)", "rgba(255,202,45,.06)", "rgba(255,202,45,0)"],
  cloudP: ["rgba(115,67,227,.30)", "rgba(115,67,227,.10)", "rgba(115,67,227,0)"],
  glowTravel: 0.95,
} as const;

/* The capsule: a stadium 88 wide, its straight edges running y=84 to y=444,
   closed top and bottom by semicircular caps of the same 44 radius. */
const RIGHT = 112;
const LEFT = 24;
const TOP = 84;
const BOTTOM = 444;
const CAP = 44;

const LOOP = `M${RIGHT},${TOP} L${RIGHT},${BOTTOM} A${CAP},${CAP} 0 0 1 ${LEFT},${BOTTOM} L${LEFT},${TOP} A${CAP},${CAP} 0 0 1 ${RIGHT},${TOP} Z`;
/* The clouds sit inside the stroke, as they do on the wide capsule. */
const CLOUD = "M106,78 L106,450 A38,38 0 0 1 30,450 L30,78 A38,38 0 0 1 106,78 Z";

/* Where CREATE hands over to LEARN — between stages 04 and 05, matching the
   wide version's divider. */
const DIVIDE = 336;
const CYCLE = 12;

/**
 * Absolute lengths convert by RENDERED size, not by viewBox ratio. The wide
 * capsule shows 1560 units in ~1144px (x0.733); this shows 320 in ~350px
 * (x1.094). So a width there is worth 0.733/1.094 of itself here — without
 * this the comet would come out roughly half as heavy as the one it copies.
 */
const K = 0.733 / 1.094;

/* Arrivals are even by construction: the travel keyframe walks the stage edge
   over the first 70% of the cycle, and the six stages divide it equally. */
const STEPS = [
  { num: "01", label: "Begin with context" },
  { num: "02", label: "Add a market signal" },
  { num: "03", label: "Explore directions" },
  { num: "04", label: "Produce the asset" },
  { num: "05", label: "Review and refine" },
  { num: "06", label: "Reuse what was learned" },
].map((s, i) => {
  const y = TOP + i * ((BOTTOM - TOP) / 5);
  return { ...s, y, create: y < DIVIDE, delay: `${(i * 14 * CYCLE) / 100}s` };
});

export function WorkflowCapsuleLoopStacked() {
  return (
    <svg
      viewBox="0 0 320 512"
      className="mx-auto block h-auto w-full max-w-[380px]"
      aria-hidden="true"
    >
      <defs>
        {/* Amber at the top run, purple at the foot, lavender where they meet,
            so the dot changes colour as it rounds the caps rather than
            switching at a seam. Suffixed `-v`: SVG paint-server ids resolve
            document-wide and the wide version is in the DOM at the same time,
            only hidden. */}
        <linearGradient
          id="cosLoopInk-v"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1={TOP}
          x2="0"
          y2={BOTTOM}
        >
          <stop offset="0%" stopColor={IN.gradTop} />
          <stop offset="50%" stopColor={IN.gradMid} />
          <stop offset="100%" stopColor={IN.gradBot} />
        </linearGradient>
        <radialGradient id="cosCloudY-v" cx="50%" cy="16%" r="72%">
          <stop offset="0%" stopColor={IN.cloudY[0]} />
          <stop offset="55%" stopColor={IN.cloudY[1]} />
          <stop offset="100%" stopColor={IN.cloudY[2]} />
        </radialGradient>
        <radialGradient id="cosCloudP-v" cx="50%" cy="86%" r="72%">
          <stop offset="0%" stopColor={IN.cloudP[0]} />
          <stop offset="55%" stopColor={IN.cloudP[1]} />
          <stop offset="100%" stopColor={IN.cloudP[2]} />
        </radialGradient>
        {/* The region has to outgrow the default -10%: this bbox is narrow, so
            a percentage of its width walls the haze in and slices it off at
            the capsule's edge. Wide on x, modest on y — the opposite of the
            wide version, whose bbox is short and long. */}
        <filter id="cosGlowBlur-v" x="-70%" y="-20%" width="240%" height="140%">
          <feGaussianBlur stdDeviation={20 * K} />
        </filter>
      </defs>

      {/* The track. */}
      <path
        d={LOOP}
        fill="none"
        stroke={IN.guide}
        strokeWidth={2.4 * K}
        // The dash pattern is a length too, so it converts like the widths.
        // Left at the wide version's "2 14" the track reads as sparse dots
        // here, because the same units are ~5x larger in a 320 viewBox.
        strokeDasharray={`${2 * K} ${14 * K}`}
        strokeLinecap="round"
      />
      {/* The trail, drawn in behind the dot and cleared with the loop. */}
      <path
        d={LOOP}
        pathLength={2488}
        fill="none"
        stroke="url(#cosLoopInk-v)"
        strokeWidth={2.6 * K}
        strokeLinecap="round"
        strokeDasharray="2483 2483"
        opacity="0.85"
        style={{
          animation: `cosloopVDraw ${CYCLE}s linear infinite, cosloopTrail ${CYCLE}s linear infinite`,
        }}
      />

      <path d={CLOUD} fill="url(#cosCloudY-v)" />
      <path d={CLOUD} fill="url(#cosCloudP-v)" />

      {/* The comet's taper, stacked: a short wide core under the dot, a mid
          layer trailing further, a long thin tail — the blur melts the steps
          together. Patterns are the wide version's, valid here because of
          `pathLength`; only the widths convert. Every one sums to 2488, and
          the closing gap is 0.01 rather than 0 because browsers drop
          zero-length segments and then double the period. */}
      {DEFAULT_GLOW_LAYERS.map((l) => (
        <path
          key={l.w}
          d={LOOP}
          pathLength={2488}
          fill="none"
          stroke="url(#cosLoopInk-v)"
          strokeWidth={l.w * K}
          strokeLinecap="butt"
          strokeDasharray={`${l.ahead} ${2487.99 - l.ahead - l.behind} ${l.behind} 0.01`}
          opacity={IN.glowTravel * l.o}
          filter="url(#cosGlowBlur-v)"
          style={{ animation: `cosloopV ${CYCLE}s linear infinite` }}
        />
      ))}
      {/* The dot itself, on the same clock as its glow — same animation means
          same phase, always. */}
      <path
        d={LOOP}
        pathLength={2488}
        fill="none"
        stroke="url(#cosLoopInk-v)"
        strokeWidth={6 * K}
        strokeLinecap="round"
        strokeDasharray="18 2470"
        style={{ animation: `cosloopV ${CYCLE}s linear infinite` }}
      />

      <line
        x1={LEFT + 12}
        y1={DIVIDE}
        x2={RIGHT - 12}
        y2={DIVIDE}
        stroke={IN.divider}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <text
        x="68"
        y="196"
        textAnchor="middle"
        style={{
          fontWeight: "600",
          fontSize: "12px",
          fontFamily: "var(--font-clash-display), sans-serif",
          letterSpacing: ".18em",
        }}
        fill={IN.create}
        opacity=".85"
      >
        CREATE
      </text>
      <text
        x="68"
        y="408"
        textAnchor="middle"
        style={{
          fontWeight: "600",
          fontSize: "12px",
          fontFamily: "var(--font-clash-display), sans-serif",
          letterSpacing: ".18em",
        }}
        fill={IN.learn}
        opacity=".75"
      >
        LEARN
      </text>

      {STEPS.map((s, i) => (
        <g key={s.num}>
          <circle
            cx={RIGHT}
            cy={s.y}
            r={16 * K}
            fill="none"
            stroke={s.create ? IN.ringY : IN.ringP}
            strokeWidth="1.4"
            opacity="0"
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
              animation: `cosstageW ${CYCLE}s linear infinite`,
              animationDelay: s.delay,
            }}
          />
          <circle
            cx={RIGHT}
            cy={s.y}
            r={13 * K}
            // Also set as attributes, not left to the keyframe: under
            // prefers-reduced-motion globals.css kills every animation inside
            // [data-signal-flow], and a circle with no fill of its own would
            // fall back to solid black.
            fill={IN.marker}
            stroke={IN.markerEdge}
            strokeWidth={3.4 * K}
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
              animation: `cosstageV${i + 1} ${CYCLE}s linear infinite`,
            }}
          />
          <text
            x="130"
            y={s.y + 4.5}
            style={{ fontWeight: "600", fontSize: "12px", letterSpacing: "1.4px" }}
            fill={IN.num}
          >
            {s.num}
          </text>
          <text
            x="156"
            y={s.y + 4.5}
            style={{ fontWeight: "500", fontSize: "13px" }}
            fill={IN.label}
          >
            {s.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
