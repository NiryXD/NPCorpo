// Legal document content for NP Corporation. Centralized so the dynamic
// /legal/[doc] route can render any document from a single typed source.
// DRAFT: placeholder boilerplate — have counsel review before launch.

export type LegalDoc = {
  title: string;
  updated: string;
  sections: { heading: string; body: string[] }[];
};

export const LEGAL_DOCS: Record<string, LegalDoc> = {
  privacy: {
    title: "Privacy Policy",
    updated: "2026-12-25",
    sections: [
      {
        heading: "Who we are",
        body: [
          "NP Corporation operates this website to describe the company and its products. This policy covers information handled through the site itself.",
        ],
      },
      {
        heading: "What we collect",
        body: [
          "This site is largely static and does not require an account. If you contact us, you do so by opening an issue on GitHub. Issues are public, and GitHub's own privacy policy applies to them.",
          "We do not run advertising trackers. We count page views and link clicks with Umami, which we run ourselves and which sets no cookies. Our infrastructure provider may also process basic traffic information for security and reliability.",
        ],
      },
      {
        heading: "How we use it",
        body: [
          "Anything you send us is used solely to respond to your enquiry. We do not sell personal information.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "You may ask us what information we hold about you and request its deletion. Use the contact page and we will respond within a reasonable period. Do not put anything private in a public issue.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    updated: "2026-12-25",
    sections: [
      {
        heading: "1. Acceptance",
        body: [
          "By using this website you agree to these terms. If you do not agree, please do not use the site.",
        ],
      },
      {
        heading: "2. The website",
        body: [
          "This site is provided for general information about NP Corporation and its products. Some products described here are in development; details, names, and availability may change without notice.",
          "Content is provided as-is, without warranties of any kind.",
        ],
      },
      {
        heading: "3. Intellectual property",
        body: [
          "The NP Corporation name, product names, and the content of this site are the property of NP Corporation unless stated otherwise. You may not reproduce them without permission.",
        ],
      },
      {
        heading: "4. Limitation of liability",
        body: [
          "To the fullest extent permitted by law, NP Corporation is not liable for any damages arising from your use of this website.",
        ],
      },
      {
        heading: "5. Contact",
        body: [
          "Questions about these terms can be raised through the contact page.",
        ],
      },
    ],
  },
};
