import type { Metadata } from "next";
import FlooringHome from "@/components/FlooringHome";

const title = "Imperial Growth | Flooring Contractors: Pay Per Qualified Lead";
const description =
  "Homeowners in your area who want new floors, sent only to you. Only pay per qualified lead. No ad spend, no retainer, no contract.";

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
