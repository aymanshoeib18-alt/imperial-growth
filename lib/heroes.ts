import type { DemoScript } from "@/components/PhoneDemo";

export type HeroProps = {
  eyebrow: string;
  headline: string;
  /** Phrase in the headline set in italic serif as the accent. */
  accent: string;
  /** Short promise line under the headline. Mirrors the bottom of the ads. */
  promise: string;
  /** Small line under the hero button. Defaults to the time/US-only note. */
  fine?: string;
  /** Show only the booking calendar in #apply (no Tally questions). */
  calendarOnly?: boolean;
  demo: DemoScript;
};

/**
 * Heroes mirror the Meta ads word for word, so the page someone lands on
 * repeats the promise they just clicked. If you change an ad's headline,
 * change the matching hero here too.
 *
 * Ads → routes:
 *   Window & door ads   → /window-door
 *   Flooring ads        → /flooring
 *   Deck builder ads    → /outdoor-living
 *   Anything else       → /
 *
 * Instant-form ending screens link to the niche page with ?from=form, which
 * swaps the on-page Tally form for the calendar (they already qualified).
 *
 * Niche routes (window-door, flooring) speak to that niche, matching its ads.
 * The general route speaks to service businesses. The $100K/month claim is Ayman's (clients scaled to $100K/m);
 * it's a track record, not a guarantee. Back it with proof in lib/proof.ts.
 */
const PROMISE = "No shared leads. No 12-month contract.";

export const GENERAL_HERO: HeroProps = {
  eyebrow: "For established service businesses",
  headline: "The system that's scaled service businesses to $100K/month.",
  accent: "$100K/month",
  promise: PROMISE,
  demo: {
    lead: "Sarah M.",
    service: "Estimate request",
    booked: "Thu 10:00 AM",
  },
};

export const WINDOW_DOOR_HERO: HeroProps = {
  eyebrow: "For window & door company owners",
  headline: "In-home estimates on your calendar. Not shared leads.",
  accent: "Not shared leads.",
  promise: "Every lead contacted in 60 seconds. Exclusive to you. No 12-month contract.",
  calendarOnly: true,
  demo: {
    lead: "Sarah M.",
    service: "Window replacement estimate",
    booked: "Thu 10:00 AM",
  },
};

export const FLOORING_HERO: HeroProps = {
  eyebrow: "For flooring company owners",
  headline: "15 qualified appointments in 90 days. Or you don't pay.",
  accent: "Or you don't pay.",
  promise: "Every lead contacted in 60 seconds. Exclusive to you. No 12-month contract.",
  fine: "Takes about a minute. US companies only. Guarantee terms on your call.",
  calendarOnly: true,
  demo: {
    lead: "Jenna R.",
    service: "Flooring estimate",
    booked: "Tue 2:30 PM",
  },
};

export const OUTDOOR_LIVING_HERO: HeroProps = {
  eyebrow: "For established service businesses",
  headline: "The system that's scaled service businesses to $100K/month.",
  accent: "$100K/month",
  promise: PROMISE,
  demo: {
    lead: "Mark T.",
    service: "Deck estimate",
    booked: "Sat 9:30 AM",
  },
};
