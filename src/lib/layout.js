// Shared geometry + easing so the intro, the card-expand overlay and the page all line up exactly.

export const EASE = [0.76, 0, 0.24, 1] // big, confident in-out used for every major move
export const EASE_OUT = [0.16, 1, 0.3, 1]

export const isMobile = (w) => w < 768

export const toPlainRect = (r) => ({ left: r.left, top: r.top, width: r.width, height: r.height })

/** Where the big page title sits (px). Used by BOTH the expand overlay and the page hero. */
export function pageTitleMetrics(w, h) {
  const m = isMobile(w)
  return {
    left: m ? w * 0.14 : w * 0.164,
    centerY: h * 0.52,
    fontSize: m ? Math.min(Math.max(w * 0.098, 30), 56) : Math.min(Math.max(w * 0.092, 56), 160),
  }
}

/** The blue statement panel shown before the grid zooms out. */
export function panelRect(w, h) {
  return isMobile(w)
    ? { left: w * 0.08, top: h * 0.2, width: w * 0.84, height: h * 0.6 }
    : { left: w * 0.308, top: h * 0.14, width: w * 0.387, height: h * 0.72 }
}

/** The text column the panel grows out of. */
export function columnRect(w, h) {
  return isMobile(w)
    ? { left: w * 0.06, top: h * 0.06, width: w * 0.88, height: h * 0.88 }
    : { left: w * 0.265, top: h * 0.06, width: w * 0.465, height: h * 0.88 }
}

export const railSize = (w) => (isMobile(w) ? 48 : 64)
