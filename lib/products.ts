// Typed catalog of NP Corporation's in-development products. Consumed by the
// Home teaser grid, the Products index, and the dynamic /products/[slug] detail
// page (mirrors the LEGAL_DOCS pattern in lib/legal-content.ts).

export type Product = {
  slug: string;
  name: string;
  tagline: string; // one-liner shown on cards
  sector: string; // category label
  status: string; // human-readable status
  tag: string; // uppercase status chip
  summary: string; // short paragraph for cards / index
  overview: string[]; // paragraphs for the detail page
  specs: { label: string; value: string }[];
};

export const PRODUCTS: Product[] = [
  {
    slug: "letstouchbase",
    name: "LetsTouchBase",
    tagline: "Professional networking, redirected.",
    sector: "Social",
    status: "In development",
    tag: "IN DEVELOPMENT",
    summary:
      "A LinkedIn-themed dating app. The endorsements are real, the intentions are not.",
    overview: [
      "LetsTouchBase takes the visual language of professional networking and points it somewhere else entirely. Profiles read like résumés. Matches arrive as connection requests. You endorse skills you have no business endorsing.",
      "It is a dating app wearing a blazer. Everything looks like a coffee chat until it isn't.",
    ],
    specs: [
      { label: "Category", value: "Social / Dating" },
      { label: "Platform", value: "Mobile" },
      { label: "Status", value: "In development" },
    ],
  },
  {
    slug: "benchhoard",
    name: "BenchHoard",
    tagline: "Every bench, mapped.",
    sector: "Maps",
    status: "In development",
    tag: "IN DEVELOPMENT",
    summary:
      "A bench-finding app. Crowd-mapped seating for anyone who just needs to sit down.",
    overview: [
      "BenchHoard is a map of public benches. Find the nearest place to rest, check whether it has a back, a view, or shade, and add the ones you discover.",
      "No accounts to court, nothing to sell you. Just somewhere to sit.",
    ],
    specs: [
      { label: "Category", value: "Maps / Utility" },
      { label: "Platform", value: "Mobile + Web" },
      { label: "Status", value: "In development" },
    ],
  },
  {
    slug: "someeats",
    name: "SomeEats",
    tagline: "Grubhub for local chefs.",
    sector: "Marketplace",
    status: "In development",
    tag: "IN DEVELOPMENT",
    summary:
      "Order from the cook next door. Home kitchens, neighbourhood menus, real plates.",
    overview: [
      "SomeEats connects home cooks with the people on their street. Browse what the neighbours are making tonight, place an order, and pick it up two doors down.",
      "Smaller than a restaurant, closer than delivery.",
    ],
    specs: [
      { label: "Category", value: "Marketplace / Food" },
      { label: "Platform", value: "Mobile" },
      { label: "Status", value: "In development" },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
