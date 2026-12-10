/* ---------- Meta Ads page ka saara content yahin hai ----------
   Numbers aur naam tumhare Ads Manager / Shopify screenshots se liye hain (neeche har client ke saath date range likhi hai).
   Text badalna ho ya screenshot add/remove karna ho to sirf is file mein edit karo.
   Saari images `public/meta-ads/` ke andar rakhni hain:  public/meta-ads/dashboards/<file>.png */

const IMG = "/images/meta-ads/dashboards";

/* ---------- Hero ----------
   Do cards apne aap "rewrite" hote hain (Generate options dabane jaisa): upar wala peela, neeche wala hara.
   topCards / bottomCards = unke andar baari-baari se type hone wali lines. */
export const META_HERO = {
  eyebrow: "Meta Ads",
  pill: "Generate options",
  topCards: [
    "Take your brand from reach to results with Meta Ads.",
    "Every rupee tracked, from impression to purchase.",
    "Sales, leads and followers, all from one ad account.",
  ],
  bottomCards: [
    "Ad spend that actually pays back.",
    "Real campaigns. Real numbers. Real growth.",
    "Creatives tested, budgets scaled, results reported.",
  ],
};

/* ---------- Statement ---------- */
export const META_STATEMENT = {
  lead: "Adborn strives to",
  words: ["reach,", "convert,", "and scale"],   // har word ke saath ek icon aata hai (target / cart / chart)
  tail: "consistently",
  note: "The same goes for how we report",
};

/* ---------- Pillars (pinned section: scroll karne par ek-ek highlight hota hai) ---------- */
export const PILLARS_HEAD = { lead: "Our results are", tail: "&" };
export const PILLARS = [
  {
    word: "measurable,",
    text: "Every rupee is tracked from impression to purchase, so each number in your report is one you can check yourself.",
    example: "₹1,665,658 spent. 7,172 purchases.",
    color: "#f4a3a3",
  },
  {
    word: "profitable,",
    text: "We optimise for return, not clicks. Campaigns that pay back get the budget, the rest are paused.",
    example: "4.03 average ROAS across 54 campaigns.",
    color: "#b8ee22",
  },
  {
    word: "scalable,",
    text: "Budgets grow only when the numbers hold, from a few hundred rupees a day to lakhs in a season.",
    example: "12.2M impressions from one winning campaign.",
    color: "#f2d04b",
  },
  {
    word: "transparent",
    text: "Clear reports, no hidden steps. You see the same Ads Manager numbers we do.",
    example: "Same dashboard. Same numbers.",
    color: "#4de0ee",
  },
];

/* ---------- Clients / dashboards (dark section, tabs) ----------
   stats  : neeche dikhne wali 3 numbers
   points : screenshot par numbered annotations. x, y = image ke % mein (0-100). Hover karne par text dikhta hai. */
export const CLIENTS_HEAD = {
  title: "Whatever the business, the dashboard tells the story",
  hint: "Hover on an annotation to learn more",
};

