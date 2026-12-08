/**
 * The create/learn capsule loop, from slide 03 of the CreativeOS Sales Deck.
 *
 * A single lit dot runs the capsule perimeter on a 12s cycle while a trailing
 * stroke draws in behind it. Both take their stroke from `cosLoopInk`, a
 * vertical gradient across the capsule: the top run is sky for CREATE, the
 * bottom brand blue for LEARN, and the end caps are where one becomes the
 * other — so the dot changes colour as it rounds them rather than switching.
 * Both halves are blues on purpose: the loop deepens from light to brand as
 * work turns into learning, instead of setting two hues against each other.
 *
 * The dot never stops. It runs the full 12s cycle without a hold, and the reset
 * happens underneath it: from 88% the trail and every latched marker fade back
 * to the start state, finishing at 99% — a beat before the dot comes round to
 * the beginning. The loop is one continuous revolution with no pause between
 * passes, and the dot appears to outrun its own trail as it dissolves behind.
 *
 * Each marker also throws an expanding ring as the dot reaches it, the same
 * pulse the chips use in section 01.
 *
 * The stage arrival times are derived from the path geometry, so do not round
 * them. They appear twice: as `animation-delay` on the ring pulses (a short
 * event, so a delay keeps it in phase) and baked into `cosstage1`-`cosstage6`
 * for the fills (a latch has to run to an absolute 100%, which a delay cannot
 * express — see the note in globals.css). The dark tone swaps to the
 * `cosstage1d`-`cosstage6d` twins, whose resting state is a navy marker.
 *
 * Geometry ported verbatim from the Design Canvas source; see
 * design-reference/. Colours are toned: `light` is the v1 palette the site
 * uses, `dark` restates every value for a navy ground. The `Y` and `P` keys
 * are the CREATE and LEARN runs; the letters predate the v1 palette.
 */
const TONES = {
  light: {
    guide: "#c5cbdc",
    gradTop: "#0ea5e9",
    gradMid: "#4d89ff",
    gradBot: "#0057ff",
    // The capsule's body: a defined shape with a crisp edge, as the signal
    // lens in section 02 is drawn — sky tint over brand tint (#e3ecff is the
    // lens's own fill), white where they meet at the divider.
    body: ["#e2f4fc", "#f8fbff", "#e3ecff"],
    bodyEdge: "rgba(0,87,255,.14)",
    // A hairline in the edge's tint: white on the body's white midpoint
    // would read as a soft band, not a line.
    divider: "rgba(0,87,255,.16)",
    dividerWidth: 1.5,
    create: "var(--color-sky-deep)",
    createOpacity: 1,
    learn: "var(--color-brand)",
    learnOpacity: 1,
    marker: "#fff",
    markerEdge: "#aeb4c8",
    ringY: "rgba(2,132,199,.5)",
    ringP: "rgba(0,87,255,.5)",
    num: "#0057ff",
    label: "#5b6282",
    tick: "#c5cbdc",
    // No comet glow: the dot runs crisp, with no blurred haze trailing it.
    glowTravel: 0,
    glowY: "rgba(14,165,233,.35)",
    glowP: "rgba(0,87,255,.35)",
    stage: (n: number) => `cosstage${n}`,
  },
  dark: {
    guide: "rgba(255,255,255,.16)",
    gradTop: "#38bdf8",
    gradMid: "#4d89ff",
    gradBot: "#4d89ff",
    body: ["rgba(56,189,248,.14)", "rgba(255,255,255,.03)", "rgba(77,137,255,.18)"],
    bodyEdge: "rgba(255,255,255,.14)",
    divider: "rgba(255,255,255,.25)",
    dividerWidth: 3,
    create: "#38bdf8",
    createOpacity: 1,
    learn: "#4d89ff",
    learnOpacity: 1,
    marker: "#141b3d",
    markerEdge: "rgba(255,255,255,.35)",
    ringY: "rgba(56,189,248,.55)",
    ringP: "rgba(77,137,255,.6)",
    num: "#4d89ff",
    label: "rgba(255,255,255,.6)",
    tick: "rgba(255,255,255,.18)",
    glowTravel: 0,
    glowY: "rgba(56,189,248,.5)",
    glowP: "rgba(77,137,255,.55)",
    stage: (n: number) => `cosstage${n}d`,
  },
} as const;

/* The comet's taper, widest at the dot: a short wide core, a mid layer, a
   long thin tail. `ahead` extends forward from the dot's BACK edge — the dot
   dash is 18 long, so the core's 21 puts the glow's nose ~3 units (~2px
   rendered) past the dot, reading as the comet's head pushing forward.
   `behind` trails; `o` scales the tone's `glowTravel`. Exported for the
   temporary tuning panel; widths are the hand-tuned values from that panel.
   Shipped off: both tones set `glowTravel` to 0, so the dot runs crisp and
   none of this is drawn. Only the tuning panel, passing its own `travel`,
   still previews a glow. */
