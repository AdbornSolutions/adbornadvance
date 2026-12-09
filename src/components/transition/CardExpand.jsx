import { motion } from 'framer-motion'
import { EASE, pageTitleMetrics } from '../../lib/layout'
import { useViewport } from '../../hooks/useViewport'

/*
 * Clicked card → full screen.
 * A black rectangle starts exactly on the card, grows to the viewport; its title travels from the
 * card's title position/size to the page's big title position/size (pageTitleMetrics — the same
 * numbers ServicePage uses, so the hand-off is seamless).
 */
export default function CardExpand({ card, rect, titleFrom, onDone }) {
  const { w, h } = useViewport()
  const t = pageTitleMetrics(w, h)

  return (
    <motion.div
      className="fixed z-50 overflow-hidden bg-ink"
      initial={{ left: rect.left, top: rect.top, width: rect.width, height: rect.height }}
      animate={{ left: 0, top: 0, width: w, height: h }}
      transition={{ duration: 0.95, ease: EASE, delay: 0.12 }}
      onAnimationComplete={onDone}
    >
      <motion.span
        className="absolute whitespace-nowrap font-bold leading-none tracking-[-0.02em] text-white"
        initial={{ left: titleFrom.left, top: titleFrom.top, fontSize: titleFrom.fontSize, y: '0%' }}
        animate={{ left: t.left, top: t.centerY, fontSize: t.fontSize, y: '-50%' }}
        transition={{ duration: 0.95, ease: EASE, delay: 0.12 }}
      >
        {card.title}
      </motion.span>
    </motion.div>
  )
}
