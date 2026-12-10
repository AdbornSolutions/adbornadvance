import { motion } from 'framer-motion'
import { EASE_OUT } from '../../lib/layout'
import { TOOLS } from '../../data/seoContent'
import Guides from './Guides'
import { LABELS } from './content'

/*
 * Tools on a wave. Positions come from src/data/seoContent.js (x, y in a 1000 x 260 grid, label above / below).
 * The wave is a smooth curve through every node; it draws itself when the section scrolls into view.
 */
const W = 1000
const H = 260

function curve(pts) {
  // Catmull-Rom → cubic bezier
  let d = `M${pts[0][0]} ${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] ?? p2
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${p2[0]} ${p2[1]}`
  }
  return d
}

export default function Tools() {
  const mid = H / 2
  const pts = [[0, mid + 40], ...TOOLS.map((t) => [t.x, t.y]), [W, mid - 10]]
  return (
    <section className="relative z-10 overflow-hidden bg-white py-[14vh]">
      <Guides panel={false} />
      <div className="relative z-[1] mx-[9.2vw] max-md:ml-[calc(44px+5vw)] max-md:mr-[5vw]">
        <motion.span className="mb-4 block text-[clamp(10px,0.8vw,13px)] font-semibold text-brand" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          {LABELS.toolsEyebrow}
        </motion.span>
        <motion.h2 className="font-extrabold leading-[1] tracking-[-0.025em] text-ink" style={{ fontSize: 'clamp(34px,5.2vw,96px)' }} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-12%' }} transition={{ duration: 0.9, ease: EASE_OUT }}>
          {LABELS.toolsTitle}
        </motion.h2>
        <p className="mt-5 max-w-[30vw] text-[clamp(12px,1vw,16px)] leading-[1.5] text-[#6b6862] max-md:max-w-none">{LABELS.toolsText}</p>

        <div className="relative mt-[8vh] w-full" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" fill="none" overflow="visible">
            <motion.path d={curve(pts)} stroke="#1b1819" strokeWidth="1.4" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, margin: '-20%' }} transition={{ duration: 2.2, ease: 'easeInOut' }} />
          </svg>
          {TOOLS.map((t, i) => (
            <motion.div key={t.name} className="absolute" style={{ left: `${(t.x / W) * 100}%`, top: `${(t.y / H) * 100}%` }} initial={{ opacity: 0, scale: 0.4 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: '-20%' }} transition={{ delay: 0.5 + i * 0.28, duration: 0.6, ease: EASE_OUT }}>
              <span className="absolute h-[clamp(9px,0.9vw,14px)] w-[clamp(9px,0.9vw,14px)] -translate-x-1/2 -translate-y-1/2 rounded-[3px] border-[1.5px] border-brand bg-white" />
              <span className={`absolute left-0 -translate-x-1/2 whitespace-nowrap text-[clamp(10px,1.1vw,18px)] font-bold text-ink ${t.place === 'above' ? 'bottom-[clamp(12px,1.4vw,22px)]' : 'top-[clamp(12px,1.4vw,22px)]'}`}>{t.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
