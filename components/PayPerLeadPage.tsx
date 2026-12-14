import Image from "next/image";
import Header from "./Header";
import Footer from "./Footer";
import ApplySection from "./ApplySection";
import ApplyButton from "./ApplyButton";
import PhoneDemo from "./PhoneDemo";
import Sixty from "./Sixty";
import StickyCta from "./StickyCta";
import { getProof } from "@/lib/proof";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* What we do: script + run the Meta ads, and set up the system that   */
/* alerts the owner, tracks every lead and sends reminders. The owner  */
/* calls the leads and closes the jobs. We do NOT contact leads.       */
/* ------------------------------------------------------------------ */

const timeline = [
  {
    time: "9:02 AM",
    text: "A homeowner asks for flooring quotes on a lead site, which sends the request to 4 contractors.",
  },
  {
    time: "9:03 AM",
    text: "The first contractor calls and books the estimate.",
    win: true,
  },
  { time: "11:40 AM", text: "Contractor 2 calls back.", quote: true },
  { time: "2:15 PM", text: "Contractor 3 calls back.", quote: true },
  { time: "Next day", text: "Contractor 4 calls back.", quote: true },
];

/** Price per lead from the flooring ads. Change it here if the ads change. */
export const PRICE_PER_LEAD = "$200";

const pricing = [
  { k: "Leads", v: `${PRICE_PER_LEAD} each` },
  { k: "Ad spend", v: "$0" },
  { k: "Retainer", v: "$0" },
  { k: "Contract", v: "None" },
];

const steps = [
  {
    icon: "megaphone",
    title: "We pay for the ads.",
    body: "We run homeowner ads in your service area on our own ad budget. You never pay Meta a cent.",
  },
  {
    icon: "bolt",
    title: "Leads hit your phone instantly.",
    body: "Each lead is sent to you the moment it comes in, one by one, with their name, number and what they need.",
  },
  {
    icon: "calendar",
    title: "You call, show up and close.",
    body: "Homeowners asked for an in-home estimate. Book it, show up, and win the job.",
  },
] as const;

const included = [
  "A homeowner, not a renter or another contractor",
  "Inside the service area you chose",
  "Looking to have new flooring installed",
  "Asked for an in-home estimate",
  "Left a real name and phone number",
  "Sent only to you, never shared",
];

const comparison = [
  {
    row: "Who else gets the lead",
    them: "Several other contractors",
    us: "Only you",
  },
  {
    row: "Who pays for the ads",
    them: "You, through their fees",
    us: "We do",
  },
  {
    row: "What you pay for",
    them: "Fees and shared leads",
    us: `Only the leads you get`,
  },
  {
    row: "Retainer or contract",
    them: "Depends on the platform",
    us: "None",
  },
];

const fit = [
  "Run a flooring company in the US",
  "Do in-home estimates and installs",
  "Can call new leads fast and take on more jobs",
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
    a: "No contract and no monthly retainer. You buy leads in packs, and they're delivered as they come in.",
  },
  {
    q: "What if a lead is bad?",
    a: "We'll go over exactly what counts as a qualified lead, and what happens if one isn't, on your call.",
  },
  {
    q: "Do I have to film anything?",
    a: "No. We create and run the homeowner ads ourselves. You call the leads, show up and close.",
  },
  {
    q: "Where do you work?",
    a: "Flooring contractors in the United States. Book a call and we'll check your service area.",
  },
];

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

const WRAP = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const PAD = "py-14 sm:py-20";

/** Wraps the first match of `word` in <em> for the italic serif accent. */
function withAccent(text: string, word?: string) {
  if (!word) return text;
  const i = text.search(
    new RegExp(`(?<!\\w)${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`),
  );
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <em>{text.slice(i, i + word.length)}</em>
      {text.slice(i + word.length)}
    </>
  );
}

