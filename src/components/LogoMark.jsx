import { motion } from 'framer-motion'
import { logo } from '../data/logoPaths'

/**
 * mode="solid" → filled logo (uses currentColor, or `fill`)
 * mode="draw"  → strokes itself in, then fills (intro)
 * The artwork lives in src/data/logoPaths.js
 */
export default function LogoMark({ mode = 'solid', className = '', fill = 'currentColor', solidClass = '' }) {
  if (mode === 'draw') {
    return (
      <svg viewBox={logo.viewBox} className={className} fill="none" overflow="visible">
        {logo.paths.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            fillRule="evenodd"
            stroke="currentColor"
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
            fill="currentColor"
            initial={{ pathLength: 0, fillOpacity: 0 }}
            animate={{ pathLength: 1, fillOpacity: [0, 0, 0.35, 1] }}
            transition={{
              pathLength: { delay: 0.25, duration: 1.7, ease: 'easeInOut' },
              fillOpacity: { delay: 0.25, duration: 3.1, times: [0, 0.5, 0.72, 1], ease: 'easeOut' },
            }}
          />
        ))}
      </svg>
    )
  }
  return (
    <svg viewBox={logo.viewBox} className={className} aria-hidden="true">
      {logo.paths.map((d, i) => (
        <path key={i} d={d} fillRule="evenodd" fill={fill} className={solidClass} />
      ))}
    </svg>
  )
}
