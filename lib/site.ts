// Company constants for NP Corporation. Single source of truth for the
// wordmark, contact address, and the numbered spec rows shown across the site.
// Edit values here — pages read from this module rather than hard-coding copy.

export const SITE = {
  name: "NP Corporation",
  shortName: "NP",
  // Eyebrow/hero line — deliberately neutral, corporate, calm.
  tagline: "We build quiet, durable infrastructure.",
  description:
    "NP Corporation is a parent company holding three independent software products. One company, one backbone, three unrelated apps.",
  contactEmail: "hello@npcorporation.com",
  foundedYear: 2026,
} as const;

export type Spec = {
  id: string; // numbered key, e.g. "001"
  label: string;
  value: string;
};

// Numbered spec list rendered on Home and About (001 … 002 … 003 …).
export const SPECS: Spec[] = [
  {
    id: "001",
    label: "Reliability",
    value: "Systems designed to outlast their own hype cycle.",
  },
  {
    id: "002",
    label: "Founded",
    value: String(SITE.foundedYear),
  },
  {
    id: "003",
    label: "Footprint",
    value: "Three products, one shared backbone.",
  },
];
