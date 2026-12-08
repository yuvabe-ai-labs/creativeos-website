import Link from "next/link";
import { Check, Star } from "lucide-react";

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Section, SectionHeading } from "@/components/site/section";

/**
 * The plans as the product's own Plans screen sells them (the "Plans" artboards
 * of the Plenty product canvas): three monthly credit plans, priced before 18%
 * GST, with the GST-inclusive total quoted underneath.
 *
 * Nothing on this site sells a subscription — there is no checkout here — so
 * every plan leads to the pilot application with that plan preselected.
 *
 * The cards copy the app's plan-card interaction: exactly one card is raised.
 * That is the popular plan at rest; hover or keyboard focus moves the raise to
 * another card. It is pure CSS (`.plan-grid` / `.plan-card` in globals.css), so
 * this stays a server component.
 */
type Plan = {
  name: string;
  positioning: string;
  /** Monthly price in rupees, before GST. */
  priceInr: number;
  features: readonly string[];
  cta: { label: string; href: string };
  /** Raised at rest and badged "Most popular". Exactly one plan. */
  popular?: boolean;
};

const GST_RATE = 0.18;
const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

const PLANS: readonly Plan[] = [
  {
    name: "Starter",
    positioning: "For a small team making a few campaigns a month.",
    priceInr: 2999,
    features: ["25,000 credits every month", "Renews monthly, cancel any time"],
    cta: { label: "Start with a pilot", href: "/pilot?plan=starter" },
  },
  {
    name: "Growth",
    positioning:
      "For an agency running campaigns for several brands every month.",
    priceInr: 9999,
    popular: true,
    features: ["80,000 credits every month", "Renews monthly, cancel any time"],
    cta: { label: "Start with a pilot", href: "/pilot?plan=growth" },
  },
  {
    name: "Pro",
    positioning: "For a busy studio making videos and images for many brands.",
    priceInr: 24999,
    features: [
      "2,10,000 credits every month",
      "Renews monthly, cancel any time",
    ],
    cta: { label: "Start with a pilot", href: "/pilot?plan=pro" },
  },
];

function PlanCard({ plan }: { plan: Plan }) {
  const total = Math.round(plan.priceInr * (1 + GST_RATE));

  return (
    <RevealItem className="h-full">
      <article
        className="plan-card"
        data-popular={plan.popular ? "" : undefined}
        aria-label={`${plan.name} plan`}
      >
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display m-0 text-[20px] leading-none font-bold tracking-[-0.02em] text-ink">
            {plan.name}
          </h3>
          {plan.popular ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-sun bg-sun px-2.5 py-1 text-[12px] leading-none font-semibold text-ink">
              <Star
                className="size-3 fill-current"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              Most popular
            </span>
          ) : null}
        </div>

        <p className="mt-2 mb-0 text-[14px] leading-[21px] text-ink-soft">
          {plan.positioning}
        </p>

        <div className="mt-6 flex items-baseline gap-1.5">
          <span className="font-display text-[36px] leading-none font-bold tracking-[-0.025em] text-ink">
            ₹{inr.format(plan.priceInr)}
          </span>
          <span className="text-[14px] leading-none text-ink-soft">
            / month
          </span>
        </div>
        <p className="mt-2 mb-0 text-[13px] leading-none text-ink-soft">
          + GST · ₹{inr.format(total)} in all
        </p>

        <Link href={plan.cta.href} className="plan-cta">
          {plan.cta.label}
        </Link>

        <ul className="mt-6 flex list-none flex-col gap-3 border-t border-line p-0 pt-6">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <Check
                className="mt-[3px] size-4 flex-none text-brand"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span className="text-[15px] leading-[22px] text-ink-muted">
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </article>
    </RevealItem>
  );
}

export function Pricing() {
  return (
    /*
      The cards are white on the band's tinted middle, which is what lifts
      them; the raised one adds the sun edge and halo (globals.css).
    */
    <Section id="pricing" index="06" eyebrow="Plans and pricing" shapes="pricing">
      <div>
        <Reveal>
          <SectionHeading>
            Priced by the volume you actually produce.
          </SectionHeading>
        </Reveal>

        {/* `pt-3` is headroom for the raised card's 12px lift. */}
        <RevealGroup className="plan-grid mt-10 grid grid-cols-1 gap-5 pt-3 md:grid-cols-3">
          {PLANS.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </RevealGroup>

        <Reveal delay={0.08}>
          <p className="mx-auto mt-8 mb-0 max-w-[62ch] text-center text-[13px] leading-[20px] text-ink-soft">
            Prices are before 18% GST. Plans renew every month until you
            cancel. Cancel any time; your plan works until the paid month ends.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
