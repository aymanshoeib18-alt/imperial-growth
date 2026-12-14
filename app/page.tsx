import type { Metadata } from "next";
import PayPerLeadPage from "@/components/PayPerLeadPage";

// Homepage: pay-per-lead for flooring contractors (matches the flooring ads).
const title = "Imperial Growth | Flooring Contractors: Pay Per Qualified Lead";
const description =
  "Exclusive flooring leads, never shared. We pay for the ads, you pay only for the leads you get. $0 retainer, $0 ad spend, no contract.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: { url: "/", title, description },
  twitter: { title, description },
};

export default function Home() {
  return <PayPerLeadPage />;
}
