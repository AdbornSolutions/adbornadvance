/*
 * Shape of the winding path of the Process section. Coordinates are in a "viewBox" (desktop 1000 wide, mobile 500 wide).
 * pts   = points the line flows through (smooth curve).  nodes[i].at = index in pts where a step sits.
 * side  = 'r' text on the right of the dot, 'l' text on the left.
 * Move a point = path changes shape.  Everything scales with the screen width.
 */
const RAW_DESKTOP = {
  vbw: 1000,
  vbh: 2500,
  tail: 400,
  pts: [
    [150, 340], [205, 470], [330, 560], [470, 590], [585, 540], [575, 450], [485, 440], [455, 525], [380, 650], [270, 740],
    [230, 840], // 10  node 1
    [200, 950], [260, 1030], [420, 1060], [560, 1040], [640, 1110],
    [700, 1180], // 16 node 2
    [740, 1260], [690, 1350], [540, 1390], [420, 1380], [360, 1450], [400, 1540],
    [330, 1640], // 23 node 3
    [230, 1720], [300, 1800], [470, 1830], [600, 1800], [640, 1860],
    [690, 1960], // 29 node 4
    [640, 2070], [610, 2150], [560, 2160], [440, 2190], [360, 2250],
    [380, 2330], // 35 node 5
  ],
  nodes: [
    { at: 10, side: 'r' },
    { at: 16, side: 'r' },
    { at: 23, side: 'l' },
    { at: 29, side: 'r' },
    { at: 35, side: 'l' },
  ],
  textW: 23,
}

const RAW_MOBILE = {
  vbw: 500,
  vbh: 2850,
  tail: 260,
  pts: [
    [80, 330], [160, 420], [300, 470], [380, 560], [330, 650], [230, 660], [200, 740],
    [150, 820], // 7 node 1
    [110, 900], [180, 1000], [300, 1040], [390, 1100], [340, 1190], [260, 1160], [290, 1250],
    [360, 1300], // 15 node 2
    [420, 1380], [380, 1480], [250, 1540], [140, 1600], [90, 1690], [140, 1770],
    [140, 1820], // 22 node 3
    [200, 1900], [330, 1960], [420, 2050], [360, 2130], [270, 2100], [290, 2200],
    [360, 2300], // 29 node 4
    [420, 2380], [330, 2470], [200, 2520], [110, 2590],
    [160, 2700], // 34 node 5
  ],
  nodes: [
    { at: 7, side: 'r' },
    { at: 15, side: 'l' },
    { at: 22, side: 'r' },
    { at: 29, side: 'l' },
    { at: 34, side: 'r' },
  ],
  textW: 58,
}

/** Catmull-Rom → smooth cubic Bézier path string */
export function smoothPath(pts) {
  let d = `M${pts[0][0]} ${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] || p2
    d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`
  }
  return d
}

/* Steps ko paas / door karne ke liye: sirf yahan factor badlo (chhota = steps paas, 1 = pehle jaisa) */
const GAP_DESKTOP = 0.6
const GAP_MOBILE = 0.68
const PATH_SHIFT_DESKTOP = -60
const PATH_SHIFT_MOBILE = -35

function tighten(l, k, shiftY) {
  const y0 = l.pts[0][1]
  const f = (y) => Math.round(y0 + (y - y0) * k + shiftY)
  const pts = l.pts.map(([x, y]) => [x, f(y)])
  const bottom = l.vbh - l.pts[l.pts.length - 1][1]
  return { ...l, pts, vbh: pts[pts.length - 1][1] + bottom }
}

export const DESKTOP = tighten(RAW_DESKTOP, GAP_DESKTOP, PATH_SHIFT_DESKTOP)
export const MOBILE = tighten(RAW_MOBILE, GAP_MOBILE, PATH_SHIFT_MOBILE)
