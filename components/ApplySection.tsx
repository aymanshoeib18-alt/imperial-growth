"use client";

import TallyEmbed from "./TallyEmbed";
import CalendarEmbed from "./CalendarEmbed";
import { useClientValue } from "@/lib/useClientValue";

/**
 * The #apply section on landing pages.
 * Default: the Tally qualifier, then the calendar.
 * ?from=form (link on the Meta instant form's ending screens), or calendarOnly
 * (niche pages): skip the questions and show only the scheduler.
 */
export default function ApplySection({ calendarOnly = false }: { calendarOnly?: boolean }) {
  const fromFormParam =
    useClientValue(
      () => (new URLSearchParams(window.location.search).get("from") === "form" ? "1" : "0"),
      "0",
    ) === "1";
  // Niche pages skip the qualifier entirely: just the scheduler (name, email, phone).
  const fromForm = calendarOnly || fromFormParam;

  return (
    <section id="apply" aria-labelledby="apply-heading" className="scroll-mt-4 bg-paper">
      <div className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="text-center">
          <p className="text-[11px] font-medium tracking-[0.16em] text-mute uppercase sm:text-xs">
            {fromForm ? "Book your call" : "Install the system"}
          </p>
          <h2
            id="apply-heading"
            className="mt-4 font-serif text-[2.5rem] leading-[1.02] font-medium tracking-[-0.02em] text-balance sm:text-[3.5rem]"
          >
            {fromForm ? (
              <>
                Pick a time for <em>your</em> call.
              </>
            ) : (
              <>
                See how it works for <em>your</em> business.
              </>
            )}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-mute">
            {fromForm
              ? "Grab a 20-minute slot, add your name, email and phone, and you're booked. US companies only."
              : "Answer a few quick questions, then pick a time for a 20-minute call. Takes about a minute. US companies only."}
          </p>
        </div>
        <div className="mt-10">{fromForm ? <CalendarEmbed /> : <TallyEmbed />}</div>
      </div>
    </section>
  );
}
