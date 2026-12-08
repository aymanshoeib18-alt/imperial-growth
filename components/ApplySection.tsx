import CalendarEmbed from "./CalendarEmbed";

/**
 * The #apply section on every landing page: just the booking calendar
 * (name, email, phone). No qualifier questions; the instant form already asks them.
 */
export default function ApplySection() {
  return (
    <section id="apply" aria-labelledby="apply-heading" className="scroll-mt-4 bg-paper">
      <div className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="text-center">
          <p className="text-[11px] font-medium tracking-[0.16em] text-mute uppercase sm:text-xs">
            Book your call
          </p>
          <h2
            id="apply-heading"
            className="mt-4 font-serif text-[2.5rem] leading-[1.02] font-medium tracking-[-0.02em] text-balance sm:text-[3.5rem]"
          >
            Pick a time for <em>your</em> call.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-mute">
            Grab a 20-minute slot, add your name, email and phone, and you&apos;re booked. US companies only.
          </p>
        </div>
        <div className="mt-10">
          <CalendarEmbed />
        </div>
      </div>
    </section>
  );
}
