
const IMG = "/images/seo";

/* ---------- Hero ---------- */
export const SEO_HERO = {
  eyebrow: "SEO Services",
  title: "Rank Higher. Get Found.",
  highlight: "Grow Faster.",
  text: "Data-driven SEO that puts your business in front of customers who are already searching for what you offer.",
  image: {
    src: `${IMG}/hero-dashboard.webp`,
    alt: "SEO analytics dashboard",
    w: 1200,
    h: 800,
  },
};

/* ---------- What we cover ---------- */
export const SERVICES = [
  {
    icon: "search",
    title: "Keyword Research",
    text: "We find the exact searches your customers use, so every page targets real demand.",
  },
  {
    icon: "doc",
    title: "On-Page SEO",
    text: "Titles, content and structure refined so search engines and readers both understand your pages.",
  },
  {
    icon: "code",
    title: "Technical SEO",
    text: "Speed, crawlability and site health fixed so nothing holds your rankings back.",
  },
  {
    icon: "pin",
    title: "Local SEO",
    text: "Show up in maps and local results when nearby customers search for your services.",
  },
  {
    icon: "pin",
    title: "Local SEO",
    text: "Show up in maps and local results when nearby customers search for your services.",
  },
];

/* ---------- Projects ---------- */
export const PROJECTS = [
  {
    id: "form-function",
    number: "01",
    previewRatio: 391 / 167,
    name: "Form & Function",
    tagline: "Architecture | Interior | Landscape | Bespoke Design",

    paragraphs: [
      "Form & Function (F & F) is an architecture and interior design company based in Delhi NCR, with an operational base in Nagpur. Founded in 2011, they create modern, bespoke design solutions for projects across India, the Middle East, Korea and the USA.",
      "Our SEO work focuses on the searches their customers actually make, like turnkey interior design and execution, so the right clients find them first.",
    ],

    keywords: [
      "best interior execution company",
      "turnkey interior designer",
    ],

    logo: {
      src: `${IMG}/projects/form-function/logo.webp`,
      alt: "Form & Function logo",
      w: 400,
      h: 160,
    },

    analytics: {
      src: `${IMG}/projects/form-function/analytics.webp`,
      alt: "Form & Function Search Console results",
      w: 1200,
      h: 620,
    },

    serp: [
      {
        src: `${IMG}/projects/form-function/serp-1.webp`,
        alt: "Form & Function Google search results",
        w: 1200,
        h: 700,
      },
    ],
  },

  {
    id: "khandelwal-gift-mart",
    number: "02",
    previewRatio: 533 / 354,
    name: "Khandelwal Gift Mart",
    tagline: "Gold Plated Gifts | Pure Silver | Corporate Gifting",

    paragraphs: [
      "Khandelwal Gift Mart offers a complete range of gold plated and pure silver products and corporate gifts for every occasion, customised and personalised to each requirement. They are one of the leading gifting solutions companies in Central India.",
      "Founded with a vision to redefine gifting, they have grown into a trusted name built on innovation, reliability and customer satisfaction.",
    ],

    keywords: [
      "corporate gift items nagpur",
      "gold plated gift items",
    ],

    logo: {
      src: `${IMG}/projects/khandelwal-gift-mart/logo.webp`,
      alt: "Khandelwal Gift Mart logo",
      w: 400,
      h: 160,
    },

    analytics: {
      src: `${IMG}/projects/khandelwal-gift-mart/analytics.webp`,
      alt: "Khandelwal Gift Mart Search Console results",
      w: 1200,
      h: 620,
    },

    serp: [
      {
        src: `${IMG}/projects/khandelwal-gift-mart/serp-1.webp`,
        alt: "Khandelwal Gift Mart Google search results",
        w: 1200,
        h: 700,
      },
      {
        src: `${IMG}/projects/khandelwal-gift-mart/serp-2.webp`,
        alt: "Gold plated gift items Google results",
        w: 1200,
        h: 700,
      },
    ],
  },
];

/* ---------- Tools ---------- */
export const TOOLS = [
  { name: "Ahrefs", x: 150, y: 190, place: "below" },
  { name: "SEMrush", x: 300, y: 70, place: "above" },
  { name: "Google Analytics", x: 480, y: 190, place: "below" },
  { name: "Google Search Console", x: 650, y: 70, place: "above" },
  { name: "Screaming Frog", x: 830, y: 180, place: "below" },
];

/* ---------- CTA ---------- */
export const SEO_CTA = {
  title: "Ready To Rank Higher",
  highlight: "On Google?",
  text: "Tell us about your business and we'll show you how SEO can bring you more of the right customers.",
  button: "Get Now",
};
