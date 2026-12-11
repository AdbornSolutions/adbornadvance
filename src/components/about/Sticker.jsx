import { forwardRef, useEffect } from 'react'
import { AnimatePresence, motion, useSpring, useTransform } from 'framer-motion'

/*
 * The lime sticker: text on a ring, "Click me" in the middle, a corner that peels.
 * broken = false → only a tiny curl at the bottom.   broken = true → peeled up, ring text changes.
 */
const dx = (c) => Math.sqrt(Math.max(1, 2500 - (c - 50) * (c - 50)))

const Sticker = forwardRef(function Sticker({ broken, onClick, text }, ref) {
  const c = useSpring(broken ? 80 : 96, { stiffness: 150, damping: 17 })
  const lime = useTransform(c, (v) => `M${50 - dx(v)} ${v} A50 50 0 1 1 ${50 + dx(v)} ${v} Z`)
  const flap = useTransform(c, (v) => `M${50 - dx(v)} ${v} A50 50 0 0 1 ${50 + dx(v)} ${v} Z`)
  useEffect(() => {
    c.set(broken ? 80 : 96)
  }, [broken, c])

  const ring = broken ? text.broken : text.idle
  const len = broken ? 168 : 104

  return (
    <button ref={ref} type="button" onClick={onClick} aria-label={`${text.center}: ${ring}`} className="group relative block aspect-square w-full outline-none">
      <motion.svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" whileHover={{ scale: 1.07, rotate: -5 }} whileTap={{ scale: 0.93 }} transition={{ type: 'spring', stiffness: 320, damping: 16 }} style={{ filter: 'drop-shadow(0 14px 22px rgba(0,0,0,0.55))' }}>
        <defs>
          <radialGradient id="stkLime" cx="38%" cy="30%" r="80%">
            <stop offset="0" stopColor="#dcff62" />
            <stop offset="0.6" stopColor="#c7f03a" />
            <stop offset="1" stopColor="#a8d41c" />
          </radialGradient>
          <linearGradient id="stkFlap" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f6f8ee" />
            <stop offset="1" stopColor="#aab38e" />
          </linearGradient>
          <filter id="stkGrain" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" />
            <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.16 0" />
          </filter>
          <path id="stkRing" d="M13 50 A37 37 0 1 1 87 50 A37 37 0 1 1 13 50" />
          <clipPath id="stkClip">
            <motion.path d={lime} />
          </clipPath>
        </defs>
        <motion.path d={lime} fill="url(#stkLime)" />
        <g clipPath="url(#stkClip)">
          <rect width="100" height="100" filter="url(#stkGrain)" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.g key={ring} initial={{ opacity: 0, rotate: -40 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 40 }} transition={{ duration: 0.35 }} style={{ transformOrigin: '50px 50px', transformBox: 'view-box' }}>
              <text fontFamily='ui-monospace, "Space Mono", Menlo, monospace' fontSize="8.4" fontWeight="700" fill="#1c2600" letterSpacing="0.5">
                <textPath href="#stkRing" startOffset={58 - len / 2} textLength={len} lengthAdjust="spacing">
                  {ring}
                </textPath>
              </text>
            </motion.g>
          </AnimatePresence>
          <text x="50" y="49" textAnchor="middle" fontFamily='ui-monospace, "Space Mono", Menlo, monospace' fontSize="8.6" fontWeight="700" fill="#1c2600">
            Click
          </text>
          <text x="50" y="58.5" textAnchor="middle" fontFamily='ui-monospace, "Space Mono", Menlo, monospace' fontSize="8.6" fontWeight="700" fill="#1c2600">
            me
          </text>
          {[0, 1, 2].map((k) => (
            <circle key={k} cx={70 + k * 3.4} cy={73 + k * 2.4} r={0.9} fill="#1c2600" opacity={0.7 - k * 0.15} />
          ))}
        </g>
        <motion.path d={flap} fill="url(#stkFlap)" style={{ filter: 'drop-shadow(0 -1.5px 2.5px rgba(0,0,0,0.35))' }} />
      </motion.svg>
    </button>
  )
})

export default Sticker
