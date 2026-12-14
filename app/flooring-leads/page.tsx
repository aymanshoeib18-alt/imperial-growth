import type { Metadata } from "next";
import localFont from "next/font/local";
import PayPerLeadPage from "@/components/PayPerLeadPage";

// Ad-matching type for this page only: condensed display (like the yellow ad)
// and a marker hand for the whiteboard.
// Self-hosted (Google Fonts, OFL / Apache licensed) so the build never depends on fetching them.
const anton = localFont({ src: "./fonts/anton.woff2", weight: "400", variable: "--font-anton", display: "swap" });
const marker = localFont({ src: "./fonts/permanent-marker.woff2", weight: "400", variable: "--font-marker", display: "swap" });

const title = "Flooring Contractors: Pay Per Qualified Lead";
const description =
  "Exclusive flooring leads. We pay for the ads, you pay only for the leads you get. $0 retainer, $0 ad spend, no contract, never shared.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/flooring-leads" },
  openGraph: { url: "/flooring-leads", title, description },
  twitter: { title, description },
};

export default function Page() {
  return (
    <div className={`${anton.variable} ${marker.variable} contents`}>
      <PayPerLeadPage />
    </div>
  );
}
