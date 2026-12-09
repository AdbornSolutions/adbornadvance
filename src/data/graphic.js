// ─────────────────────────────────────────────────────────────────────────────
// GRAPHIC DESIGN PAGE DATA → is page ka saara text, cursor, images yahin se badlo.
//
// IMAGES (tum rakhogi):
//   public/images/graphic design-design/collage/<file> → collage + file grid (8 files, neeche `files`)
//   public/images/graphic design-design/tabs/<file>    → bottom tabs (3 tabs × 2 images)
// Image na mile to placeholder dikhta hai, page break nahi hota.
// ─────────────────────────────────────────────────────────────────────────────

const collage = (f) => `/images/graphic-design/collage/${f}`
const tab = (f) => `/images/graphic-design/tabs/${f}`

export const uiux = {
  /* ───── custom cursor ("YOU" tag) ───── */
  cursor: {
    labelDark: 'YOU', // hero (dark) mein
    labelLight: 'You', // white sections mein
    dark: '#c7a8ec', // outline colour on dark
    light: '#6d2fa0', // filled colour on light
    penColors: ['#b8ee22', '#4de0ee', '#2f6bff', '#ee4a24', '#c7a8ec'], // pen har stroke pe colour badalta hai
  },

  /* fake collaborator cursors jo collage mein ghoomte hain (x/y = vw, collage section ke andar) */
  collaborators: [
    { name: 'Beth', initials: 'BS', color: '#7a3d0c', accent: '#f48c1e', x: 65.8, y: 19, drift: 1 },
    { name: 'Trina', initials: 'TR', color: '#a3195b', accent: '#ffb3c9', x: 4, y: 47, drift: 2 },
  ],

  /* ───── hero ───── */
  hero: {
    meLabel: 'ME',
  },

  /* ───── statement 1 (collage ke beech) ───── */
  statement1: {
    lines: ['Make your', 'brand impossible', 'to ignore'],
    circle: true, // last line pe hand-drawn ellipse
  },

  /* ───── statement 2 (file grid ke upar) ───── */
  statement2: {
    lines: ['Graphic design that', 'gives every brand', 'a sharper presence'],
  },

  /* ───── 8 files: collage + file grid dono yahin se bante hain ─────
     kind   : photo | card | polaroid   (card/polaroid pe soft shadow)
     collage: left/top (vw), w (vw), ratio (w/h), rot (deg), speed (parallax), z
     thumb  : file-grid thumbnail size (vw) */
  files: [
    { id: 'dog', name: 'brand-product.png', src: collage('dog.jpg'), kind: 'photo', collage: { left: -1, top: 0, w: 28.3, ratio: 1.15, rot: -10, speed: 1.4, z: 12 }, thumb: { w: 11.3, h: 7.9 } },
    { id: 'bts', name: 'payal_shoot.jpg', src: collage('bts-film.jpg'), kind: 'photo', collage: { left: 22.2, top: -11, w: 35, ratio: 1.27, rot: 1.5, speed: 0.9, z: 11 }, thumb: { w: 11.3, h: 8 } },
    { id: 'finance', name: 'CRL-2026.png', src: collage('finance-sheet.png'), kind: 'card', collage: { left: 67.2, top: -6.3, w: 21.4, ratio: 0.91, rot: -5, speed: 1.1, z: 13 }, thumb: { w: 7.8, h: 10.5 } },
    { id: 'interior', name: 'img2546.jpg', src: collage('interior.jpg'), kind: 'photo', collage: { left: 87, top: -4, w: 16, ratio: 0.66, rot: 10, speed: 0.7, z: 12 }, thumb: { w: 7, h: 9.25 } },
    { id: 'dessert', name: 'dessert-select.tiff', src: collage('dessert.jpg'), kind: 'photo', collage: { left: 75, top: 19, w: 25, ratio: 1, rot: -8, speed: 1.6, z: 14 }, thumb: { w: 7, h: 9.25 } },
    { id: 'polaroid', name: 'tokyo-polaroid.jpg', src: collage('polaroid.png'), kind: 'polaroid', collage: { left: 62, top: 36, w: 19, ratio: 1.25, rot: -5, speed: 1.9, z: 15 }, thumb: { w: 10.75, h: 8 } },
    { id: 'brochure', name: 'Gudipadva-v2.pdf', src: collage('brochure.png'), kind: 'card', collage: { left: 40, top: 46, w: 15, ratio: 0.8, rot: -4, speed: 1.2, z: 13 }, thumb: { w: 8, h: 10 } },
    { id: 'agreement', name: 'ClientAgreement.pdf', src: collage('agreement.png'), kind: 'card', collage: { left: 8, top: 27, w: 19, ratio: 0.75, rot: -6, speed: 0.8, z: 13 }, thumb: { w: 7, h: 9.25 } },
  ],

  /* ───── pillars (scroll se badalte hain) ───── */
  pillars: {
    eyebrow: 'The Craft',
    lead: 'Every visual has a job to do',
    items: [
      { word: 'identity', text: 'Distinctive visual identities help people recognise your brand and remember what makes it different.' },
      { word: 'clarity', text: 'Strong hierarchy and considered typography make each message easy to understand at a glance.' },
      { word: 'craft', text: 'Color, imagery and layout work together to make every campaign feel intentional and polished.' },
      { word: 'impact', text: 'From social creatives to print, each design is shaped for the audience and the place it appears.' },
    ],
  },

  /* ───── tabs section ───── */
  strategy: {
    lines: ['Great graphic design starts with a clear idea.', 'Then brings it to life everywhere.'],
    tabs: [
      { label: 'Marketing', color: '#26334f', images: [tab('marketing-1.jpg'), tab('marketing-2.jpg')] },
      { label: 'Website', color: '#c4440c', images: [tab('website-1.jpg'), tab('website-2.jpg')] },
      { label: 'Product', color: '#166a45', images: [tab('product-1.jpg'), tab('product-2.jpg')] },
    ],
  },

  footerLinks: ['Terms of Service', 'Privacy Policy', 'Contact', 'Instagram', 'LinkedIn', 'Cookies preferences'],
}
