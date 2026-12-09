import { motion } from 'framer-motion'

/*
 * Four bold doodle illustrations (one per pillar). Black marker outlines + flat colour.
 * Swap them for your own artwork any time: render an <img> instead of <Art index={i} />.
 */
const INK = '#161616'
const S = { stroke: INK, strokeWidth: 6, strokeLinecap: 'round', strokeLinejoin: 'round' }

const ART = [
  // humanity: heart with a smile
  <g key="0">
    <path d="M100 168 C 34 118, 28 62, 66 46 C 86 38, 98 50, 100 62 C 102 50, 114 38, 134 46 C 172 62, 166 118, 100 168 Z" fill="#e0793a" {...S} />
    <circle cx="80" cy="92" r="5" fill={INK} />
    <circle cx="120" cy="92" r="5" fill={INK} />
    <path d="M78 116 Q100 136 122 116" fill="none" {...S} />
    <path d="M150 34 L156 20 M164 46 L178 40" fill="none" {...S} strokeWidth={5} />
  </g>,
  // clarity: light bulb
  <g key="1">
    <path d="M100 26 C 62 26, 48 60, 62 88 C 70 104, 76 110, 78 124 L122 124 C 124 110, 130 104, 138 88 C 152 60, 138 26, 100 26 Z" fill="#f6cf2e" {...S} />
    <path d="M82 136 L118 136 M84 148 L116 148 M92 160 L108 160" fill="none" {...S} />
    <path d="M100 124 L100 84 M86 94 L100 84 L114 94" fill="none" {...S} strokeWidth={5} />
    <path d="M40 40 L48 30 L56 40 L48 50 Z M150 130 L158 120 L166 130 L158 140 Z" fill={INK} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
  </g>,
  // action: cursor + ripple
  <g key="2">
    <circle cx="96" cy="100" r="54" fill="#cfe0ff" {...S} />
    <circle cx="96" cy="100" r="30" fill="none" {...S} strokeWidth={4} strokeDasharray="2 12" />
    <path d="M92 70 L92 140 L110 124 L122 152 L136 146 L124 118 L148 118 Z" fill="#fff" {...S} />
    <path d="M40 46 L52 56 M30 100 L46 100 M44 154 L56 144" fill="none" {...S} strokeWidth={5} />
  </g>,
  // delight: star + confetti
  <g key="3">
    <path d="M100 28 L117 72 L164 74 L127 103 L140 149 L100 123 L60 149 L73 103 L36 74 L83 72 Z" fill="#f48c9f" {...S} />
    <path d="M30 150 q 8 -14 16 0 t 16 0" fill="none" stroke="#2fd2e4" strokeWidth="6" strokeLinecap="round" />
    <rect x="148" y="30" width="16" height="16" fill="#b8ee22" stroke={INK} strokeWidth="5" transform="rotate(18 156 38)" />
    <circle cx="166" cy="150" r="8" fill="#2f6bff" stroke={INK} strokeWidth="5" />
  </g>,
]

export default function PillarArt({ index }) {
  return (
    <motion.svg
      key={index}
      viewBox="0 0 200 200"
      className="h-[78%] w-[78%]"
      initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.55, ease: [0.34, 1.4, 0.64, 1] }}
    >
      {ART[index]}
    </motion.svg>
  )
}
