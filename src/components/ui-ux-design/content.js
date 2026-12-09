
import {
  FEATURES,
  SHOWCASE_COLUMNS,
  TOOLS,
  UIUX_PAGE_LABELS,
  WEBSITES,
} from '../../data/uiuxContent'

// All showcase images
const shots = SHOWCASE_COLUMNS.flat()

export const siteName = (alt) =>
  alt.replace(/ website$/i, '')

export const fileName = (src) =>
  src.split('/').pop()

// Initial hero collage images
export const heroShots = shots.slice(0, 5)

// Work in detail strip
export const stripShots = shots.slice(5, 12)

// Explore tabs
export const exploreTabs = [
  {
    label: UIUX_PAGE_LABELS.exploreTabs[0],
    fit: 'cover',
    items: WEBSITES.slice(0, 5).map((s) => ({
      src: s.src,
      title: siteName(s.alt),
      href: s.href,
    })),
  },
  {
    label: UIUX_PAGE_LABELS.exploreTabs[1],
    fit: 'contain',
    items: FEATURES.slice(0, 5).map((f) => ({
      src: f.image,
      title: f.title,
    })),
  },
  {
    label: UIUX_PAGE_LABELS.exploreTabs[2],
    fit: 'contain',
    items: TOOLS.slice(0, 5).map((t) => ({
      src: t.image,
      title: t.title,
    })),
  },
  {
    label: UIUX_PAGE_LABELS.exploreTabs[3],
    fit: 'cover',
    items: shots.slice(0, 5).map((s) => ({
      src: s.src,
      title: s.alt,
    })),
  },
]