const GLOW_BLUR = 6;
/* The arrival pools, scaled down from the tuned 176x83 so they sit inside the
   capsule as a lit patch under the marker rather than washing across it. */
const POOL_RADIUS = 0.6;
export const DEFAULT_GLOW_LAYERS = [
  { w: 11.2, ahead: 21, behind: 50, o: 1 },
  { w: 7.3, ahead: 12, behind: 110, o: 0.7 },
  { w: 4, ahead: 6, behind: 190, o: 0.5 },
];

/** Live overrides for the bounce light — only the temporary tuning panel
    passes this; every field falls back to the shipped value. */
export type CapsuleGlow = {
  /** Base opacity of the travelling comet (defaults per tone). */
  travel?: number;
  /** feGaussianBlur stdDeviation softening the comet (default GLOW_BLUR). */
  blur?: number;
  /** Held bulb-glow opacity (default 0.09, via --cos-glow-bulb). */
  bulb?: number;
  /** Radius multiplier for the arrival pools (default POOL_RADIUS; 1 = 176x83). */
  bulbRadius?: number;
  layers?: typeof DEFAULT_GLOW_LAYERS;
};

const STEPS = [
  { x: 360, y: 205, ring: "ringY", delay: "0.1s", stage: 1, num: "01", label: "Begin with context", top: true },
  { x: 640, y: 205, ring: "ringY", delay: "1.45s", stage: 2, num: "02", label: "Add a market signal", top: true },
  { x: 920, y: 205, ring: "ringY", delay: "2.8s", stage: 3, num: "03", label: "Explore directions", top: true },
  { x: 1200, y: 205, ring: "ringY", delay: "4.15s", stage: 4, num: "04", label: "Produce the asset", top: true },
  { x: 960, y: 435, ring: "ringP", delay: "7.23s", stage: 5, num: "05", label: "Review and refine", top: false },
  { x: 580, y: 435, ring: "ringP", delay: "9.07s", stage: 6, num: "06", label: "Reuse what was learned", top: false },
] as const;

