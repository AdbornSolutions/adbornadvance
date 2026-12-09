/* ---------- UI/UX Design page ka saara content yahin hai ----------
   Text badalna ho ya image add/remove karni ho to sirf is file mein edit karo.
   Saari images `public/uiux/` ke andar rakhni hain (folder tree answer mein diya hai). */

export const UIUX_HERO = {
  eyebrow: "UI/UX Design Services",
  title: "Launch Your Agency With",
  highlight: "UI/UX Design", // iske neeche wavy underline aati hai
  text: "Clean, conversion-focused websites designed around your brand and built to work on every screen.",
};

/* Hero ke neeche scroll hoti website screenshots ki wall: 4 columns x 3 images.
   Screenshots tall (portrait) ho to sabse achha lagta hai (w/h = unka real size). */
const shot = (n) => ({
  src: `/uiux/showcase/${String(n).padStart(2, "0")}.webp`,
  alt: `Website design ${n}`,
  w: 600,
  h: 900,
});

export const SHOWCASE_COLUMNS = [
  [shot(1), shot(2), shot(3)],
  [shot(4), shot(5), shot(6)],
  [shot(7), shot(8), shot(9)],
  [shot(10), shot(11), shot(12)],
];

export const FEATURES_SECTION = {
  eyebrow: "Core Features",
  title: "Core Features All Your",
  highlight: "Website Needs",
  subtitle: "Everything a modern website should have, designed in from the very first screen.",
};

/* size: "wide" = bento mein 2 column + 2 row ki badi card */
export const FEATURES = [
  { title: "Responsive Design", image: "/uiux/features/responsive.png", size: "narrow" },
  { title: "Light, Dark & System Color Mode Browsing", image: "/uiux/features/color-mode.png", size: "wide" },
  { title: "High-Quality Content & Images", image: "/uiux/features/content.png", size: "narrow" },
  { title: "User-Friendly Navigation", image: "/uiux/features/navigation.png", size: "narrow" },
  { title: "Regular Updates & Maintenance", image: "/uiux/features/updates.png", size: "narrow" },
];

export const WEBSITES_SECTION = {
  eyebrow: "Our Websites",
  title: "Fully Functional Websites",
  highlight: "Built For Business",
  subtitle: "A few of the websites we have designed. Tap any one to view it larger.",
};


const site = (n, alt, href) => ({
  src: `/uiux/websites/${String(n).padStart(2, "0")}.jpg`,
  alt,
  href,
  w: 1200,
  h: 750,
});

export const WEBSITES = [
  site(1, "CRL Transport website", "https://www.crl-transport.com/"),
  site(2, "Mini Miracles Playschool website", "https://minimiraclesplayschool.com/index.html"),
  site(3, "Adborn Solutions website", "https://adbornsolutions.com/index.html"),
  site(4, "AHP Exports website", "https://www.ahplexports.com/"),
  site(5, "ABCO Computers website", "https://www.abcocomputers.com/"),
  site(6, "Smartsun Solar website", "https://smartsun-solar.com/"),
];


export const TOOLS_INTRO = {
  eyebrow: "Build Beautiful Websites",
  title: "All The Tools",
  highlight: "You Need",
  text: "From first sketch to final animation, we use the right tools to make every page look sharp and feel smooth.",
  image: { src: "/uiux/tools/intro.png", alt: "Designer presenting a website on a tablet", w: 700, h: 500 },
};

/* span: lg screen par kitne column (6 mein se); ratio: image ka aspect */
export const TOOLS = [
  { title: "Figma Designs", text: "", image: "/uiux/tools/figma.png", span: 2, ratio: "1 / 1" },
  { title: "Image Effects", text: "", image: "/uiux/tools/image-effects.png", span: 2, ratio: "1 / 1" },
  { title: "Multi-language Support", text: "", image: "/uiux/tools/multilingual.png", span: 2, ratio: "1 / 1" },
  { title: "Text Animations", text: "Smooth and elegant text motions", image: "/uiux/tools/text-animations.png", span: 3, ratio: "16 / 9" },
  { title: "Popups", text: "Powerful, easy-to-make popups", image: "/uiux/tools/popup.png", span: 3, ratio: "16 / 9" },
];

export const INCLUDED_SECTION = {
  eyebrow: "Features Included",
  title: "Top-Notch",
  highlight: "Features Included",
  subtitle: "The details that make a website feel finished, included in every build.",
};

/* icon: components/uiux/FeatureIcon.jsx ke naam se match karta hai */
export const INCLUDED = [
  { icon: "responsive", label: "Responsive Layout" },
  { icon: "header", label: "Header & Footer" },
  { icon: "offcanvas", label: "Pre Built Offcanvas" },
  { icon: "slider", label: "Creative Sliders" },
  { icon: "animation", label: "Animation Builder" },
  { icon: "css", label: "CSS With Superpowers" },
  { icon: "menu", label: "Unique Mega Menu" },
  { icon: "blog", label: "Unique Blog Styles" },
  { icon: "archive", label: "Unique Archive Page" },
  { icon: "popup", label: "Marketing Popup" },
  { icon: "theme", label: "Dark & Light Version" },
  { icon: "scroll", label: "Smooth Scrolling" },
  { icon: "type", label: "Advanced Typography" },
  { icon: "code", label: "Browser Friendly Code" },
  { icon: "particles", label: "Animated Particles" },
];

export const UIUX_CTA = {
  title: "Let's Build a Creative",
  highlight: "Website Today!",
  text: "Tell us about your business and we will design a website that helps it grow.",
  button: "Get Now",
};
export const WORK_DETAIL_SECTION = {
  eyebrow: "Our Portfolio",
  title: "Our Work",
  highlight: "In Detail",
  subtitle:
    "Explore the websites we've designed. Open any project to experience the complete design and visit the live website.",
};

/* ───────── Neeche wala block sirf naye page ke chhote UI labels ke liye hai (upar ka content untouched) ───────── */
export const UIUX_PAGE_LABELS = {
  heroBadge: ["Responsive", "Live"], // hero ke chhote card ka caption (left / right)
  paperFooter: "of", // "1 of 12"
  exploreTitle: ["Explore how we design", "each part of your website"],
  exploreTabs: ["Websites", "Features", "Tools", "Showcase"],
  exploreBrand: "Adborn Solutions",
  visit: "Visit website",
};
