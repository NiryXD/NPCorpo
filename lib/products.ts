// Typed catalog of NP Corporation's products, live ones first, newest first. Consumed by the
// Home teaser grid, the Products index, and the dynamic /products/[slug] detail
// page (mirrors the LEGAL_DOCS pattern in lib/legal-content.ts).

export type Product = {
  slug: string;
  name: string;
  tagline: string; // one-liner shown on cards
  sector: string; // category label
  url?: string; // public address; set = live, unset = in development
  shot?: string; // 1280x800 screenshot under public/
  repo?: string; // public source, if any
  summary: string; // short paragraph for cards / index
  overview: string[]; // paragraphs for the detail page
  specs: { label: string; value: string }[];
};

export const PRODUCTS: Product[] = [
  {
    slug: "semester",
    name: "Semester",
    tagline: "Your syllabus, already read.",
    sector: "Education",
    url: "https://semester.pacqit.com",
    shot: "/shots/semester.png",
    summary:
      "A Chrome side panel that turns a syllabus into deadlines, policy quotes and a grade calculator.",
    overview: [
      "Open the PDF once. Semester finds the due dates, quotes the rules with their page numbers, and builds the grade calculator from the weights your professor already wrote down.",
      "Everything is read on your computer and stays there. It works with Canvas and does not need it.",
      "It is not in the Chrome Web Store yet. Until it is, the site has a download to add by hand, and a version that runs in any browser.",
    ],
    specs: [
      { label: "Category", value: "Education" },
      { label: "Platform", value: "Chrome extension + Web" },
      { label: "Price", value: "Free" },
    ],
  },
  {
    slug: "bill-splitter",
    name: "Bill Splitter",
    tagline: "Split the check. To the cent.",
    sector: "Utility",
    url: "https://bill-splitter.pacqit.com",
    shot: "/shots/bill-splitter.png",
    summary:
      "Bill, tip, number of people. Everyone's share, down to the penny.",
    overview: [
      "Enter the bill, pick a tip, say how many of you there are. Bill Splitter returns what each person owes.",
      "When the pennies don't divide evenly, it says how many of you pay the extra one.",
    ],
    specs: [
      { label: "Category", value: "Utility" },
      { label: "Platform", value: "Web" },
      { label: "Price", value: "Free" },
    ],
  },
  {
    slug: "letstouchbase",
    name: "LetsTouchBase",
    tagline: "Professional networking, redirected.",
    sector: "Social",
    repo: "https://github.com/NiryXD/letstouchbase",
    summary:
      "A LinkedIn-themed dating app. The endorsements are real, the intentions are not.",
    overview: [
      "LetsTouchBase takes the visual language of professional networking and points it somewhere else entirely. Profiles read like résumés. Matches arrive as connection requests. You endorse skills you have no business endorsing.",
      "It is a dating app wearing a blazer. Everything looks like a coffee chat until it isn't.",
    ],
    specs: [
      { label: "Category", value: "Social / Dating" },
      { label: "Platform", value: "Mobile" },
    ],
  },
  {
    slug: "benchhoard",
    name: "BenchHoard",
    tagline: "Every bench, mapped.",
    sector: "Maps",
    repo: "https://github.com/NiryXD/benchhoard",
    summary:
      "A bench-finding app. Crowd-mapped seating for anyone who just needs to sit down.",
    overview: [
      "BenchHoard is a map of public benches. Find the nearest place to rest, check whether it has a back, a view, or shade, and add the ones you discover.",
      "No accounts to court, nothing to sell you. Just somewhere to sit.",
    ],
    specs: [
      { label: "Category", value: "Maps / Utility" },
      { label: "Platform", value: "Mobile + Web" },
    ],
  },
  {
    slug: "someeats",
    name: "SomeEats",
    tagline: "Grubhub for local chefs.",
    sector: "Marketplace",
    summary:
      "Order from the cook next door. Home kitchens, neighbourhood menus, real plates.",
    overview: [
      "SomeEats connects home cooks with the people on their street. Browse what the neighbours are making tonight, place an order, and pick it up two doors down.",
      "Smaller than a restaurant, closer than delivery.",
    ],
    specs: [
      { label: "Category", value: "Marketplace / Food" },
      { label: "Platform", value: "Mobile" },
    ],
  },
];

export const LIVE = PRODUCTS.filter((p) => p.url);
export const IN_DEVELOPMENT = PRODUCTS.filter((p) => !p.url);

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
