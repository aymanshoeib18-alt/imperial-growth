/** Homepage quiz: questions and values. Qualification happens on the call. */
/** Sent to the CRM word for word. Its rule matches this exact text. */
export const UNDER_20K = "Under $20k/month";
export const NOT_FLOORING = "Not a flooring business";

export type Option = { value: string; label: string; hint?: string };

export const TYPES: Option[] = [
  { value: "Flooring installation contractor", label: "Flooring installer" },
  { value: "Flooring showroom with installation", label: "Showroom that installs" },
  { value: "Hardwood flooring refinishing", label: "Hardwood refinishing" },
  { value: "Epoxy flooring and coatings", label: "Epoxy & coatings" },
  { value: NOT_FLOORING, label: "None of these" },
];

export const REVENUE: Option[] = [
  { value: UNDER_20K, label: "Under $20K" },
  { value: "$20k-$50k/month", label: "$20K to $50K" },
  { value: "$50k-$100k/month", label: "$50K to $100K" },
  { value: "$100k+/month", label: "Over $100K" },
];

export const RADIUS: Option[] = [
  { value: "Up to 25 miles", label: "Up to 25 miles" },
  { value: "Up to 50 miles", label: "Up to 50 miles" },
  { value: "Up to 100 miles", label: "Up to 100 miles" },
  { value: "Over 100 miles", label: "Farther than that" },
];

export const isZip = (v: string) => /^\d{5}$/.test(v.trim());
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
export const isUsPhone = (v: string) => /^1?[2-9]\d{9}$/.test(v.replace(/\D/g, ""));