export function WorkflowCapsuleLoop({
  tone = "light",
  glow,
}: {
  tone?: "light" | "dark";
  glow?: CapsuleGlow;
}) {
  const t = TONES[tone];
  const glowTravel = glow?.travel ?? t.glowTravel;
  const glowLayers = glow?.layers ?? DEFAULT_GLOW_LAYERS;
  const capsule =
    "M340,205 L1220,205 A115,115 0 0 1 1220,435 L340,435 A115,115 0 0 1 340,205 Z";

  return (
    <svg
      // Starts at y=60, not 0: the stage numbers top out at ~y=77, so the
      // first 60 units were empty and only pushed the loop off its heading.
      viewBox="0 60 1560 500"
      className="block h-auto w-full"
      aria-hidden="true"
      style={{ "--cos-glow-bulb": glow?.bulb } as React.CSSProperties}
    >
      <path d="M355,190 A130,130 0 0 1 485,320 A130,130 0 0 1 355,450 L1205,450 A130,130 0 0 1 1075,320 A130,130 0 0 1 1205,190 Z" fill="none" opacity="0" />
      <path d={capsule} fill="none" stroke={t.guide} strokeWidth="2.4" strokeDasharray="2 14" strokeLinecap="round" />
      <defs>
        {/* Sky at the top run (y=205), brand blue at the bottom (y=435). The
            blend lands entirely in the end caps, which is exactly where CREATE
            turns into LEARN — a brand-soft midpoint keeps the ramp's lightness
            falling evenly from sky to brand. */}
        <linearGradient id="cosLoopInk" gradientUnits="userSpaceOnUse" x1="0" y1="205" x2="0" y2="435">
          <stop offset="0%" stopColor={t.gradTop} />
          <stop offset="50%" stopColor={t.gradMid} />
          <stop offset="100%" stopColor={t.gradBot} />
        </linearGradient>
        <linearGradient id="cosBody" gradientUnits="userSpaceOnUse" x1="0" y1="235" x2="0" y2="405">
          <stop offset="0%" stopColor={t.body[0]} />
          <stop offset="50%" stopColor={t.body[1]} />
          <stop offset="100%" stopColor={t.body[2]} />
        </linearGradient>
        {/* Bounce light. The travelling comet is blurred dashes; the arrival
            pools are radial gradients — inherently soft, so only the dashes
            need the filter. */}
        {/* The region must outgrow the default -10%: the capsule's bbox is
            only ~230 tall, so 10% (~23 units) walls in a 20-blur (~60-unit
            spread) and slices the haze off at the capsule's outer edge. */}
        <filter id="cosGlowBlur" x="-10%" y="-45%" width="120%" height="190%">
          <feGaussianBlur stdDeviation={glow?.blur ?? GLOW_BLUR} />
        </filter>
        <radialGradient id="cosStageGlowY">
          <stop offset="0%" stopColor={t.glowY} />
          <stop offset="100%" stopColor="rgba(14,165,233,0)" />
        </radialGradient>
        <radialGradient id="cosStageGlowP">
          <stop offset="0%" stopColor={t.glowP} />
          <stop offset="100%" stopColor="rgba(0,87,255,0)" />
        </radialGradient>
      </defs>
      <path d={capsule} fill="none" stroke="url(#cosLoopInk)" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="2483 2483" style={{ animation: "cosloopDraw 12s linear infinite,cosloopTrail 12s linear infinite" }} />
      <path d={capsule} fill="none" stroke="url(#cosLoopInk)" strokeWidth="6" strokeLinecap="round" strokeDasharray="18 2470" style={{ animation: "cosloopW 12s linear infinite" }} />
      <path d="M250,320 A85,85 0 0 1 335,235 L1225,235 A85,85 0 0 1 1310,320 A85,85 0 0 1 1225,405 L335,405 A85,85 0 0 1 250,320 Z" fill="url(#cosBody)" stroke={t.bodyEdge} strokeWidth="1.5" />
      {/* The travelling bounce light, shaped like a comet: three dashes on
          the dot's own `cosloopW` clock (same animation = same phase, always;
          keeping the phase in a separate keyframe is what drifted before). A
          stroke cannot taper, so the taper is stacked: a short wide core
          under the dot, a mid layer trailing further, a long thin tail — the
          blur melts the steps together. Each dash pattern is
          `ahead gap behind 0.01`: `ahead` sits under the dot, `behind` trails
          it. The closing gap is 0.01, NOT 0 — browsers drop zero-length
          segments and spec-duplicate the then-odd list into a doubled period
          with a rogue capsule-length dash. Every pattern sums to the dot's
          2488 exactly, so nothing drifts. Butt caps, because a round cap
          renders short dashes as fat discs. Off unless `glowTravel` > 0. */}
      {glowTravel > 0
        ? glowLayers.map((l) => (
            <path key={l.w} d={capsule} fill="none" stroke="url(#cosLoopInk)" strokeWidth={l.w} strokeLinecap="butt" strokeDasharray={`${l.ahead} ${2487.99 - l.ahead - l.behind} ${l.behind} 0.01`} opacity={glowTravel * l.o} filter="url(#cosGlowBlur)" style={{ animation: "cosloopW 12s linear infinite" }} />
          ))
        : null}
      {/* The arrival bounce light: one soft pool per marker, just inside the
          capsule. Eases on to a steady bulb-glow as the dot arrives — no
          pop — holds while the marker is latched, and fades with the 88%
          reset. Uses the baked-percentage `cosstageGlow1`-`6` keyframes, not
          a delay (same reasoning as the marker fills; see globals.css). */}
      {STEPS.map((s) => (
        <ellipse key={s.num} cx={s.x} cy={s.top ? 232 : 408} rx={176 * (glow?.bulbRadius ?? POOL_RADIUS)} ry={83 * (glow?.bulbRadius ?? POOL_RADIUS)} fill={`url(#cosStageGlow${s.ring === "ringY" ? "Y" : "P"})`} opacity="0" style={{ animation: `cosstageGlow${s.stage} 12s linear infinite` }} />
      ))}
      <line x1="290" y1="320" x2="1270" y2="320" stroke={t.divider} strokeWidth={t.dividerWidth} strokeLinecap="round" />

      <text x="780" y="291" textAnchor="middle" style={{ fontWeight: "700", fontSize: "38px", fontFamily: "var(--font-bricolage), sans-serif", letterSpacing: ".18em" }} fill={t.create} opacity={t.createOpacity}>CREATE</text>
      <text x="780" y="376" textAnchor="middle" style={{ fontWeight: "700", fontSize: "38px", fontFamily: "var(--font-bricolage), sans-serif", letterSpacing: ".18em" }} fill={t.learn} opacity={t.learnOpacity}>LEARN</text>

      {STEPS.map((s) => (
        <g key={s.num}>
          <circle cx={s.x} cy={s.y} r="16" fill="none" stroke={t[s.ring]} strokeWidth="1.6" opacity="0" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "cosstageW 12s linear infinite", animationDelay: s.delay }} />
          <circle cx={s.x} cy={s.y} r="13" fill={t.marker} stroke={t.markerEdge} strokeWidth="3.4" style={{ transformBox: "fill-box", transformOrigin: "center", animation: `${t.stage(s.stage)} 12s linear infinite` }} />
          <text x={s.x} y={s.top ? 92 : 500} textAnchor="middle" style={{ fontWeight: "600", fontSize: "20px", letterSpacing: "1.4px" }} fill={t.num}>{s.num}</text>
          <text x={s.x} y={s.top ? 124 : 532} textAnchor="middle" style={{ fontWeight: "500", fontSize: "19px" }} fill={t.label}>{s.label}</text>
          {s.top ? (
            <line x1={s.x} y1="142" x2={s.x} y2="184" stroke={t.tick} strokeWidth="2" />
          ) : null}
        </g>
      ))}
    </svg>
  );
}
