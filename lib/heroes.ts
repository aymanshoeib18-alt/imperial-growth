import type { DemoScript } from "@/components/PhoneDemo";

export type HeroProps = {
  eyebrow: string;
  headline: string;
  /** Phrase in the headline set in italic serif as the accent. */
  accent: string;
  /** Short promise line under the headline. Mirrors the bottom of the ads. */
  promise: string;
  demo: DemoScript;
};

/**
 * Heroes mirror the Meta ads word for word, so the page someone lands on
 * repeats the promise they just clicked. If you change an ad's headline,
 * change the matching hero here too.
 *
 * Ads → routes:
 *   Window & door ads   → /window-door
 *   Deck builder ads    → /outdoor-living
 *   Anything else       → /
 *
 * One message for every route: established service businesses in general,
 * not one niche. The $100K/month claim is Ayman's (clients scaled to $100K/m);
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
  eyebrow: "For established service businesses",
  headline: "The system that's scaled service businesses to $100K/month.",
  accent: "$100K/month",
  promise: PROMISE,
  demo: {
    lead: "Sarah M.",
    service: "Window estimate",
    booked: "Thu 10:00 AM",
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