export const CLIENTS = [
  {
    id: "keauty-beauty",
    tab: "Keauty Beauty",
    name: "Keauty Beauty",
    range: "1 Jan 2025 – 31 May 2025",
    image: { src: `${IMG}/keauty-beauty.png`, alt: "Keauty Beauty Meta Ads Manager campaigns", w: 1600, h: 778 },
    stats: [
      { label: "Total spent", value: "₹1,665,658" },
      { label: "Campaigns", value: "54" },
      { label: "Purchase ROAS", value: "4.03" },
    ],
    points: [
      { x: 39, y: 93, title: "₹1,665,658.26 spent", text: "Results from 54 campaigns, 12,642,287 impressions in total." },
      { x: 52, y: 50, title: "NEW ADS || 2000*2", text: "₹1,615,441.81 spent, 12.2M impressions and a 4.08 ROAS." },
      { x: 96, y: 93, title: "4.03 average ROAS", text: "7,172 purchases at ₹131.75 per 1,000 impressions." },
    ],
  },
  {
    id: "store-results",
    tab: "Store results",
    name: "Keauty Beauty · Shopify",
    range: "1 Jan 2025 – 31 May 2025",
    image: { src: `${IMG}/shopify-store.png`, alt: "Shopify total sales dashboard", w: 1600, h: 756 },
    stats: [
      { label: "Total sales", value: "₹71,50,498" },
      { label: "Orders", value: "8,189" },
      { label: "Conversion rate", value: "3.22%" },
    ],
    points: [
      { x: 56, y: 13, title: "₹71,50,498 in sales", text: "Total sales up +2.2K% on the earlier period." },
      { x: 57, y: 3, title: "8,189 orders", text: "From 2.3L sessions, a 3.22% conversion rate." },
      { x: 33, y: 93, title: "Top cities convert best", text: "Raipur 5.17% and Varanasi 5.08% conversion." },
    ],
  },
  {
    id: "the-99-cotton",
    tab: "The 99 Cotton",
    name: "The 99 Cotton",
    range: "5 Nov 2023 – 5 Dec 2026",
    image: { src: `${IMG}/the-99-cotton.png`, alt: "The 99 Cotton Meta Ads Manager campaigns", w: 1600, h: 794 },
    stats: [
      { label: "Total spent", value: "₹55,889" },
      { label: "Campaigns", value: "12" },
      { label: "Purchase ROAS", value: "5.77" },
    ],
    points: [
      { x: 41, y: 36, title: "16-3 Sales Campaign", text: "177 website purchases at ₹110.63 per purchase, 9.18 ROAS." },
      { x: 63, y: 93, title: "₹55,889.81 spent", text: "878,197 impressions across 404,721 Meta accounts." },
      { x: 96, y: 93, title: "5.77 average ROAS", text: "Across all 12 campaigns." },
    ],
  },
  {
    id: "global-edconnect",
    tab: "Global Edconnect",
    name: "Global Edconnect",
    range: "5 Nov 2023 – 5 Dec 2026",
    image: { src: `${IMG}/global-edconnect.png`, alt: "Global Edconnect Meta Ads Manager campaigns", w: 1600, h: 792 },
    stats: [
      { label: "Total spent", value: "₹101,250" },
      { label: "Campaigns", value: "31" },
      { label: "Impressions", value: "966,257" },
    ],
    points: [
      { x: 31, y: 34, title: "japan winter", text: "103 Meta leads at ₹41.14 per lead." },
      { x: 31, y: 62, title: "Japan – WINTER 2026", text: "312 Meta leads at ₹125.81 per lead." },
      { x: 94, y: 89, title: "₹101,250.12 spent", text: "Results from 31 campaigns, 696,479 Meta accounts reached." },
    ],
  },
  {
    id: "riyanshu-cotton",
    tab: "Riyanshu Cotton",
    name: "Riyanshu Cotton",
    range: "5 Nov 2023 – 5 Dec 2026",
    image: { src: `${IMG}/riyanshu-cotton.png`, alt: "Riyanshu Cotton Meta Ads Manager campaigns", w: 1600, h: 841 },
    stats: [
      { label: "Total spent", value: "₹64,592" },
      { label: "Campaigns", value: "13" },
      { label: "Purchases", value: "243" },
    ],
    points: [
      { x: 28, y: 35, title: "New Sales Campaign", text: "105 website purchases at ₹228.06 per purchase, 4.61 ROAS." },
      { x: 55, y: 91, title: "₹64,592.00 spent", text: "935,644 impressions, 492,123 Meta accounts reached." },
      { x: 28, y: 91, title: "243 purchases", text: "₹265.81 average cost per purchase across 13 campaigns." },
    ],
  },
  {
    id: "greenstone-infrastructure",
    tab: "Greenstone",
    name: "Greenstone Infrastructure",
    range: "5 Nov 2023 – 5 Dec 2026",
    image: { src: `${IMG}/greenstone-infrastructure.png`, alt: "Greenstone Infrastructure Meta Ads Manager campaigns", w: 1600, h: 791 },
    stats: [
      { label: "Total spent", value: "₹93,738" },
      { label: "Campaigns", value: "33" },
      { label: "Impressions", value: "1,105,221" },
    ],
    points: [
      { x: 41, y: 36, title: "Giriraj 17 Jan FNL", text: "168 leads (form) at ₹87.64 per lead." },
      { x: 41, y: 87, title: "Followers campaign", text: "324 Instagram profile visits at ₹1.11 each." },
      { x: 66, y: 90, title: "₹93,738.12 spent", text: "Results from 33 campaigns, 486,163 Meta accounts reached." },
    ],
  },
];
