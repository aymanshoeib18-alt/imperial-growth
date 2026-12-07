import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { FLOORING_HERO } from "@/lib/heroes";

const hero = FLOORING_HERO;

export const metadata: Metadata = {
  title: "Flooring Companies",
  description: hero.headline,
  alternates: { canonical: "/flooring" },
  openGraph: { url: "/flooring", title: hero.headline },
};

export default function Page() {
  return <LandingPage {...hero} />;
}
