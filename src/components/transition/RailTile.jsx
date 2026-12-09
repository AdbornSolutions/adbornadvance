import { AnimatePresence, motion } from 'framer-motion'
import LogoMark from '../LogoMark'
import { EASE, railSize } from '../../lib/layout'
import { useViewport } from '../../hooks/useViewport'

/*
 * The blue square that lives on the left edge of every page.
 * It is the SAME tile as the grid's logo tile: it flies from the grid onto the rail when a card
 * opens, and flies back onto the grid (turning into an X) when the menu opens.
 *
 *  docked → sits on the left rail (hamburger)
 *  !docked → sits on `target` (the grid tile rect) as an X
 */
const Icons = {
  logo: <LogoMark className="h-[42%] w-auto text-white" />,
  menu: (
    <svg viewBox="0 0 24 24" className="h-[38%] w-auto" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  ),
  close: (
    <svg viewBox="0 0 24 24" className="h-[38%] w-auto" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round">
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  ),
}

export default function RailTile({ docked, icon, from, target, onClick }) {
  const { w, h } = useViewport()
  const size = railSize(w)
  const rail = { left: 0, top: h / 2 - size / 2, width: size, height: size }
  const to = docked || !target ? rail : target

  return (
    <motion.button
      aria-label={icon === 'close' ? 'Close menu' : 'Open menu'}
      onClick={onClick}
      className="fixed z-[60] flex items-center justify-center bg-brand"
      initial={from ?? rail}
      animate={to}
      transition={{ duration: 0.95, ease: EASE }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={icon}
          className="flex h-full w-full items-center justify-center"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.18 }}
        >
          {Icons[icon]}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}
