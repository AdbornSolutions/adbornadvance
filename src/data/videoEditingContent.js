// /* ---------- Video Editing page ka saara content yahin hai ----------
//    Text badalna ho ya video add karna ho to sirf is file mein edit karo.
//    Saari files `public/video-editing/` ke andar rakhni hain (folder tree answer mein diya hai). */

// export const VIDEO_HERO = {
//   eyebrow: "Video Editing Services",
//   title: "Scale Your Brand With ",
//   highlight: "Video Editing", // iske neeche wavy underline aati hai
//   text: "Reels, ads, brand films and social videos, edited with clean pacing, sharp colour and sound that keeps people watching.",
//   video: "/video-editing/hero.mp4", // desktop (1280px wide, 2-3 MB)
//   videoMobile: "/video-editing/hero-mobile.mp4", // optional chhota version (720px wide, ~1 MB)
//   poster: "/video-editing/hero-poster.jpg", // turant dikhne wali thumbnail
//   mascot: "/video-editing/hero-mascot.png", // hero ke beech wali cartoon illustration (nahi hai to hat jaati hai)
// };

// /* Hero ke neeche tilted scrolling video strip (videos neeche wali WORK list se hi aate hain) */
// export const MARQUEE_SECTION = {
//   eyebrow: "Showreel",
//   title: "Our Edits",
//   highlight: "In Motion",
//   subtitle: "A quick look at the kind of videos we create for brands every day.",
// };

// /* Our Work grid: har item = ek video (thumbnail image nahi chahiye, pehla frame hi dikhta hai).
//    type: "wide" (16:9, default) ya "tall" (9:16 reels ke liye) */
// export const WORK_SECTION = {
//   eyebrow: "Our Work",
//   title: "Videos We've",
//   highlight: "Brought To Life",
//   subtitle: "A look at recent edits for brands, businesses and creators. Tap any video to play it.",
// };

// const item = (n, title, type = "wide") => {
//   const id = String(n).padStart(2, "0");
//   return {
//     id: n,
//     title,
//     client: title, // card ke upar dikhne wala naam (alag chahiye to yahan badlo)
//     type,
//     video: `/video-editing/work/${id}.mp4`, // poora video (play dabane par)
//     preview: `/video-editing/work/previews/${id}.mp4`, // chhota 480p preview (thumbnail + strip ke liye, bahut fast)
//   };
// };

// // Titles purani site ke thumbnails dekh kar likhe hain, apne hisaab se badal lena.
// export const WORK = [
//   item(1, "Brand Introduction"),
//   item(2, "Arti Agencies"),
//   item(3, "Nagpur, Get Ready"),
//   item(4, "Christmas Playgate"),
//   item(5, "Adborn Christmas"),
//   item(6, "Jhat Pat"),
//   item(7, "Halloween Special"),
//   item(8, "Jewellery Showcase"),
//   item(9, "Diwali Travel Offer"),
//   item(10, "Institute Promo"),
//   item(11, "Text Reveal"),
//   item(12, "Old Surfaces"),
//   item(13, "Kite Festival"),
//   item(14, "Vastuvann"),
//   item(15, "Plant Care"),
// ];

// export const CAPABILITIES_INTRO = {
//   eyebrow: "What We Do",
//   title: "Professional Video",
//   highlight: "Editing Capabilities",
//   text: "Creative video editing tools and cinematic techniques to bring stories to life.",
//   image: { src: "/video-editing/capabilities.png", alt: "Video editor working on a tablet", w: 900, h: 700 },
// };

// /* Wavy line ke 5 nodes (x/y 1000 x 260 grid par; place = label upar ya neeche) */
// export const CAPABILITIES = [
//   {
//     name: "Video Editing Workflow",
//     text: "Professional video cutting, trimming, and timeline editing for clean storytelling.",
//     x: 150, y: 190, place: "below",
//   },
//   {
//     name: "Cinematic Color Grading",
//     text: "Enhance visuals with cinematic color grading and professional color correction.",
//     x: 300, y: 70, place: "above",
//   },
//   {
//     name: "Motion Graphics & Titles",
//     text: "Dynamic animated titles, lower thirds, and motion graphics.",
//     x: 480, y: 190, place: "below",
//   },
//   {
//     name: "Social Media Video Edits",
//     text: "Optimized video edits for Instagram, YouTube, and TikTok content.",
//     x: 650, y: 70, place: "above",
//   },
//   {
//     name: "Visual Effects (VFX)",
//     text: "Creative transitions, VFX effects, and cinematic enhancements.",
//     x: 830, y: 180, place: "below",
//   },
// ];

