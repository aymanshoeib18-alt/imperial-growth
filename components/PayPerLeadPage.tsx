import Header from "./Header";
import Footer from "./Footer";
import ApplySection from "./ApplySection";
import ApplyButton from "./ApplyButton";
import StickyCta from "./StickyCta";

/* ------------------------------------------------------------------ */
/* Pay-per-lead offer for flooring contractors (/flooring-leads).      */
/* Mirrors the yellow / navy / whiteboard / living-room ads:           */
/*   "Sick of Angi & HomeAdvisor?" · "We pay for the ads. You pay only */
/*   for the leads you get." · "$0 retainer · never shared · no BS"    */
/*   · "Leads $200 each / Ad spend $0 / Retainer $0 / Contract none"   */
/*   · "Homeowners ready for an in-home estimate."                     */
/* If an ad's price or promise changes, change it here too.            */
/* No results, testimonials or stats until we have real ones.          */
/* ------------------------------------------------------------------ */

/** Price shown on the whiteboard ad. Change here if the ad changes. */
export const PRICE_PER_LEAD = "$200";

const CTA = "Get flooring leads";
const WRAP = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const PAD = "py-14 sm:py-20";

const board = [
  { k: "Leads", v: `${PRICE_PER_LEAD} each` },
  { k: "Ad spend", v: "$0" },
  { k: "Retainer", v: "$0" },
  { k: "Contract", v: "None", underline: true },
];

const chips = ["$0 monthly retainer", "$0 ad spend", "Leads never shared", "No contract"];

const steps = [
  {
    n: "01",
    title: "Pick your area.",
    body: "Tell us where you install and the jobs you want. You buy a pack of leads at a flat price per lead.",
  },
  {
    n: "02",
    title: "We pay for the ads.",
    body: "We run homeowner ads in your service area, on our own ad budget. You never pay Meta a cent.",
  },
  {
    n: "03",
    title: "Leads hit your phone.",
    body: "Each lead is sent to you the moment it comes in, one by one, until your pack is delivered.",
  },
];

const qualified = [
  "A homeowner, not a renter or another contractor",
  "Inside the service area you chose",
  "Looking to have new flooring installed",
  "Asked for an in-home estimate",
  "Left a real name and phone number",
];

const comparison = [
  { row: "Who else gets the lead", them: "Several other contractors", us: "Only you" },
  { row: "Who pays for the ads", them: "You, through their fees", us: "We do" },
  { row: "Monthly retainer", them: "Depends on the platform", us: "$0" },
  { row: "Contract", them: "Depends on the platform", us: "None" },
];

const faqs = [
  {
    q: "Are the leads shared with other contractors?",
    a: "No. Every lead we send you is yours alone. We never sell the same homeowner to another company.",
  },
  {
    q: "Who pays for the ads?",
    a: "We do. You pay only for the leads you get, at a flat price per lead.",
  },
  {
    q: "Is there a contract or retainer?",
    a: "No contract and no monthly retainer. You buy leads in packs, and that's it.",
  },
  {
    q: "What if a lead is bad?",
    a: "We'll go over exactly what counts as a qualified lead, and what happens if one isn't, on your call.",
  },
  {
    q: "How do I get my leads?",
    a: "Each one is sent to you the moment it comes in, with the homeowner's name, phone number and what they're looking for.",
  },
  {
    q: "Do I have to film anything or run anything myself?",
    a: "No. We create and run the homeowner ads ourselves. You call the leads, show up and close.",
  },
  {
    q: "Where do you work?",
    a: "Flooring contractors in the United States. Book a call and we'll check your service area.",
  },
];

/* ------------------------------------------------------------------ */

function Label({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      className={`text-[11px] font-semibold tracking-[0.16em] uppercase sm:text-xs ${
        dark ? "text-mute-dark" : "text-ink/60"
      }`}
    >
      {children}
    </p>
  );
}

