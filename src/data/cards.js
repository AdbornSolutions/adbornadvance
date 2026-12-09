// ─────────────────────────────────────────────────────────────────────────────
// PORTFOLIO DATA  →  yahin se cards aur unke pages change karo.
//
// Grid mein 8 fixed slots hain (`area`). Slot ki jagah/size CSS grid decide karta hai
// (src/index.css → .portfolio-grid), isliye `area` mat badlo; title/colour/page sab badal sakte ho.
//
//   area : fw | voice | logo | typo | color | img | motion | icon
//   icon : network | play | mark | type | squares | image | curve | spark   (card ka illustration)
//   bg / fg / art : card ka background, title colour, illustration ke 2 colours [main, detail]
//
// page.chips / shape / stripes / peek : service page ke decorative colour blocks
// page.projects : images ke liye path → public/images/<slug>/<file>
//                 (file na mile to colour tile dikhta hai, kuch break nahi hota)
// ─────────────────────────────────────────────────────────────────────────────

const project = (slug, n, title, tag) => ({
  title,
  tag,
  img: `/images/${slug}/project-${n}.jpg`,
})

export const cards = [
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    area: 'fw',
    icon: 'network',
    bg: '#27344f',
    fg: '#dfe5f2',
    art: ['#c9d3ea', '#c9d3ea'],
    page: {
      chips: [
        { bg: '#27344f', dot: '#c9d3ea' },
        { bg: '#8a2a63', dot: '#f4a3b8' },
        { bg: '#7a3d0c', dot: '#f48c1e' },
        { bg: '#14573a', dot: '#b8ee22' },
      ],
      shape: { bg: '#b8ee22', dot: '#14573a' },
      stripes: ['#82105a', '#4de0ee'],
      peek: [
        { left: 30, width: 15, bg: '#f48c1e', dot: '#7a3d0c' },
        { left: 84.4, width: 15.6, bg: '#82105a', dot: '#f4a3b8' },
      ],
      blurb: 'Interfaces that feel obvious to use and hard to forget.',
      projects: [
        project('ui-ux-design', 1, 'Project One', 'App design'),
        project('ui-ux-design', 2, 'Project Two', 'Website'),
        project('ui-ux-design', 3, 'Project Three', 'Dashboard'),
      ],
    },
  },
  {
    slug: 'video-editing',
    title: 'Video Editing',
    area: 'voice',
    icon: 'play',
    bg: '#f5d64f',
    fg: '#4a3200',
    art: ['#6b4600', '#6b4600'],
    page: {
      chips: [
        { bg: '#6b4600', dot: '#f5d64f' },
        { bg: '#8a2a63', dot: '#f4a3b8' },
        { bg: '#27344f', dot: '#c9d3ea' },
        { bg: '#7a3d0c', dot: '#f48c1e' },
      ],
      shape: { bg: '#f5d64f', dot: '#6b4600' },
      stripes: ['#ee4a24', '#4de0ee'],
      peek: [
        { left: 30, width: 15, bg: '#ee4a24', dot: '#7a1300' },
        { left: 84.4, width: 15.6, bg: '#c7a8ec', dot: '#4a1a5e' },
      ],
      blurb: 'Cuts, motion and sound that keep people watching.',
      projects: [
        project('video-editing', 1, 'Project One', 'Reel'),
        project('video-editing', 2, 'Project Two', 'Ad film'),
        project('video-editing', 3, 'Project Three', 'Social cut'),
      ],
    },
  },
  {
    slug: 'graphic-design',
    title: 'Graphic Design',
    area: 'logo',
    icon: 'mark',
    bg: '#4de0ee',
    fg: '#0a5560',
    art: ['#0a6a72', '#0a6a72'],
    page: {
      chips: [
        { bg: '#0a5560', dot: '#4de0ee' },
        { bg: '#8a2a63', dot: '#f4a3b8' },
        { bg: '#7a3d0c', dot: '#f48c1e' },
        { bg: '#27344f', dot: '#c9d3ea' },
      ],
      shape: { bg: '#4de0ee', dot: '#0a5560' },
      stripes: ['#f5d64f', '#82105a'],
      peek: [
        { left: 30, width: 15, bg: '#f5d64f', dot: '#6b4600' },
        { left: 84.4, width: 15.6, bg: '#27344f', dot: '#c9d3ea' },
      ],
      blurb: 'Logos, brand kits and campaign visuals with a point of view.',
      projects: [
        project('graphic-design', 1, 'Project One', 'Brand identity'),
        project('graphic-design', 2, 'Project Two', 'Poster series'),
        project('graphic-design', 3, 'Project Three', 'Packaging'),
      ],
    },
  },
  {
    slug: 'seo',
    title: 'SEO',
    area: 'typo',
    icon: 'type',
    bg: '#ee4a24',
    fg: '#6d1200',
    art: ['#7a1300', '#7a1300'],
    page: {
      chips: [
        { bg: '#6d1200', dot: '#ee4a24' },
        { bg: '#27344f', dot: '#c9d3ea' },
        { bg: '#14573a', dot: '#b8ee22' },
        { bg: '#8a2a63', dot: '#f4a3b8' },
      ],
      shape: { bg: '#ee4a24', dot: '#6d1200' },
      stripes: ['#b8ee22', '#c7a8ec'],
      peek: [
        { left: 30, width: 15, bg: '#b8ee22', dot: '#14573a' },
        { left: 84.4, width: 15.6, bg: '#4de0ee', dot: '#0a5560' },
      ],
      blurb: 'Technical, content and local SEO that compounds over time.',
      projects: [
        project('seo', 1, 'Project One', 'Local SEO'),
        project('seo', 2, 'Project Two', 'E-commerce SEO'),
        project('seo', 3, 'Project Three', 'Content strategy'),
      ],
    },
  },
  {
    slug: 'meta-ads',
    title: 'Meta Ads',
    area: 'color',
    icon: 'squares',
    bg: '#f48c1e',
    fg: '#5a2c00',
    art: ['#b3500c', '#5a2c00'],
    page: {
      chips: [
        { bg: '#27344f', dot: '#c9d3ea' },
        { bg: '#8a2a63', dot: '#f4a3b8' },
        { bg: '#7a3d0c', dot: '#f48c1e' },
        { bg: '#14573a', dot: '#b8ee22' },
      ],
      shape: { bg: '#b8ee22', dot: '#14573a' },
      stripes: ['#82105a', '#4de0ee'],
      peek: [
        { left: 30, width: 15, bg: '#f48c1e', dot: '#7a3d0c' },
        { left: 84.4, width: 15.6, bg: '#82105a', dot: '#f4a3b8' },
      ],
      blurb: 'Performance creatives and campaigns that pay for themselves.',
      projects: [
        project('meta-ads', 1, 'Project One', 'Lead gen'),
        project('meta-ads', 2, 'Project Two', 'E-commerce'),
        project('meta-ads', 3, 'Project Three', 'Retargeting'),
      ],
    },
  },
  {
    slug: 'website',
    title: 'Website',
    area: 'img',
    icon: 'image',
    bg: '#82105a',
    fg: '#ffb3c9',
    art: ['#f4a3b8', '#c4177f'],
    page: {
      chips: [
        { bg: '#5d0b40', dot: '#f4a3b8' },
        { bg: '#27344f', dot: '#c9d3ea' },
        { bg: '#7a3d0c', dot: '#f48c1e' },
        { bg: '#14573a', dot: '#b8ee22' },
      ],
      shape: { bg: '#f4a3b8', dot: '#82105a' },
      stripes: ['#f5d64f', '#4de0ee'],
      peek: [
        { left: 30, width: 15, bg: '#4de0ee', dot: '#0a5560' },
        { left: 84.4, width: 15.6, bg: '#f5d64f', dot: '#6b4600' },
      ],
      blurb: 'A look at recent projects across every discipline.',
      projects: [
        project('work', 1, 'Project One', 'Case study'),
        project('work', 2, 'Project Two', 'Case study'),
        project('work', 3, 'Project Three', 'Case study'),
      ],
    },
  },
  {
    slug: 'about',
    title: 'About',
    area: 'motion',
    icon: 'curve',
    bg: '#c7a8ec',
    fg: '#4a1a5e',
    art: ['#5a1e6e', '#5a1e6e'],
    page: {
      chips: [
        { bg: '#4a1a5e', dot: '#c7a8ec' },
        { bg: '#8a2a63', dot: '#f4a3b8' },
        { bg: '#7a3d0c', dot: '#f48c1e' },
        { bg: '#14573a', dot: '#b8ee22' },
      ],
      shape: { bg: '#c7a8ec', dot: '#4a1a5e' },
      stripes: ['#ee4a24', '#b8ee22'],
      peek: [
        { left: 30, width: 15, bg: '#ee4a24', dot: '#7a1300' },
        { left: 84.4, width: 15.6, bg: '#27344f', dot: '#c9d3ea' },
      ],
      blurb: 'Who we are, how we work and what we care about.',
      projects: [
        project('about', 1, 'Team', 'Studio'),
        project('about', 2, 'Process', 'How we work'),
        project('about', 3, 'Culture', 'Behind the scenes'),
      ],
    },
  },
  {
    slug: 'contact',
    title: 'Contact',
    area: 'icon',
    icon: 'spark',
    bg: '#b8ee22',
    fg: '#1a5a14',
    art: ['#1d6b1a', '#1d6b1a'],
    page: {
      chips: [
        { bg: '#14573a', dot: '#b8ee22' },
        { bg: '#27344f', dot: '#c9d3ea' },
        { bg: '#8a2a63', dot: '#f4a3b8' },
        { bg: '#7a3d0c', dot: '#f48c1e' },
      ],
      shape: { bg: '#b8ee22', dot: '#14573a' },
      stripes: ['#c7a8ec', '#f5d64f'],
      peek: [
        { left: 30, width: 15, bg: '#f5d64f', dot: '#6b4600' },
        { left: 84.4, width: 15.6, bg: '#ee4a24', dot: '#7a1300' },
      ],
      blurb: 'Tell us what you are building. We reply within a day.',
      projects: [
        project('contact', 1, 'Email', 'Write to us'),
        project('contact', 2, 'Call', 'Talk to us'),
        project('contact', 3, 'Visit', 'Find us'),
      ],
    },
  },
]
