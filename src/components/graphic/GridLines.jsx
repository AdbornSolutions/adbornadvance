import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { EASE } from '../../lib/layout'

/*
 * Hairline grid behind a section. Lines draw in (bright, then settle) when the section scrolls into view.
 *  v : x positions (css lengths)    h : y positions (css lengths)
 */
const THEME = {
  dark: { rest: 'rgba(86,118,255,0.42)', flash: 'rgba(255,255,255,0.85)' },
  light: { rest: '#d3e2ff', flash: '#2f6bff' },
}

export default function GridLines({ v = [], h = [], theme = 'light', delay = 0 }) {
  const c = THEME[theme]
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })
  const color = { backgroundColor: [c.flash, c.flash, c.rest] }
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden">
      {v.map((x, i) => (
        <motion.span
          key={`v${i}`}
          className="absolute top-0 h-full w-px origin-top"
          style={{ left: x }}
          initial={{ scaleY: 0, backgroundColor: c.flash }}
          animate={inView ? { scaleY: 1, ...color } : undefined}
          transition={{ scaleY: { delay: delay + i * 0.09, duration: 1.2, ease: EASE }, backgroundColor: { delay: delay + i * 0.09, duration: 2.2, times: [0, 0.4, 1] } }}
        />
      ))}
      {h.map((y, i) => (
        <motion.span
          key={`h${i}`}
          className="absolute left-0 h-px w-full origin-left"
          style={{ top: y }}
          initial={{ scaleX: 0, backgroundColor: c.flash }}
          animate={inView ? { scaleX: 1, ...color } : undefined}
          transition={{ scaleX: { delay: delay + 0.2 + i * 0.12, duration: 1.3, ease: EASE }, backgroundColor: { delay: delay + 0.2 + i * 0.12, duration: 2.2, times: [0, 0.4, 1] } }}
        />
      ))}
    </div>
  )
}