function Check({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className={`h-4 w-4 shrink-0 ${className}`}>
      <path d="M2.5 8.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function X({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className={`h-3.5 w-3.5 shrink-0 ${className}`}>
      <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" fill="none" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

/** The whiteboard ad, rebuilt in HTML so it stays sharp and editable. */
function Whiteboard() {
  return (
    <figure className="mx-auto w-full max-w-md rounded-[6px] border-[6px] border-[#c9ccd1] bg-white p-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] sm:p-8">
      <dl className="font-marker text-ink">
        {board.map((b, i) => (
          <div
            key={b.k}
            className={`flex items-baseline justify-between gap-4 py-3.5 sm:py-4 ${
              i < board.length - 1 ? "border-b-2 border-ink/85" : ""
            }`}
          >
            <dt className="text-[1.35rem] tracking-wide uppercase sm:text-[1.6rem]">{b.k}:</dt>
            <dd
              className={`text-[1.5rem] tracking-wide text-[#d61f1f] uppercase sm:text-[1.8rem] ${
                b.underline ? "underline decoration-2 underline-offset-[6px]" : ""
              }`}
            >
              {b.v}
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

export default function PayPerLeadPage() {
  return (
    <>
      <main id="main">
        {/* 1. Hero: the yellow ad */}
        <section id="hero" aria-labelledby="hero-heading" className="overflow-hidden bg-[#ffe100] text-ink">
          <Header bare light ctaTo="section" ctaLabel={CTA} />
          <div className={`${WRAP} pt-10 pb-16 text-center sm:pt-16 sm:pb-24`}>
            <p className="hero-follow inline-block bg-ink px-3 py-1.5 text-[13px] font-extrabold tracking-[0.12em] text-paper uppercase sm:text-[15px] [--i:-2]">
              Flooring contractors
            </p>
            <h1
              id="hero-heading"
              className="ppl-display mx-auto mt-7 max-w-5xl text-balance text-[clamp(3rem,11vw,7.5rem)] leading-[0.92]"
            >
              <span className="hero-line" style={{ "--i": 0 } as React.CSSProperties}>
                Sick of Angi &amp;
              </span>
              <span className="hero-line" style={{ "--i": 1 } as React.CSSProperties}>
                HomeAdvisor?
              </span>
            </h1>
            <p
              className="hero-follow ppl-display mx-auto mt-7 max-w-3xl text-balance text-[clamp(1.6rem,4.6vw,3rem)] leading-[1.0]"
              style={{ "--i": 2 } as React.CSSProperties}
            >
              Get flooring leads that are yours alone.
            </p>
            <p
              className="hero-follow mx-auto mt-6 max-w-xl text-[17px] leading-relaxed font-medium text-pretty sm:text-lg"
              style={{ "--i": 3 } as React.CSSProperties}
            >
              We pay for the ads. You pay only for the leads you get: homeowners
              ready for an in-home estimate, never shared.
            </p>
            <ul
              className="hero-follow mx-auto mt-7 flex max-w-2xl flex-wrap justify-center gap-2"
              style={{ "--i": 3 } as React.CSSProperties}
            >
              {chips.map((c) => (
                <li
                  key={c}
                  className="flex items-center gap-2 border-2 border-ink px-3 py-1.5 text-[13px] font-bold tracking-[0.04em] uppercase sm:text-sm"
                >
                  <Check className="h-3.5 w-3.5" />
                  {c}
                </li>
              ))}
            </ul>
            <div
              id="hero-cta"
              className="hero-follow mt-9"
              style={{ "--i": 4 } as React.CSSProperties}
            >
              <ApplyButton variant="dark" to="section">
                {CTA}
              </ApplyButton>
              <p className="mt-4 text-[13px] font-medium text-ink/70">
                Pick a time for a 20-minute call. US flooring contractors only.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Pricing: the whiteboard ad */}
        <section aria-labelledby="price-heading" className="grain bg-ink text-paper">
          <div className={`${WRAP} ${PAD} grid items-center gap-12 md:grid-cols-2 md:gap-16`}>
            <div data-reveal className="text-center md:text-left">
              <Label dark>Pricing</Label>
              <h2
                id="price-heading"
                className="ppl-display mt-4 text-[clamp(2.75rem,7vw,5rem)] leading-[0.95]"
              >
                Pay per <span className="text-[#ffe100]">qualified</span> lead.
              </h2>
              <p className="mt-6 max-w-md text-[17px] leading-relaxed text-white/85 max-md:mx-auto sm:text-lg">
                One flat price per lead. No retainer, no ad spend, no contract.
                You know exactly what every lead costs before you start.
              </p>
              <div className="mt-9 hidden md:block">
                <ApplyButton variant="light" to="section">
                  {CTA}
                </ApplyButton>
              </div>
            </div>
            <div data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              <Whiteboard />
            </div>
          </div>
        </section>

        {/* 3. How it works */}
        <section aria-labelledby="how-heading" className="bg-paper">
          <div className={`${WRAP} ${PAD}`}>
            <div data-reveal className="mx-auto max-w-3xl text-center">
              <Label>How it works</Label>
              <h2 id="how-heading" className="ppl-display mt-4 text-[clamp(2.5rem,6vw,4.25rem)] leading-[0.95]">
                We pay for the ads.
                <span className="mt-2 block">
                  <span className="ppl-mark">You close.</span>
                </span>
              </h2>
            </div>
            <ol className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-3 md:gap-5">
              {steps.map((s, i) => (
                <li
                  key={s.n}
                  data-reveal
                  style={{ "--i": i } as React.CSSProperties}
                  className="card flex flex-col border-2 border-ink bg-paper p-6 sm:p-7"
                >
                  <span className="ppl-display inline-flex h-11 w-11 items-center justify-center bg-[#ffe100] text-xl">
                    {s.n}
                  </span>
                  <h3 className="ppl-display mt-7 text-[1.9rem] leading-none">{s.title}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 4. What counts as a qualified lead (the living-room ad) */}
        <section aria-labelledby="qualified-heading" className="relative overflow-hidden bg-[#1a120c] text-paper">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(60% 55% at 75% 20%, rgba(255,190,110,0.25), transparent 70%), repeating-linear-gradient(90deg, #3a2516 0 86px, #2f1d11 86px 90px, #432b19 90px 176px, #2f1d11 176px 180px)",
            }}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#120c08] via-[#120c08]/85 to-[#120c08]/60" />
          <div className={`${WRAP} ${PAD} relative`}>
            <div data-reveal className="mx-auto max-w-3xl text-center">
              <Label dark>What you pay for</Label>
              <h2
                id="qualified-heading"
                className="ppl-display mt-4 text-[clamp(2.5rem,6vw,4.25rem)] leading-[0.95]"
              >
                Homeowners ready for an <span className="text-[#ffc414]">in-home estimate.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-white/85 sm:text-lg">
                Not a list of names. Every lead we charge you for is:
              </p>
            </div>
            <ul data-reveal className="mx-auto mt-10 max-w-2xl" style={{ "--i": 1 } as React.CSSProperties}>
              {qualified.map((q) => (
                <li
                  key={q}
                  className="flex items-center gap-4 border-b border-white/15 py-4 text-[17px] font-medium sm:text-lg"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center bg-[#ffc414] text-ink">
                    <Check />
                  </span>
                  {q}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. Us vs. marketplaces (the navy ad) */}
        <section aria-labelledby="compare-heading" className="bg-[#0b1a3a] text-paper">
          <div className={`${WRAP} ${PAD}`}>
            <div data-reveal className="mx-auto max-w-3xl text-center">
              <Label dark>Comparison</Label>
              <h2 id="compare-heading" className="ppl-display mt-4 text-[clamp(2.5rem,6vw,4.25rem)] leading-[0.95]">
                Leads never shared. <span className="text-[#ff8a2a]">No BS.</span>
              </h2>
            </div>
            <div data-reveal className="mx-auto mt-12 max-w-4xl" style={{ "--i": 1 } as React.CSSProperties}>
              <div className="grid grid-cols-[1.1fr_1fr_1fr] gap-4 border-b border-white/20 pb-4 text-[10px] font-semibold tracking-[0.14em] uppercase sm:text-xs">
                <span />
                <span className="text-white/60">Lead marketplaces</span>
                <span className="text-[#ff8a2a]">Imperial Growth</span>
              </div>
              {comparison.map((c) => (
                <div
                  key={c.row}
                  className="grid grid-cols-[1.1fr_1fr_1fr] items-center gap-4 border-b border-white/15 py-5"
                >
                  <span className="text-[14px] text-white/65 sm:text-[15px]">{c.row}</span>
                  <span className="flex items-start gap-2 text-[14px] text-white/75 sm:text-[16px]">
                    <X className="mt-1 text-white/45" />
                    {c.them}
                  </span>
                  <span className="flex items-start gap-2 text-[16px] font-bold sm:text-xl">
                    <Check className="mt-1 text-[#ff8a2a]" />
                    {c.us}
                  </span>
                </div>
              ))}
              <p className="mt-6 text-center text-[12px] leading-relaxed text-white/55">
                Marketplace terms vary by platform and plan.
              </p>
            </div>
          </div>
        </section>

        {/* 6. Booking calendar */}
        <ApplySection />

        {/* 7. FAQ */}
        <section aria-labelledby="faq-heading" className="bg-off">
          <div className={`${WRAP} ${PAD}`}>
            <div data-reveal className="mx-auto max-w-3xl text-center">
              <Label>FAQ</Label>
              <h2 id="faq-heading" className="ppl-display mt-4 text-[clamp(2.5rem,6vw,4.25rem)] leading-[0.95]">
                Straight answers.
              </h2>
            </div>
            <div data-reveal className="mx-auto mt-10 max-w-3xl border-b border-line sm:mt-12">
              {faqs.map((f) => (
                <details key={f.q} className="group border-t border-line">
                  <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-[17px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                    <h3>{f.q}</h3>
                    <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 shrink-0">
                      <path d="M1 8h14" stroke="currentColor" strokeWidth="1.5" />
                      <path
                        className="faq-icon-v origin-center transition-transform duration-200"
                        d="M8 1v14"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </summary>
                  <p className="max-w-xl pb-6 text-[17px] leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 8. Final CTA: back to yellow */}
      <div id="page-end">
        <section aria-labelledby="cta-heading" className="bg-[#ffe100] text-ink">
          <div className={`${WRAP} py-20 text-center sm:py-28`}>
            <h2
              id="cta-heading"
              data-reveal
              className="ppl-display mx-auto max-w-4xl text-[clamp(3rem,10vw,7rem)] leading-[0.92]"
            >
              Pay per lead.
            </h2>
            <p
              data-reveal
              className="mx-auto mt-6 max-w-md text-[17px] leading-relaxed font-medium text-pretty sm:text-lg"
              style={{ "--i": 1 } as React.CSSProperties}
            >
              Book a 20-minute call. We&apos;ll check your service area and walk
              you through the lead packs.
            </p>
            <div data-reveal className="mt-10" style={{ "--i": 2 } as React.CSSProperties}>
              <ApplyButton variant="dark" to="section">
                {CTA}
              </ApplyButton>
            </div>
          </div>
        </section>
        <Footer stickyPad />
      </div>

      <StickyCta heroId="hero-cta" endId="page-end" formId="apply" label={CTA} />
    </>
  );
}
