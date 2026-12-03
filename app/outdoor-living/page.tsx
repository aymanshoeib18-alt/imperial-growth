import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { OUTDOOR_LIVING_HERO } from "@/lib/heroes";

const hero = OUTDOOR_LIVING_HERO;

export const metadata: Metadata = {
  title: "Deck Builders",
  description: hero.headline,
  alternates: { canonical: "/outdoor-living" },
  openGraph: { url: "/outdoor-living", title: hero.headline },
};

export default function Page() {
  return <LandingPage {...hero} />;
}
