import type { Metadata } from "next";

import { LegalPage, type TocEntry } from "@/components/legal/legal-page";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Terms & Conditions | ${SITE.product}`,
  description: `The terms on which ${SITE.product} is provided, including acceptable use, ownership of your content, and the rules that apply when you connect an Instagram Business account.`,
  alternates: { canonical: "/terms" },
  // Must stay crawlable and anonymously reachable for Meta App Review.
  robots: { index: true, follow: true },
};

const TOC: TocEntry[] = [
  { id: "agreement", label: "The agreement" },
  { id: "service", label: "What the service is" },
  { id: "accounts", label: "Accounts and access" },
  { id: "pilot", label: "Pilots and early access" },
  { id: "your-content", label: "Your content" },
  { id: "generated-output", label: "Generated output" },
  { id: "acceptable-use", label: "Acceptable use" },
  { id: "meta", label: "Instagram and Meta" },
  { id: "third-party", label: "Other third-party services" },
  { id: "fees", label: "Fees" },
  { id: "refunds", label: "Refunds and cancellation" },
  { id: "our-ip", label: "Our intellectual property" },
  { id: "confidentiality", label: "Confidentiality" },
  { id: "warranties", label: "Disclaimers" },
  { id: "liability", label: "Limitation of liability" },
  { id: "indemnity", label: "Indemnity" },
  { id: "termination", label: "Term and termination" },
  { id: "governing-law", label: "Governing law" },
  { id: "changes", label: "Changes" },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      summary={`These terms govern your use of ${SITE.product}. They cover what the service does, what you may and may not do with it, who owns what, how cancellation and refunds work, and the additional rules that apply when you connect an Instagram Business account for publishing.`}
      toc={TOC}
    >
      <h2 id="agreement">1. The agreement</h2>
      <p>
        These terms are between you and <strong>{SITE.legalEntity}</strong>,{" "}
        {SITE.address}, the operator of {SITE.product}. By using {SITE.product}{" "}
        you agree to them. If you are using it for an organisation, you confirm
        you are authorised to accept these terms on its behalf, and
        &ldquo;you&rdquo; means that organisation.
      </p>
      <p>
        If we have signed a separate written agreement with your organisation and
        it conflicts with these terms, that agreement takes precedence.
      </p>
      <p>
        Our <a href="/privacy">Privacy Policy</a> forms part of these terms.
      </p>

      <h2 id="service">2. What the service is</h2>
      <p>
        {SITE.product} is a production workspace for creating marketing assets.
        It holds brand context, scripts and references, coordinates third-party
        AI models to generate prompts, images and video, records every attempt
        and approval, and can publish approved assets to social accounts you
        connect.
      </p>
      <p>
        {SITE.product} produces the individual assets that make up a piece of
        content. It does not assemble finished reels, edit timelines or sync
        audio; that work stays in your own editing software.
      </p>

      <h2 id="accounts">3. Accounts and access</h2>
      <p>
        Accounts are provisioned by us for organisations we work with.{" "}
        {SITE.product} is not open to public self-signup. You are responsible for
        keeping credentials secure, for activity under your accounts, and for
        telling us promptly at{" "}
        <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a> if you
        suspect unauthorised access.
      </p>
      <p>
        You must be at least 18 years old and legally able to enter a contract.
      </p>

      <h2 id="pilot">4. Pilots and early access</h2>
      <p>
        {SITE.product} is offered to some organisations as a pilot or early
        access. Pilot features may change, break or be withdrawn, and we may
        limit usage. Any performance figures we publish describe our own
        production workflows; they are not a promise of the results you will get.
      </p>

      <h2 id="your-content">5. Your content</h2>
      <p>
        You keep ownership of everything you bring into {SITE.product} — brand
        context, scripts, briefs, uploaded files and reference material. You grant
        us a licence to host, process, transmit and display it strictly as needed
        to operate the service for you, including sending it to the AI model
        providers and publishing destinations you choose.
      </p>
      <p>You are responsible for confirming that you hold the rights to:</p>
      <ul>
        <li>
          the material you upload, including photographs, footage, logos, music
          and any likeness appearing in them;
        </li>
        <li>
          the reference images you collect, and their use as inputs to
          generation;
        </li>
        <li>
          the claims made in your client&apos;s content, and its compliance with
          advertising law and platform rules.
        </li>
      </ul>
      <p>
        We do not use your content to train our own models, and we do not use it
        to serve other customers.
      </p>

      <h2 id="generated-output">6. Generated output</h2>
      <p>
        Output produced through {SITE.product} is generated by third-party AI
        models. As between you and us, it is yours to use, subject to the terms of
        the model provider that produced it.
      </p>
      <p>
        AI output can be wrong, derivative of existing work, or unsuitable for
        publication. It may misrepresent a product, a claim or a person.{" "}
        <strong>
          You are responsible for reviewing every asset before it is published or
          delivered to a client.
        </strong>{" "}
        The review checkpoints in the product are there to help you do that; they
        do not transfer that responsibility to us. We do not warrant that output
        is accurate, original, non-infringing or fit for any particular purpose.
      </p>

      <h2 id="acceptable-use">7. Acceptable use</h2>
      <p>You must not use {SITE.product} to:</p>
      <ul>
        <li>
          break the law, infringe intellectual property, or violate anyone&apos;s
          privacy or publicity rights;
        </li>
        <li>
          create sexual content involving minors, or any content that sexualises a
          real person without their consent;
        </li>
        <li>
          create a synthetic likeness or voice of a real person without their
          permission, or content designed to deceive people about who is speaking
          or what happened;
        </li>
        <li>
          produce harassing, hateful, or violent content, or content promoting
          self-harm;
        </li>
        <li>
          make false or unsubstantiated advertising claims, including health,
          medical or financial claims;
        </li>
        <li>
          publish spam, or run engagement or follower manipulation of any kind;
        </li>
        <li>
          probe, scrape, overload, reverse-engineer or circumvent limits on the
          service, or resell it without our written agreement.
        </li>
      </ul>
      <p>
        We may suspend access to investigate a suspected breach, and will tell you
        when we do so unless the law prevents it.
      </p>

      <h2 id="meta">8. Instagram and Meta</h2>
      <p>
        If you connect an Instagram Business account, {SITE.product} publishes to
        it on your instruction using Meta&apos;s official APIs. Additional terms
        apply.
      </p>
      <ul>
        <li>
          You confirm you are authorised to publish to the account you connect,
          and that you have the client&apos;s permission where the account is
          theirs.
        </li>
        <li>
          Your use of Instagram remains governed by Meta&apos;s own terms,
          including the{" "}
          <a
            href="https://help.instagram.com/581066165581870"
            target="_blank"
            rel="noreferrer noopener"
          >
            Instagram Terms of Use
          </a>{" "}
          and{" "}
          <a
            href="https://transparency.meta.com/policies/community-standards/"
            target="_blank"
            rel="noreferrer noopener"
          >
            Community Standards
          </a>
          . Content you publish through {SITE.product} must comply with them.
        </li>
        <li>
          Nothing is published without your explicit approval inside{" "}
          {SITE.product}.
        </li>
        <li>
          You can disconnect at any time in the workspace, or revoke our access
          from Meta directly. Section 9 of our{" "}
          <a href="/privacy">Privacy Policy</a> explains what we delete and when.
        </li>
        <li>
          Meta may change, restrict or withdraw its APIs at any time. If that
          stops publishing from working, we are not liable for the interruption,
          though we will tell you and restore it where we reasonably can.
        </li>
        <li>
          We are not affiliated with, endorsed by, or sponsored by Meta Platforms,
          Inc. Instagram and Facebook are trademarks of Meta Platforms, Inc.
        </li>
      </ul>

      <h2 id="third-party">9. Other third-party services</h2>
      <p>
        {SITE.product} depends on third-party AI model providers and
        infrastructure. Their availability, pricing and terms are outside our
        control, and a change on their side may affect the service. We are not
        responsible for third-party services, and your use of their output may be
        subject to their terms.
      </p>

      <h2 id="fees">10. Fees</h2>
      <p>
        Fees, billing period and any usage limits are those set out in the order
        or pilot agreement with your organisation. Unless that document says
        otherwise, fees exclude taxes, and generation costs charged by model
        providers are passed through. Pilots may be provided at no charge; that
        does not waive any other part of these terms. How cancellation, refunds
        and credits work is set out in section 11.
      </p>

      {/* The site's Refund and Cancellation Policy. The footer links straight
          here (/terms#refunds), so keep the `refunds` id. It describes what the
          billing system actually does; if billing behaviour changes, change
          this section with it. */}
      <h2 id="refunds">11. Refunds and cancellation</h2>
      <p>
        {SITE.product} plans are paid monthly through our payment processor,
        Razorpay. This section explains how to cancel, when money is and is not
        refunded, and what happens to your credits.
      </p>

      <h3>Cancelling a plan</h3>
      <p>
        Only the agency owner can cancel, from <strong>Billing → Cancel
        plan</strong> in the workspace. Before the cancellation goes through,
        the owner is shown exactly what will happen.
      </p>
      <p>If the plan is paid up:</p>
      <ul>
        <li>You will not be charged again.</li>
        <li>
          Your plan and its credits keep working until the end of the month you
          have already paid for. Top-ups can still be bought and used until
          then.
        </li>
        <li>
          There is no refund for the rest of that month.
        </li>
        <li>
          You cannot change plan once it is cancelled, and a new plan can only be
          chosen once the current one has ended.
        </li>
        <li>
          When the paid month ends, the plan ends and AI generation stops until
          the owner chooses a plan again.
        </li>
      </ul>
      <p>
        If a payment is due because a renewal has failed, cancelling ends the
        plan straight away, as there is no paid month left. There is no refund.
      </p>
      <p>
        Cancelling never deletes your work. Clients, brand kits, canvases and
        assets all stay in the workspace. Unused credits end with the plan.
      </p>

      <h3>Refunds</h3>
      <ul>
        <li>
          Payments for plans and top-ups are non-refundable, including for any
          part of a month you do not use.
        </li>
        <li>
          Changing plan does not refund or split a month. The new plan starts
          from your next payment, and you cannot upgrade partway through a
          month. If you need more credits now, buy a top-up.
        </li>
        <li>
          If you believe a payment was taken in error, email{" "}
          <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>. Any
          refund we agree to is made through Razorpay to the original payment
          method, and the matching unused credits are removed from your
          workspace. How long it takes to reach you depends on your bank or
          payment provider.
        </li>
      </ul>

      <h3>Credits</h3>
      <ul>
        <li>
          <strong>Plan credits</strong> last for the paid month they come with.
          At renewal, unused credits from the previous month end, top-ups
          included, and the new month&apos;s credits arrive once the payment is
          confirmed.
        </li>
        <li>
          <strong>Top-ups</strong> end when the plan month ends. A top-up bought
          after a plan month has ended lasts 30 days, so a paid top-up is never
          lost.
        </li>
        <li>
          <strong>Free credits</strong> end on the date shown with them.
        </li>
        <li>
          Credits are used in the order they expire: free credits first, then
          plan credits, then top-ups.
        </li>
        <li>Credits that end unused are not refunded.</li>
        <li>
          If an AI run fails or is cancelled, every credit it was holding is
          returned to you automatically. A completed run is charged only what it
          actually cost.
        </li>
        <li>
          We can add credits, remove unused credits, or change when credits
          expire. Every such change is recorded, with who made it and why.
        </li>
      </ul>

      <h3>Failed payments</h3>
      <ul>
        <li>
          If a renewal payment fails, AI generation pauses straight away; there
          is no grace period. You can still view everything in the workspace.
        </li>
        <li>
          The owner can pay from <strong>Billing → Pay now</strong>. The plan and
          its credits come back as soon as the payment goes through.
        </li>
        <li>A plan left unpaid for 30 days is ended.</li>
        <li>
          Under Reserve Bank of India rules, plans costing more than ₹15,000 a
          month including GST cannot renew automatically. Each renewal waits
          until the owner approves the charge in Razorpay.
        </li>
      </ul>

      <h3>Price changes</h3>
      <ul>
        <li>
          A price change applies from your next payment, never to a month you
          have already paid for.
        </li>
        <li>
          If you pay by UPI or bank mandate, the owner must approve the new
          price, or the plan ends at the end of the paid month. Approving it
          involves a small test charge, which Razorpay refunds automatically.
        </li>
      </ul>

      <h3>Billing managed by {SITE.legalEntity}</h3>
      <p>
        If your agency moves from paying through Razorpay to billing managed
        directly by {SITE.legalEntity}, the Razorpay plan is cancelled, with no
        refund for the current month.
      </p>

      <h2 id="our-ip">12. Our intellectual property</h2>
      <p>
        We own {SITE.product} — the software, interface, documentation, branding
        and everything we develop in providing it. These terms grant you a
        limited, non-exclusive, non-transferable right to use the service, and
        nothing more. Feedback you send us may be used freely to improve the
        product, without obligation to you.
      </p>

      <h2 id="confidentiality">13. Confidentiality</h2>
      <p>
        Each of us may receive confidential information from the other. Neither
        will disclose it except to people who need it and are bound by comparable
        obligations, or where the law requires disclosure. Your brand context,
        client material and production data are your confidential information.
      </p>

      <h2 id="warranties">14. Disclaimers</h2>
      <p>
        {SITE.product} is provided &ldquo;as is&rdquo; and &ldquo;as
        available&rdquo;. To the fullest extent the law allows, we exclude all
        implied warranties, including merchantability, fitness for a particular
        purpose and non-infringement.
      </p>
      <p>
        We do not warrant that the service will be uninterrupted or error-free,
        that generated output will meet your expectations, or that using{" "}
        {SITE.product} will improve any campaign&apos;s performance. Campaign
        results depend on media, audience, offer, creative quality and other
        factors outside the product.
      </p>

      <h2 id="liability">15. Limitation of liability</h2>
      <p>
        To the fullest extent the law allows, neither party is liable for
        indirect, incidental, special or consequential loss, or for lost profits,
        revenue, goodwill or data, even if advised such loss was possible.
      </p>
      <p>
        Our total aggregate liability arising out of or relating to these terms is
        limited to the amounts you paid us for the service in the twelve months
        before the event giving rise to the claim.
      </p>
      <p>
        Nothing here excludes liability that cannot lawfully be excluded,
        including for death or personal injury caused by negligence, or for fraud.
      </p>

      <h2 id="indemnity">16. Indemnity</h2>
      <p>
        You will indemnify us against claims, damages and reasonable costs arising
        from your content, from your use of the service in breach of these terms,
        or from content you publish through it — including claims that it
        infringes someone&apos;s rights or breaches advertising law or a
        platform&apos;s rules.
      </p>

      <h2 id="termination">17. Term and termination</h2>
      <p>
        These terms apply while you have access to {SITE.product}. Either party
        may terminate on written notice as set out in the order or pilot
        agreement, or immediately for material breach that is not cured within 30
        days.
      </p>
      <p>
        On termination your access ends. You may export your content before it
        ends, and we will help you do so on request. We delete workspace content
        as described in section 8 of the <a href="/privacy">Privacy Policy</a>.
        Sections 5, 6, 12, 13, 14, 15, 16 and 18 survive termination.
      </p>

      <h2 id="governing-law">18. Governing law</h2>
      <p>
        These terms are governed by the laws of {SITE.jurisdiction}, without
        regard to conflict-of-laws rules. The parties submit to the exclusive
        jurisdiction of {SITE.courts}, except that either party may seek
        injunctive relief in any competent court to protect its intellectual
        property or confidential information.
      </p>

      <h2 id="changes">19. Changes</h2>
      <p>
        We may update these terms. We will change the date at the top of this
        page, and where a change materially affects your rights we will tell
        account holders before it takes effect. Continuing to use {SITE.product}{" "}
        after that means you accept the updated terms.
      </p>
    </LegalPage>
  );
}
