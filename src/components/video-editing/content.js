/* Layout numbers for the Video Editing page. Real text / videos: src/data/videoEditingContent.js */
import { WORK } from '../../data/videoEditingContent'

// export const FEATURED = 6 // how many videos the page uses (first N of WORK) → only these need rendering

// export const FEATURED_WORK = WORK.slice(0, FEATURED)
export const FEATURED = 7

export const FEATURED_WORK = WORK.slice(0, FEATURED)

// timeline bars (left, width in %) for the typing section – purely decorative
export const TRACKS_A = [
  { color: '#f0431b', left: 6, width: 16, row: 0 },
  { color: '#c7a8ec', left: 20, width: 34, row: 1 },
  { color: '#1fd8ea', left: 58, width: 40, row: 2 },
]
export const TRACKS_B = [
  { color: '#b8ee22', left: 52, width: 30, row: 0 },
  { color: '#f48c1e', left: 12, width: 62, row: 1 },
  { color: '#f2d04b', left: 2, width: 38, row: 2 },
  { color: '#f2a6e0', left: 0, width: 22, row: 3 },
]
