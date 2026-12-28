import type { CSSProperties } from "react";
import Header from "./Header";
import Footer from "./Footer";
import ApplyButton from "./ApplyButton";
import StickyCta from "./StickyCta";
import QuizCard from "./QuizCard";

const WRAP = "mx-auto w-full max-w-[1152px] px-5 lg:px-8";
const PAD = "py-14 lg:py-20";

const steps = [
  {
    title: "Claim your area.",
    body: "Tell us the cities or zip codes you install in. We only work with one contractor per area.",
  },
  {
    title: "We run the ads.",
    body: "Homeowners in your area request a flooring estimate. We build, run, and pay for the ads.",
  },
  {
    title: "You get exclusive leads.",
    body: "Name, number, and project details sent straight to you. Never shared with other contractors. You only pay per qualified lead.",
  },
];

const systemSteps = [
  {
    title: "Targeted ads, our spend.",
    body: "We run homeowner ads in your area and pay for them ourselves.",
  },
  {
    title: "We qualify each homeowner.",
    body: "A lead has to be a homeowner in your area who wants new floors and asked for an in-home estimate.",
  },
  {
    title: "Exclusive to you.",
    body: "Every qualified lead is sent only to you. Never shared with other contractors.",
  },
  {
    title: "Pay per qualified lead.",
    body: "No retainer. No contract. You pay only for the qualified leads you get.",
  },
];

const leadChecks = [
  "A homeowner, not a renter",
  "Inside the area you picked",
  "Wants new flooring or their floors redone",
  "Asked for an in-home estimate",
  "Left a name and phone number",
];

