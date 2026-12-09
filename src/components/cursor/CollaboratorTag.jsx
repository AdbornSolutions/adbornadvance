import { motion } from 'framer-motion'

/** A "someone else is here" cursor that drifts around on its own (decorative). */
export default function CollaboratorTag({ name, initials, color, accent, x, y, drift = 1 }) {
  const d = 10 * drift
  return (
    <motion.div
      className="pointer-events-none absolute z-30"
      style={{ left: `${x}vw`, top: `${y}vw` }}
      animate={{ x: [0, d * 1.6, -d, d * 0.4, 0], y: [0, -d, d * 0.8, -d * 0.4, 0] }}
      transition={{ duration: 7 + drift * 2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg width="16" height="20" viewBox="0 0 16 20" className="absolute left-0 top-0 overflow-visible">
        <path d="M1.5 1.5 L1.5 16 L5.4 12.4 L8.2 18.6 L10.8 17.4 L8 11.4 L13.6 11.4 Z" fill={color} stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
      <span className="absolute left-[13px] top-[15px] flex items-center gap-1.5 whitespace-nowrap rounded-full py-[3px] pl-[4px] pr-[9px] text-[11px] font-semibold leading-none text-white" style={{ background: color }}>
        <span className="flex h-[16px] min-w-[16px] items-center justify-center rounded-full px-[2px] text-[7px] font-bold" style={{ background: accent, color }}>
          {initials}
        </span>
        {name}
      </span>
    </motion.div>
  )
}
