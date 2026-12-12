import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { EASE_OUT } from '../../lib/layout'
import { PILLARS, PILLARS_HEAD } from '../../data/metaAdsContent'
import Guides from './Guides'

/*
 * Pinned: "Our results are measurable, profitable, scalable, & transparent".
 * Scrolling moves the highlight from word to word (or click the numbers); text + example card change with it.
 */
const STEP = 70
const Q = ({ flip }) => (
  <svg viewBox="0 0 40 32" className="h-[clamp(8px,0.8vw,12px)] w-auto" style={flip ? { transform: 'rotate(180deg)' } : undefined} fill="currentColor"><path d="M0 32V19C0 8 5 1.500 15 0l2 4.600C11.800 6 9.600 9.400 9.400 13H17v19zM23 32V19C23 8 28 1.500 38 0l2 4.600C34.800 6 32.600 9.400 32.400 13H40v19z" /></svg>
)

export default function Pillars() {
  const ref = useRef(null)
  const n = PILLARS.length
  const [a, setA] = useState(0)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(p, 'change', (v) => setA(Math.min(n - 1, Math.max(0, Math.floor(v * n * 0.999)))))
  const pil = PILLARS[a]

  return (
    <section ref={ref} className="relative z-10 bg-white" style={{ height: `${n * STEP + 30}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden bg-white">
        <Guides />
        <div className="absolute left-[9.2vw] top-[26vh] z-[1] w-[52vw] max-md:left-[calc(44px+5vw)] max-md:w-[80vw]">
          <span className="mb-4 block text-[clamp(9px,0.7vw,11px)] font-semibold text-brand">The Pillars</span>
          <h2 className="font-bold leading-[1.15] tracking-[-0.02em]" style={{ fontSize: 'clamp(24px,2.9vw,54px)' }}>
            <span className="text-ink">{PILLARS_HEAD.lead} </span>
            {PILLARS.map((x, i) => (
              <span key={x.word} className="transition-colors duration-500" style={{ color: i === a ? '#1b1819' : '#a6a39d' }}>
                {x.word}{' '}
                {i === n - 2 && <span className="text-[#a6a39d]">{PILLARS_HEAD.tail} </span>}
              </span>
            ))}
          </h2>
          <div className="mt-[4vh] flex gap-[0.4vw]">
            {PILLARS.map((x, i) => (
              <button
                key={x.word}
                onClick={() => setA(i)}
                aria-label={`${i + 1}: ${x.word}`}
                aria-current={i === a ? 'step' : undefined}
                className="grid h-[clamp(24px,1.9vw,30px)] w-[clamp(24px,1.9vw,30px)] place-items-center rounded-full border text-[clamp(10px,0.8vw,13px)] font-bold transition-colors"
                style={{
                  backgroundColor: i === a ? '#1b1819' : '#fff',
                  borderColor: i === a ? '#1b1819' : '#5f5c58',
                  color: i === a ? '#fff' : '#1b1819',
                }}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <div className="mt-[4vh] h-[16vh]">
            <AnimatePresence mode="wait">
              <motion.p key={a} className="max-w-[26vw] text-[clamp(12px,1.05vw,17px)] leading-[1.5] text-[#6b6862] max-md:max-w-none" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease: EASE_OUT }}>
                {pil.text}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <div className="absolute bottom-[6vh] right-[9vw] z-[1] max-md:right-[4vw]">
          <span className="mb-2 block text-right text-[clamp(8px,0.65vw,10px)] font-semibold text-brand">Example</span>
          <AnimatePresence mode="wait">
            <motion.div key={a} className="flex h-[clamp(130px,17vw,280px)] w-[clamp(150px,17vw,290px)] flex-col justify-between p-[1.1vw] text-ink" style={{ background: pil.color }} initial={{ opacity: 0, y: 40, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.55, ease: EASE_OUT }}>
              <Q />
              <p className="font-bold leading-[1.1] tracking-[-0.01em]" style={{ fontSize: 'clamp(15px,1.9vw,32px)' }}>{pil.example}</p>
              <span className="self-end"><Q flip /></span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