const faqs = [
  {
    q: "Do other contractors get the same lead?",
    a: "No. Each lead goes to one contractor. If it's yours, it's only yours.",
  },
  {
    q: "Do I pay for ad spend?",
    a: "No. We run and pay for the ads in your area. You only pay per qualified lead. No retainer, no contract.",
  },
  {
    q: "Is this like Angi or Thumbtack?",
    a: "No. Those sites sell the same homeowner to several contractors. We send each lead only to you.",
  },
  {
    q: "How fast will I get my leads?",
    a: "They come in one at a time, not all at once. It depends on your area, so we'll talk timing on the call.",
  },
  {
    q: "What if a lead is bad?",
    a: "We'll go over what counts as a qualified lead, and what happens when one doesn't, on the call.",
  },
  {
    q: "Do I have to be in the ads?",
    a: "No. We make them. You just call the leads.",
  },
];

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-1 h-4 w-4 shrink-0">
      <path d="M2.5 8.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function FlooringHome() {
  return (
    <>
      <main id="main">
        <section id="hero" aria-labelledby="hero-heading" className="border-b border-line bg-paper text-ink">
          <Header bare light showCta={false} />
          <div className={`${WRAP} grid items-start gap-4 pt-4 pb-8 lg:grid-cols-[minmax(0,1fr)_480px] lg:gap-16 lg:pt-14 lg:pb-16`}>
            <div className="text-center lg:pt-2 lg:text-left">
              <p className="inline-flex h-[30px] items-center rounded-full border border-line px-3 text-[13px] font-semibold">
                For US flooring contractors
              </p>
              <h1
                id="hero-heading"
                className="mt-3 font-serif text-[34px] leading-[1.06] tracking-[-0.035em] text-balance lg:mt-5 lg:text-[60px] lg:leading-[1.02]"
              >
                Get homeowners who want new floors.{" "}
                <strong className="hero-offer">Only pay per qualified lead.</strong>
              </h1>
              <p className="mx-auto mt-2.5 max-w-xl text-[16px] leading-[1.45] text-pretty text-ink/80 lg:mx-0 lg:mt-4 lg:text-[18px]">
                We run the ads in your area. You only pay per qualified lead, and you don&apos;t pay for ad spend. No retainer, no contract. Every lead is exclusive to you, never shared.
              </p>
              <p className="mt-2 text-[13px] text-mute">
                Your call is with Ayman, who runs Imperial Growth with his partner Omar.
              </p>
            </div>

            <section id="apply" aria-label="Qualification quiz" className="scroll-mt-4">
              <QuizCard />
            </section>
          </div>
        </section>

        <section aria-labelledby="how-heading" className="bg-off">
          <div className={`${WRAP} ${PAD}`}>
            <h2
              id="how-heading"
              className="text-center font-serif text-[2rem] leading-[1.08] tracking-[-0.03em] text-balance lg:text-[2.75rem]"
            >
              We run the ads. <em>You close the jobs.</em>
            </h2>
            <ol className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-3 lg:gap-10">
              {steps.map((s, i) => (
                <li key={s.title} data-reveal style={{ "--i": i } as CSSProperties}>
                  <p className="text-[13px] font-semibold tracking-[0.14em] text-mute uppercase">0{i + 1}</p>
                  <h3 className="mt-3 font-serif text-[1.35rem] leading-tight">{s.title}</h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-ink/80 lg:text-[17px]">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="system-heading" className="grain bg-ink text-paper">
          <div className={`${WRAP} ${PAD}`}>
            <h2
              id="system-heading"
              className="text-center font-serif text-[2rem] leading-[1.08] tracking-[-0.03em] text-balance lg:text-[2.75rem]"
            >
              How the system <em>works</em>
            </h2>
            <p data-reveal className="mx-auto mt-5 max-w-xl text-center text-[16px] leading-relaxed text-white/85 lg:text-lg">
              Targeted ads, qualification, and exclusive delivery, from the first click to the lead on your phone.
            </p>
            <ol className="mx-auto mt-10 grid max-w-4xl gap-8 lg:mt-12 lg:grid-cols-2 lg:gap-10">
              {systemSteps.map((s, i) => (
                <li key={s.title} data-reveal style={{ "--i": i } as CSSProperties}>
                  <p className="text-[13px] font-semibold tracking-[0.14em] text-mute-dark uppercase">0{i + 1}</p>
                  <h3 className="mt-3 font-serif text-[1.35rem] leading-tight">{s.title}</h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-white/80 lg:text-[17px]">{s.body}</p>
                </li>
              ))}
            </ol>

            <div data-reveal className="mx-auto mt-12 max-w-2xl border-t border-line-dark pt-10">
              <h3 className="text-center font-serif text-[1.5rem] leading-tight lg:text-[1.85rem]">
                What counts as a lead
              </h3>
              <ul className="mt-6">
                {leadChecks.map((item) => (
                  <li key={item} className="flex gap-3 border-b border-line-dark py-4 text-[16px] leading-snug lg:text-[17px]">
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div data-reveal className="mt-10 text-center">
              <ApplyButton variant="light" to="section">
                See if you qualify
              </ApplyButton>
            </div>
          </div>
        </section>

        <section aria-labelledby="faq-heading" className="bg-paper">
          <div className={`${WRAP} ${PAD}`}>
            <h2
              id="faq-heading"
              className="text-center font-serif text-[2rem] leading-[1.08] tracking-[-0.03em] text-balance lg:text-[2.75rem]"
            >
              Quick <em>answers</em>
            </h2>
            <div data-reveal className="mx-auto mt-10 max-w-3xl border-b border-line lg:mt-12">
              {faqs.map((f) => (
                <details key={f.q} className="group border-t border-line">
                  <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-[17px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                    <h3>{f.q}</h3>
                    <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 shrink-0">
                      <path d="M1 8h14" stroke="currentColor" strokeWidth="1.25" />
                      <path
                        className="faq-icon-v origin-center transition-transform duration-200"
                        d="M8 1v14"
                        stroke="currentColor"
                        strokeWidth="1.25"
                      />
                    </svg>
                  </summary>
                  <p className="max-w-xl pb-6 text-[17px] leading-relaxed text-ink">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <div id="page-end">
        <section aria-labelledby="cta-heading" className="grain bg-ink text-paper">
          <div className={`${WRAP} py-16 text-center lg:py-24`}>
            <h2
              id="cta-heading"
              data-reveal
              className="mx-auto max-w-3xl font-serif text-[2.25rem] leading-[1.05] tracking-[-0.03em] text-balance lg:text-[3.25rem]"
            >
              See if we can <em>get you leads.</em>
            </h2>
            <p data-reveal className="mx-auto mt-5 max-w-md text-[16px] leading-relaxed text-pretty lg:text-lg" style={{ "--i": 1 } as CSSProperties}>
              Four quick questions, then pick a time for a 20-minute call.
            </p>
            <div data-reveal className="mt-8" style={{ "--i": 2 } as CSSProperties}>
              <ApplyButton variant="light" to="section">
                See if you qualify
              </ApplyButton>
            </div>
          </div>
        </section>
        <Footer stickyPad divider />
      </div>

      <StickyCta heroId="hero" formId="apply" endId="page-end" label="See if you qualify" />
    </>
  );
}
