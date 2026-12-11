/* ---------- Work page ka saara content yahin hai ----------
   Websites ki list tumhari PDF (Website Portfolio Inventory) se hai. Naam / link / category badalni ho,
   ya naya website add karna ho to sirf SITES mein ek line add karo.
   Images `public/work/` mein rakhni hain (neeche CATEGORY_SHOWCASE mein path diye hain). */

/* Hero ke 4 colour chips = 4 groups. Chip par hover/click karne se poora hero us group ke colour mein badal jata hai.
   bg = hero background, sq = upar wala bada square, blob = square ke andar ka gola, chip/dot = chip ka rang */
export const GROUPS = [
  { id: "ecommerce", label: "E-commerce", chip: "#27344f", dot: "#c9d3ea", bg: "#101a2e", sq: "#5d6c92", blob: "#c9d3ea", bar: "#c9d3ea" },
  { id: "business", label: "Business & Services", chip: "#8a2a63", dot: "#f4a3b8", bg: "#2b0b1c", sq: "#b8366f", blob: "#f7b6cc", bar: "#f4a3b8" },
  { id: "care", label: "Healthcare, Creative & Software", chip: "#7a3d0c", dot: "#f48c1e", bg: "#2a1100", sq: "#c0521a", blob: "#f9b27b", bar: "#f48c1e" },
  { id: "all", label: "All websites", chip: "#14573a", dot: "#b8ee22", bg: "#04200f", sq: "#b8ee22", blob: "#14573a", bar: "#b8ee22" },
];

/* Hero ki shuruaati (kaali) state: jab tak koi chip click nahi hota. bars = upar ki 2 patti, tiles = neeche ke 2 tile */
export const HERO_DEFAULT = { bg: "#1b1819", sq: "#b8e01a", blob: "#14523c", bars: ["#6b2a86", "#14c3ea"], tiles: ["#ff8a1a", "#9a0030"] };

export const WORK_HERO = {
  eyebrow: "Our Work",
  hint: "Click a colour to explore",
};

/* ---------- "Our Work" (scroll par ghoomne wali website list + doodle) ----------
   Websites SITES se aati hain (neeche). Aakhri line list ke end mein aati hai aur email kholti hai. */
export const OUR_WORK = {
  heading: "Our Work",
  hint: "Scroll to browse · click a website to visit it",
  visit: "Visit website",
  end: "Yours next?",
};

/* ---------- Statement (scroll par outline se fill hota hai, background 4 baar rang badalta hai) ---------- */
export const WORK_STATEMENT = {
  // [text, icon?]  icon = true ho to word ke baad ek chhota rangeen square aata hai
  parts: [
    ["A diverse", false],
    ["mix", true],
    ["of 24 websites", false],
    ["across e-commerce, business and software", true],
    ["is the best proof of", false],
    ["our work", true],
  ],
};

const imageSlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const s = (name, url, group, sub, extra = {}) => ({
  name,
  url,
  group,
  sub,
  image: `/images/work/websites/${imageSlug(name)}.jpg`,
  ...extra,
});

export const SITES = [
  s("Khandelwal Gift Mart", "https://khandelwalgiftmart.com/", "ecommerce", "Gifts & corporate gifting"),
  s("Hum Threads", "https://humthreads.com/", "ecommerce", "Fashion & clothing"),
  s("Scentalay", "https://scentalay.com/", "ecommerce", "Perfumes & fragrances"),
  s("Printt City", "https://printtcity.com/", "ecommerce", "Corporate gifting & merchandise"),
  s("Deevyam", "https://deevyam.com/", "ecommerce", "Idols & puja essentials"),
  s("Cure It Pharma", "https://cureitpharma.com/", "ecommerce", "Pharma products"),
  s("Sanjay Florist", "https://sanjayflorist.com/", "ecommerce", "Flowers, cakes & gifting"),

  s("Vastuvann", "https://vastuvann.com/", "business", "Vastu"),
  s("RSMS Pest Control", "https://rsmspestcontrol.com/", "business", "Pest control services"),
  s("The Supreme Decor", "https://thesupremedecor.com/", "business", "Stone decor & mandirs"),
  s("R A Solutions", "https://rasolution.co.in/", "business", "Investment research advisory"),
  s("SmartSun Solar", "https://smartsun-solar.com/", "business", "Solar energy"),
  s("KPJ Agro Foods", "https://kpjagro.com/", "business", "Food trading & distribution"),
  s("Superior 3.0", "https://superior-3-0.vercel.app/", "business", "Weldmesh & industrial products"),
  s("AHPL Exports", "https://www.ahplexports.com/", "business", "Exports & global trade"),
  s("Azgari", "https://azgari.vercel.app/", "business", "Real estate"),
  s("Studio88 by MPI", "https://studio88-one.vercel.app/", "business", "Stone, tiles & mandirs"),
  s("Arti Agencies", "https://www.artiagencies.com/", "business", "Agency & distribution"),
  s("SME Infra", "https://www.smeinfra.com/", "business", "Engineering & infrastructure"),
  s("Maharashtra Bags", "https://www.maharashtrabag.com/", "business", "Bag manufacturing"),

  s("Keshavdas and Sons", "https://keshavdas-and-sons.vercel.app/", "care", "Medical"),
  s("Meddleaff Healthcare", "https://www.meddleaff.com/", "care", "Healthcare"),
  s("Strokes Design Studio", "https://www.strokesdesignstudio.com/", "care", "Design studio"),
  s("CRL Transport Management", "https://dashboard.crl-transport.com/", "care", "Transport management software"),
];

/* ---------- "Matching colour to imagery" jaisa last section: 3 images, har ek clickable ----------
   image = tumhari screenshot, url = us par click karne se khulne wala link, color = hover par cell ka rang */
export const SHOWCASE_HEAD = {
  title: "Websites for every kind of brand",
  text: "Portfolio, e-commerce or software, each project gets its own look, built around the brand it belongs to.",
};
export const SHOWCASE = [
  { label: "Portfolio website", site: "Adborn Portfolio", url: "https://adbornadvance.vercel.app/", image: "/images/work/portfolio.png", color: "#ef2936", tag: "Business" },
  { label: "E-commerce", site: "Khandelwal Gift Mart", url: "https://khandelwalgiftmart.com/", image: "/images/work/ecommerce.png", color: "#ea9516", tag: "Shop" },
  { label: "Software", site: "CRL Transport Management", url: "https://dashboard.crl-transport.com/", image: "/images/work/software.png", color: "#9d0b3f", tag: "Web app" },
];
