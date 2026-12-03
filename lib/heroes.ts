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
 * The $61K figure is real: Ali Chaudhary's sales dashboard, Aug 30 – Sep 16
 * 2026 (see lib/proof.ts). Only change it to another number you can show.
 */
const PROMISE = "No shared leads. No 12-month contract.";

export const GENERAL_HERO: HeroProps = {
  eyebrow: "For home improvement company owners",
  headline: "The appointment system that booked $61K in 18 days.",
  accent: "$61K",
  promise: PROMISE,
  demo: {
    lead: "Sarah M.",
    service: "Estimate request",
    booked: "Thu 10:00 AM",
  },
};

export const WINDOW_DOOR_HERO: HeroProps = {
  eyebrow: "For window & door company owners",
  headline: "The appointment system that booked $61K in 18 days.",
  accent: "$61K",
  promise: PROMISE,
  demo: {
    lead: "Sarah M.",
    service: "Window estimate",
    booked: "Thu 10:00 AM",
  },
};

export const OUTDOOR_LIVING_HERO: HeroProps = {
  eyebrow: "For deck builders",
  headline: "The appointment system that booked $61K in 18 days.",
  accent: "$61K",
  promise: PROMISE,
  demo: {
    lead: "Mark T.",
    service: "Deck estimate",
    booked: "Sat 9:30 AM",
  },
};
