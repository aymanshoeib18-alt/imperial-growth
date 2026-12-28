import type { Metadata } from "next";
import FlooringHome from "@/components/FlooringHome";

const title = "Imperial Growth | Flooring Leads, $100 Each";
const description =
  "Homeowners in your area who want new floors, sent only to you. $100 a lead. No retainer, no ad spend, no contract.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: { url: "/", title, description },
  twitter: { title, description },
};

export default function Home() {
  return <FlooringHome />;
}