/* ---------- Video Editing page content ---------- */
/* All assets are stored in public/images/video-editing/ */

const BASE = "/images/video-editing";

export const VIDEO_HERO = {
  eyebrow: "Video Editing Services",
  title: "Scale Your Brand With ",
  highlight: "Video Editing",
  text: "Reels, ads, brand films and social videos, edited with clean pacing, sharp colour and sound that keeps people watching.",

  video: `${BASE}/15.mp4`,
  videoMobile: `${BASE}/15.mp4`,
  poster: `${BASE}/hero-poster.gif`,

  // Mascot file abhi screenshot mein confirm nahi hai.
};

export const MARQUEE_SECTION = {
  eyebrow: "Showreel",
  title: "Our Edits",
  highlight: "In Motion",
  subtitle: "A quick look at the kind of videos we create for brands every day.",
};

export const WORK_SECTION = {
  eyebrow: "Our Work",
  title: "Videos We've",
  highlight: "Brought To Life",
  subtitle: "A look at recent edits for brands, businesses and creators. Tap any video to play it.",
};

/* Videos directly inside public/images/video-editing/ */
const workItem = (id, title, filename, type = "wide") => ({
  id,
  title,
  client: title,
  type,
  video: `${BASE}/${filename}`,
  preview: `${BASE}/${filename}`,
});

export const WORK = [
  workItem(1, "Brand Introduction", "v3.mp4"),
  workItem(2, "Arti Agencies", "v4.mp4"),
  workItem(3, "Nagpur, Get Ready", "v7.mp4"),
  workItem(4, "Christmas Playgate", "v8.mp4"),
  workItem(5, "Adborn Christmas", "v9.mp4"),
  workItem(6, "Jhat Pat", "v11.mp4"),
  workItem(7, "Video Showcase", "15.mp4"),
];

export const CAPABILITIES_INTRO = {
  eyebrow: "What We Do",
  title: "Professional Video",
  highlight: "Editing Capabilities",
  text: "Creative video editing tools and cinematic techniques to bring stories to life.",

  image: {
    src: `${BASE}/capabilities.png`,
    alt: "Video editor working on a tablet",
    w: 900,
    h: 700,
  },
};

export const CAPABILITIES = [
  {
    name: "Video Editing Workflow",
    text: "Professional video cutting, trimming, and timeline editing for clean storytelling.",
  },
  {
    name: "Cinematic Color Grading",
    text: "Enhance visuals with cinematic color grading and professional color correction.",
  },
  {
    name: "Motion Graphics & Titles",
    text: "Dynamic animated titles, lower thirds, and motion graphics.",
  },
  {
    name: "Social Media Video Edits",
    text: "Optimized video edits for Instagram, YouTube, and TikTok content.",
  },
  {
    name: "Visual Effects (VFX)",
    text: "Creative transitions, VFX effects, and cinematic enhancements.",
  },
];

/* Capabilities panel – extra info per node (same order as CAPABILITIES). Edit freely. */
export const CAPABILITY_DETAILS = [
  { tag: "Cut & Flow", points: ["Rough cut to final cut", "Pacing, beats & J/L cuts", "Clean audio sync & cleanup"], tools: ["Premiere Pro", "DaVinci Resolve", "Final Cut"], stat: { n: "48h", l: "typical first cut" } },
  { tag: "Look & Mood", points: ["Primary + secondary correction", "Custom LUTs & film looks", "Skin tone & shot matching"], tools: ["DaVinci Resolve", "Lumetri", "Colorista"], stat: { n: "10-bit", l: "colour pipeline" } },
  { tag: "Motion", points: ["Animated titles & lower thirds", "Logo stings & intros", "Kinetic typography"], tools: ["After Effects", "Motion", "Premiere MOGRT"], stat: { n: "60fps", l: "smooth motion" } },
  { tag: "Social First", points: ["9:16, 1:1 and 16:9 versions", "Hooks, captions & trends", "Platform-safe exports"], tools: ["CapCut", "Premiere Pro", "Captions AI"], stat: { n: "3x", l: "formats per edit" } },
  { tag: "Effects", points: ["Smooth transitions", "Compositing & cleanup", "Glow, particles & overlays"], tools: ["After Effects", "Fusion", "Red Giant"], stat: { n: "4K", l: "delivery ready" } },
];
