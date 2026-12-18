import { motion } from 'framer-motion'
import { EASE_OUT, pageTitleMetrics, railSize } from '../../lib/layout'
import { useViewport } from '../../hooks/useViewport'
import Doodles from './Doodles'
import DrawingPad from './DrawingPad'
import GridLines from './GridLines'

/* Dark hero. The title sits exactly where CardExpand's title ends (same numbers → seamless hand-off). */
export default function Hero({ title, handoff }) {
  const { w, h } = useViewport()
  const t = pageTitleMetrics(w, h)
  const rail = railSize(w)

  return (
    <section data-cursor-theme="dark" className="relative bg-ink" style={{ height: '102vh' }}>
      <GridLines theme="dark" delay={0.55} v={[rail, '16.4vw', '63vw']} h={['45.6vh', '58vh', '82vh']} />

      <motion.h1
        className="absolute z-10 select-none whitespace-nowrap font-bold leading-none tracking-[-0.02em] text-white"
        style={{ left: t.left, top: t.centerY, fontSize: t.fontSize, y: '-50%' }}
        initial={handoff ? false : { opacity: 0, filter: 'blur(8px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ delay: 0.15, duration: 0.8, ease: EASE_OUT }}
      >
        {title}
      </motion.h1>

      <Doodles mobile={w < 768} />
      <DrawingPad />
    </section>
  )
}