/** Centered section header: small label + serif H2. */
function SectionHead({
  id,
  label,
  dark = false,
  children,
}: {
  id: string;
  label: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div data-reveal className="mx-auto max-w-3xl text-center">
      <p
        className={`text-[11px] font-medium tracking-[0.16em] uppercase sm:text-xs ${
          dark ? "text-mute-dark" : "text-mute"
        }`}
      >
        {label}
      </p>
      <h2
        id={`${id}-heading`}
        className="mt-4 font-serif text-[2.5rem] leading-[1.02] font-medium tracking-[-0.02em] text-balance sm:text-[3.5rem] lg:text-[4rem]"
      >
        {children}
      </h2>
    </div>
  );
}

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={`h-4 w-4 shrink-0 ${className}`}
    >
      <path
        d="M2.5 8.5l3.5 3.5 7.5-8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function XIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={`h-3.5 w-3.5 shrink-0 ${className}`}
    >
      <path
        d="M3.5 3.5l9 9M12.5 3.5l-9 9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function StepIcon({ name }: { name: (typeof steps)[number]["icon"] }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className="h-9 w-9">
      {name === "megaphone" && (
        <>
          <path {...common} d="M5 13v6h4l11 6V7L9 13H5z" />
          <path {...common} d="M9 19l2 7h3l-1.5-6" />
          <path {...common} d="M24 12.5a5 5 0 010 7" />
        </>
      )}
      {name === "bolt" && (
        <path {...common} d="M18 3L7 18h8l-1 11 11-15h-8l1-11z" />
      )}
      {name === "calendar" && (
        <>
          <rect {...common} x="5" y="7" width="22" height="20" rx="1.5" />
          <path {...common} d="M5 13h22M11 4v6M21 4v6" />
          <path {...common} d="M11.5 20l3 3 6-6.5" />
        </>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const CTA = "Get flooring leads";
const fine = "Pick a time for a 20-minute call. US flooring contractors only.";
const accent = "Pay per qualified lead.";
const lines = ["Flooring contractors:", "Pay per qualified lead."];
const demo = {
  lead: "Jenna R.",
  service: "Flooring estimate",
  booked: "Tue 2:30 PM",
  source: "Imperial Growth",
};

/**
 * Homepage: pay-per-lead offer for flooring contractors. Same brand and
 * layout as LandingPage; the copy mirrors the flooring ads
 * ("Pay per lead", "$200 each / $0 ad spend / $0 retainer / no contract",
 * "We pay for the ads. You pay only for the leads you get.").
 * No results or testimonials until we have real ones.
 */
export default function PayPerLeadPage() {
  const proof = getProof();
  const hasProof = proof.results.length > 0 || proof.testimonials.length > 0;

  return (
    <>
      <main id="main">
        {/* 1. Hero: white, centered, live system demo underneath */}
        <section
          id="hero"
          aria-labelledby="hero-heading"
          className="overflow-hidden border-b border-line bg-paper text-ink"
        >
          {/* Header lives inside the hero so the two read as one white surface. */}
          <Header bare light ctaTo="section" ctaLabel={CTA} />
          <div className={`${WRAP} pt-12 text-center sm:pt-20`}>
            <p className="hero-follow mx-auto max-w-lg text-[13px] font-semibold tracking-[0.14em] text-ink/70 uppercase sm:text-[15px] [--i:-2]">
              Exclusive flooring leads · Never shared
            </p>
            <h1
              id="hero-heading"
              className="mx-auto mt-6 max-w-5xl font-serif text-[clamp(2.6rem,7vw,5rem)] leading-[1.02] font-medium tracking-[-0.02em] text-balance"
            >
              {lines.map((line, i) => (
                <span
                  key={i}
                  className="hero-line"
                  style={{ "--i": i } as React.CSSProperties}
                >
                  {withAccent(line, accent)}{" "}
                </span>
              ))}
            </h1>
            <p
              className="hero-follow mx-auto mt-6 text-[15px] font-medium tracking-[0.01em] text-ink sm:text-base"
              style={{ "--i": lines.length } as React.CSSProperties}
            >
              $0 ad spend. $0 retainer. No contract.
            </p>
            <p
              className="hero-follow mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-pretty text-ink/75 sm:text-lg"
              style={{ "--i": lines.length } as React.CSSProperties}
            >
              We pay for the ads. You pay only for the leads you get: homeowners
              ready for an in-home estimate, sent to you and only you.
            </p>
            <div
              id="hero-cta"
              className="hero-follow mt-9"
              style={{ "--i": lines.length + 1 } as React.CSSProperties}
            >
              <ApplyButton variant="dark" to="section">{CTA}</ApplyButton>
              <p className="mt-4 text-[13px] text-mute">{fine}</p>
            </div>
            <div
              className="hero-follow mx-auto mt-14 w-[82%] max-w-[300px] pb-14 sm:mt-16 sm:w-full sm:max-w-[320px] sm:pb-20"
              style={{ "--i": lines.length + 2 } as React.CSSProperties}
            >
              <PhoneDemo script={demo} />
            </div>
          </div>
        </section>

        {/* 1a. Pricing (dark): the four numbers from the ads */}
        <section
          aria-labelledby="pricing-heading"
          className="grain bg-ink text-paper"
        >
          <div className={`${WRAP} ${PAD}`}>
            <SectionHead id="pricing" label="Pricing" dark>
              One flat price per <em>lead</em>.
            </SectionHead>
            <dl
              data-reveal
              className="mx-auto mt-10 max-w-2xl border-t border-line-dark sm:mt-12"
              style={{ "--i": 1 } as React.CSSProperties}
            >
              {pricing.map((p) => (
                <div
                  key={p.k}
                  className="flex items-baseline justify-between gap-6 border-b border-line-dark py-5 sm:py-6"
                >
                  <dt className="text-[12px] font-medium tracking-[0.16em] text-mute-dark uppercase sm:text-sm">
                    {p.k}
                  </dt>
                  <dd className="font-serif text-[2rem] leading-none font-medium tracking-[-0.02em] sm:text-[2.75rem]">
                    {p.v}
                  </dd>
                </div>
              ))}
            </dl>
            <p
              data-reveal
              className="mx-auto mt-8 max-w-xl text-center text-[17px] leading-relaxed text-white/85 sm:text-lg"
              style={{ "--i": 2 } as React.CSSProperties}
            >
              No retainer, no ad spend, no contract. You know exactly what
              every lead costs before you start.
            </p>
          </div>
        </section>

        {/* 1b. Booking calendar, right on the page. */}
        <ApplySection />

        {/* 2. Problem: the race, with the 60 behind it */}
        <section
          aria-labelledby="problem-heading"
          className="relative overflow-hidden bg-off"
        >
          <Sixty
            label={false}
            className="absolute top-2 left-1/2 w-[24rem] -translate-x-1/2 text-ink/[0.08] sm:w-[40rem] lg:w-[52rem]"
          />
          <div className={`${WRAP} ${PAD} relative`}>
            <SectionHead id="problem" label="The problem">
              Sick of Angi &amp; <em>HomeAdvisor?</em>
            </SectionHead>

            <figure
              data-reveal
              className="mt-12 sm:mt-16"
              style={{ "--i": 1 } as React.CSSProperties}
            >
              <figcaption className="flex items-baseline justify-center gap-3">
                <span className="text-sm font-semibold">
                  A typical shared lead
                </span>
                <span className="text-[11px] tracking-[0.16em] text-mute uppercase">
                  Illustrative
                </span>
              </figcaption>

              <ol className="relative mt-8 grid gap-0 md:grid-cols-5 md:gap-4">
                <span
                  aria-hidden="true"
                  className="absolute top-2 bottom-2 left-[5px] w-px bg-ink/20 md:top-[5px] md:right-0 md:bottom-auto md:left-0 md:h-px md:w-auto"
                />
                {timeline.map((t) => (
                  <li
                    key={t.time}
                    className="relative pb-8 pl-8 md:pb-0 md:pl-0"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-1 left-0 block h-[11px] w-[11px] rounded-full md:static ${
                        t.win
                          ? "bg-ink ring-4 ring-ink/15"
                          : "border border-ink/40 bg-off"
                      }`}
                    />
                    <div
                      className={`md:mt-6 ${t.win ? "bg-ink p-4 text-paper md:-mx-1 md:translate-y-4" : ""}`}
                    >
                      <p className="font-serif text-2xl leading-none font-medium">
                        {t.time}
                      </p>
                      <p className="mt-3 text-[15px] leading-snug">{t.text}</p>
                      {t.win && (
                        <p className="mt-3 text-[11px] tracking-[0.16em] text-mute-dark uppercase">
                          Wins the job
                        </p>
                      )}
                      {t.quote && (
                        <p className="mt-2 font-serif text-lg text-ink/70 italic">
                          &ldquo;We already booked someone.&rdquo;
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </figure>

            <p
              data-reveal
              className="mx-auto mt-14 max-w-2xl text-center text-[17px] leading-relaxed sm:text-lg"
            >
              Our leads aren&apos;t sold to anyone else. There&apos;s no race. Every
              lead comes to you and only you.
            </p>
          </div>
        </section>

        {/* 3. How it works + what's included */}
        <section aria-labelledby="how-heading" className="bg-paper">
          <div className={`${WRAP} ${PAD}`}>
            <SectionHead id="how" label="How it works">
              We pay for the ads. <em>You close.</em>
            </SectionHead>

            <ol className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-3 md:gap-5">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  data-reveal
                  style={{ "--i": i } as React.CSSProperties}
                  className="card flex flex-col border border-line bg-paper p-6 sm:p-7"
                >
                  <div className="flex items-start justify-between">
                    <StepIcon name={s.icon} />
                    <span className="font-serif text-lg text-mute">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-8 font-serif text-[1.65rem] leading-tight font-medium">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-ink">
                    {s.body}
                  </p>
                </li>
              ))}
            </ol>

            <div
              data-reveal
              className="mx-auto mt-14 max-w-4xl border-t border-line pt-10 sm:mt-16"
            >
              <h3 className="text-center font-serif text-3xl leading-tight font-medium tracking-[-0.01em] text-balance sm:text-4xl">
                What you pay for: a qualified lead.
              </h3>
              <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
                {included.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 border-b border-line py-4 text-[16px] leading-snug sm:text-[17px]"
                  >
                    <CheckIcon className="mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. Comparison (dark) */}
        <section
          aria-labelledby="compare-heading"
          className="grain bg-ink text-paper"
        >
          <div className={`${WRAP} ${PAD}`}>
            <SectionHead id="compare" label="Comparison" dark>
              Us <em>vs.</em> lead marketplaces
            </SectionHead>

            <table className="mt-12 hidden w-full border-collapse text-left md:table">
              <thead>
                <tr className="border-b border-line-dark">
                  <td className="w-[28%] pb-5" />
                  <th
                    scope="col"
                    className="w-[36%] pb-5 text-xs font-medium tracking-[0.16em] text-mute-dark uppercase"
                  >
                    Lead marketplaces
                  </th>
                  <th
                    scope="col"
                    className="w-[36%] pb-5 text-xs font-medium tracking-[0.16em] uppercase"
                  >
                    Imperial Growth
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((c, i) => (
                  <tr
                    key={c.row}
                    data-reveal
                    style={{ "--i": i + 1 } as React.CSSProperties}
                    className="border-b border-line-dark"
                  >
                    <th
                      scope="row"
                      className="py-6 pr-6 align-middle text-[15px] font-normal text-mute-dark"
                    >
                      {c.row}
                    </th>
                    <td className="py-6 pr-6 align-middle text-[17px]">
                      <span className="flex items-center gap-3 text-white/75">
                        <XIcon className="text-mute-dark" />
                        {c.them}
                      </span>
                    </td>
                    <td className="py-6 align-middle font-serif text-[1.65rem] leading-snug font-semibold">
                      <span className="flex items-center gap-3">
                        <CheckIcon />
                        {c.us}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <dl className="mt-10 md:hidden">
              {comparison.map((c, i) => (
                <div
                  key={c.row}
                  data-reveal
                  style={{ "--i": i } as React.CSSProperties}
                  className="border-t border-line-dark py-5"
                >
                  <dt className="text-[11px] font-medium tracking-[0.16em] text-mute-dark uppercase">
                    {c.row}
                  </dt>
                  <dd className="mt-3 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] tracking-[0.14em] text-mute-dark uppercase">
                        Marketplaces
                      </p>
                      <p className="mt-1.5 flex gap-2 text-[15px] leading-snug text-white/75">
                        <XIcon className="mt-1 text-mute-dark" />
                        {c.them}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] tracking-[0.14em] uppercase">
                        Imperial Growth
                      </p>
                      <p className="mt-1.5 flex gap-2 font-serif text-xl leading-snug font-semibold">
                        <CheckIcon className="mt-1" />
                        {c.us}
                      </p>
                    </div>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 5. Results & testimonials: only rendered once real entries exist in lib/proof.ts */}
        {hasProof && (
          <section aria-labelledby="results-heading" className="bg-paper">
            <div className={`${WRAP} ${PAD}`}>
              <SectionHead id="results" label="Results">
                What clients are <em>seeing</em>
              </SectionHead>
              {proof.isPreview && (
                <p className="mt-6 text-center text-[11px] font-semibold tracking-[0.16em] text-mute uppercase">
                  Design preview · sample content · not shown on the live site
                </p>
              )}
              {proof.results.length > 0 && (
                <ul className="mt-12 grid gap-4 sm:grid-cols-3 sm:gap-5">
                  {proof.results.map((r, i) => (
                    <li
                      key={i}
                      data-reveal
                      style={{ "--i": i } as React.CSSProperties}
                      className="card border border-line p-7 text-center"
                    >
                      <p className="font-serif text-6xl leading-none font-medium tracking-[-0.02em] [font-variant-numeric:lining-nums]">
                        {r.figure}
                      </p>
                      <p className="mt-4 text-[15px] leading-snug">{r.label}</p>
                      <p className="mt-3 text-[11px] font-semibold tracking-[0.16em] uppercase">
                        {r.business}
                      </p>
                      {r.source && (
                        <p className="mt-1 text-[12px] text-mute">{r.source}</p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
              {proof.testimonials.length > 0 && (
                <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-5">
                  {proof.testimonials.map((t, i) => (
                    <li
                      key={i}
                      data-reveal
                      className="w-full bg-off p-7 md:w-[calc(50%-0.625rem)]"
                    >
                      <blockquote className="font-serif text-2xl leading-snug">
                        &ldquo;{t.quote}&rdquo;
                      </blockquote>
                      <p className="mt-5 text-[15px] font-semibold">{t.name}</p>
                      <p className="text-[11px] tracking-[0.16em] text-mute uppercase">
                        {t.business}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
              {proof.gallery.length > 0 && (
                <div className="mt-16">
                  <p
                    data-reveal
                    className="text-center text-[11px] font-medium tracking-[0.16em] text-mute uppercase sm:text-xs"
                  >
                    Straight from the dashboards
                  </p>
                  <div className="mt-6 grid gap-4 sm:gap-5 lg:grid-cols-3">
                    {proof.gallery.map((g, i) => (
                      <figure
                        key={g.id}
                        data-reveal
                        style={{ "--i": i } as React.CSSProperties}
                        className={`card flex flex-col border border-line bg-off p-3 sm:p-4 ${
                          g.id === "meta" || g.id === "stripe"
                            ? "lg:col-span-2"
                            : ""
                        }`}
                      >
                        <div
                          className={`grid flex-1 items-center gap-3 ${
                            g.shots.length > 1 ? "sm:grid-cols-2" : ""
                          }`}
                        >
                          {g.shots.map((shot) => (
                            <div key={shot.src}>
                              {shot.tag && (
                                <p className="mb-2 text-[10px] font-semibold tracking-[0.14em] uppercase">
                                  {shot.tag}
                                </p>
                              )}
                              <a
                                href={shot.src}
                                target="_blank"
                                rel="noopener"
                                className="relative block overflow-hidden bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                              >
                                <Image
                                  src={shot.src}
                                  width={shot.width}
                                  height={shot.height}
                                  alt={shot.alt}
                                  sizes="(min-width: 1024px) 760px, 100vw"
                                  className="h-auto w-full"
                                />
                                <span className="sr-only">
                                  (opens full size)
                                </span>
                              </a>
                            </div>
                          ))}
                        </div>
                        <figcaption className="mt-3 text-[12px] leading-snug text-mute">
                          {g.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}
              <p className="mx-auto mt-10 max-w-2xl text-center text-[12px] leading-relaxed text-mute">
                Results from individual clients in different industries. Yours
                will depend on your market, your offer and how quickly you call
                your leads.
              </p>
            </div>
          </section>
        )}

        {/* 6. Who it's for */}
        <section aria-labelledby="fit-heading" className="bg-off">
          <div className={`${WRAP} ${PAD}`}>
            <SectionHead id="fit" label="The fit">
              Who it&apos;s <em>for</em>
            </SectionHead>
            <div className="mx-auto mt-10 grid max-w-4xl gap-10 sm:mt-12 md:grid-cols-[1.4fr_1fr] md:gap-14">
              <div data-reveal>
                <h3 className="border-b border-ink pb-3 text-xs font-semibold tracking-[0.16em] uppercase">
                  A fit if you:
                </h3>
                <ul>
                  {fit.map((f) => (
                    <li
                      key={f}
                      className="flex gap-3 border-b border-line py-4 text-[17px] leading-snug"
                    >
                      <CheckIcon className="mt-1" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div data-reveal style={{ "--i": 1 } as React.CSSProperties}>
                <h3 className="border-b border-ink pb-3 text-xs font-semibold tracking-[0.16em] uppercase">
                  Not a fit if you:
                </h3>
                <p className="flex gap-3 py-4 text-[17px] leading-snug">
                  <XIcon className="mt-1 text-mute" />
                  <span>
                    Run a handyman, mobile detailing, body shop or car wash
                    business.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQ */}
        <section aria-labelledby="faq-heading" className="bg-paper">
          <div className={`${WRAP} ${PAD}`}>
            <SectionHead id="faq" label="FAQ">
              Frequently asked <em>questions</em>
            </SectionHead>
            <div
              data-reveal
              className="mx-auto mt-10 max-w-3xl border-b border-line sm:mt-12"
              style={{ "--i": 1 } as React.CSSProperties}
            >
              {faqs.map((f) => (
                <details key={f.q} className="group border-t border-line">
                  <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-[17px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                    <h3>{f.q}</h3>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      className="h-4 w-4 shrink-0"
                    >
                      <path
                        d="M1 8h14"
                        stroke="currentColor"
                        strokeWidth="1.25"
                      />
                      <path
                        className="faq-icon-v origin-center transition-transform duration-200"
                        d="M8 1v14"
                        stroke="currentColor"
                        strokeWidth="1.25"
                      />
                    </svg>
                  </summary>
                  <p className="max-w-xl pb-6 text-[17px] leading-relaxed text-ink">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 8. Final CTA + footer (sticky bar hides while these are on screen) */}
      <div id="page-end">
        <section
          aria-labelledby="cta-heading"
          className="grain bg-ink text-paper"
        >
          <div className={`${WRAP} py-20 text-center sm:py-28`}>
            <h2
              id="cta-heading"
              data-reveal
              className="mx-auto max-w-4xl font-serif text-[clamp(2.75rem,7vw,5.5rem)] leading-[1.0] font-medium tracking-[-0.02em] text-balance"
            >
              See how it works for <em>your</em> business.
            </h2>
            <p
              data-reveal
              className="mx-auto mt-6 max-w-md text-[17px] leading-relaxed text-pretty sm:text-lg"
              style={{ "--i": 1 } as React.CSSProperties}
            >
              Pick a time for a 20-minute call. We&apos;ll walk you through how
              it works for your business.
            </p>
            <div
              data-reveal
              className="mt-10"
              style={{ "--i": 2 } as React.CSSProperties}
            >
              <ApplyButton variant="dark" to="section">{CTA}</ApplyButton>
              <p className="mt-4 text-[13px] text-mute">{fine}</p>
            </div>
          </div>
        </section>
        <Footer stickyPad divider />
      </div>

      <StickyCta heroId="hero-cta" endId="page-end" formId="apply" label={CTA} />
    </>
  );
}
