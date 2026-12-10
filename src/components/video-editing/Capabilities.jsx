import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { EASE_OUT } from '../../lib/layout'
import { CAPABILITIES, CAPABILITIES_INTRO as I } from '../../data/videoEditingContent'
import Guides from './Guides'
import SmartImg from './SmartImg'

/*
 * Capabilities on a bezier wave. Node x / y / place come from src/data/videoEditingContent.js (1000 x 260 grid).
 * The wave draws itself; the active node (hover / click, otherwise it cycles) shows its description.
 */
const W = 1000
const H = 260

function curve(pts) {
  let d = `M${pts[0][0]} ${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] ?? p2
    d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`
  }
  return d
}

export default function Capabilities() {
  const [a, setA] = useState(0)
  const [hold, setHold] = useState(false)
  useEffect(() => {
    if (hold) return
    const t = setInterval(() => setA((x) => (x + 1) % CAPABILITIES.length), 3200)
    return () => clearInterval(t)
  }, [hold])
  const pts = [[0, 150], ...CAPABILITIES.map((c) => [c.x, c.y]), [W, 110]]

  return (
    <section className="relative z-10 overflow-hidden bg-white py-[12vh]">
      <Guides panel={false} />
      <div className="relative z-[1] mx-[9.2vw] max-md:ml-[calc(44px+5vw)] max-md:mr-[5vw]">
        <div className="grid grid-cols-[1.4fr_1fr] items-end gap-x-[4vw] max-md:block">
          <div>
            <motion.span className="mb-4 block text-[clamp(10px,0.8vw,13px)] font-semibold text-brand" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
              {I.eyebrow}
            </motion.span>
            <motion.h2 className="font-extrabold leading-[1] tracking-[-0.025em] text-ink" style={{ fontSize: 'clamp(32px,4.6vw,86px)' }} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-12%' }} transition={{ duration: 0.9, ease: EASE_OUT }}>
              {I.title} <span className="text-brand">{I.highlight}</span>
            </motion.h2>
            <p className="mt-5 max-w-[30vw] text-[clamp(12px,1vw,16px)] leading-[1.5] text-[#6b6862] max-md:max-w-none">{I.text}</p>
          </div>
          <motion.div className="aspect-[9/7] w-[78%] justify-self-end overflow-hidden bg-[#f4f4f4] max-md:mt-8 max-md:w-full" initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE_OUT }}>
            <SmartImg src={I.image.src} alt={I.image.alt} className="h-full w-full" position="center" />
          </motion.div>
        </div>

        <div className="relative mt-[8vh] w-full" style={{ aspectRatio: `${W} / ${H}` }} onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" fill="none" overflow="visible">
            <motion.path d={curve(pts)} stroke="#1b1819" strokeWidth="1.4" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, margin: '-20%' }} transition={{ duration: 2.2, ease: 'easeInOut' }} />
          </svg>
          {CAPABILITIES.map((c, i) => (
            <motion.button key={c.name} type="button" onClick={() => setA(i)} onPointerEnter={() => setA(i)} className="absolute" style={{ left: `${(c.x / W) * 100}%`, top: `${(c.y / H) * 100}%` }} initial={{ opacity: 0, scale: 0.4 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: '-20%' }} transition={{ delay: 0.5 + i * 0.28, duration: 0.6, ease: EASE_OUT }}>
              <span className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-[3px] border-[1.5px] border-brand transition-all duration-300 ${a === i ? 'h-[clamp(12px,1.2vw,18px)] w-[clamp(12px,1.2vw,18px)] bg-brand' : 'h-[clamp(9px,0.9vw,14px)] w-[clamp(9px,0.9vw,14px)] bg-white'}`} />
              <span className={`absolute left-0 -translate-x-1/2 whitespace-nowrap text-[clamp(9px,1vw,17px)] font-bold transition-colors ${a === i ? 'text-brand' : 'text-ink'} ${c.place === 'above' ? 'bottom-[clamp(14px,1.5vw,24px)]' : 'top-[clamp(14px,1.5vw,24px)]'}`}>{c.name}</span>
            </motion.button>
          ))}
        </div>
        <div className="mt-[4vh] min-h-[7vh]">
          <AnimatePresence mode="wait">
            <motion.p key={a} className="max-w-[44vw] text-[clamp(13px,1.2vw,20px)] leading-[1.45] text-[#4a4743] max-md:max-w-none" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: EASE_OUT }}>
              {CAPABILITIES[a].text}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
