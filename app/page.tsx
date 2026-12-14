import type { Metadata } from "next";
import localFont from "next/font/local";
import PayPerLeadPage from "@/components/PayPerLeadPage";

// Main page: pay-per-lead for flooring contractors (matches the flooring ads).
// Ad-matching type, self-hosted: condensed display + a marker hand for the whiteboard.
const anton = localFont({ src: "./fonts/anton.woff2", weight: "400", variable: "--font-anton", display: "swap" });
const marker = localFont({ src: "./fonts/permanent-marker.woff2", weight: "400", variable: "--font-marker", display: "swap" });

const title = "Imperial Growth | Exclusive Flooring Leads, Pay Per Lead";
const description =
  "Exclusive flooring leads. We pay for the ads, you pay only for the leads you get. $0 retainer, $0 ad spend, no contract, never shared.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: { url: "/", title, description },
  twitter: { title, description },
};

export default function Home() {
  return (
    <div className={`${anton.variable} ${marker.variable} contents`}>
      <PayPerLeadPage />
    </div>
  );
}
