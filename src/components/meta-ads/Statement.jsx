import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { META_STATEMENT as S } from '../../data/metaAdsContent'
import Guides from './Guides'

/*
 * White statement, driven by scroll: words (each of the 3 verbs comes with a small icon) appear one by one,
 * then the grey note slides in from the right.  Scroll length SCROLL (vh).
 */
const Icon = ({ kind }) => {
  const c = { target: '#e0452b', cart: '#14573a', chart: '#2f6bff' }[kind]
  return (
    <span className="mr-[0.14em] inline-grid h-[0.78em] w-[0.78em] translate-y-[0.08em] place-items-center rounded-[0.18em]" style={{ background: `${c}1f` }}>
      <svg viewBox="0 0 24 24" className="h-[70%] w-[70%]" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {kind === 'target' && (<><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.5" /><path d="M12 12l7-7" /></>)}
        {kind === 'cart' && (<><path d="M3 4h3l2.5 11h9.500L21 7H7" /><circle cx="10" cy="19.500" r="1.400" /><circle cx="17" cy="19.500" r="1.400" /></>)}
        {kind === 'chart' && (<><path d="M3 20h18" /><path d="M5 16l4.500-5 4 3L20 6" /><path d="M15 6h5v5" /></>)}
      </svg>
    </span>
  )
}

const KINDS = ['target', 'cart', 'chart']
const SCROLL = 42

function Word({ children, icon, i, n, progress }) {
  const start = 0.015 + (i / n) * 0.38
  const end = start + 0.105
  const opacity = useTransform(progress, [start, end], [0, 1])
  const y = useTransform(progress, [start, end], [20, 0])
  const blur = useTransform(progress, [start, end], ['blur(5px)', 'blur(0px)'])
  return (
    <motion.span className="mr-[0.26em] inline-block" style={{ opacity, y, filter: blur }}>
      {icon && <Icon kind={icon} />}
      {children}
    </motion.span>
  )
}

export default function Statement() {
  const ref = useRef(null)
  const { scrollYProgress: progress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const lead = S.lead.split(' ')
  const verbs = S.words.flatMap((w, k) => {
    const parts = w.split(' ')
    return parts.map((t, j) => ({ t, icon: j === parts.length - 1 ? KINDS[k] : null }))
  })
  const tail = S.tail.split(' ')
  const all = [...lead.map((t) => ({ t })), ...verbs, ...tail.map((t) => ({ t }))]
  const noteX = useTransform(progress, [0.42, 0.58], ['110%', '0%'])
  const noteOpacity = useTransform(progress, [0.4, 0.52], [0, 1])
  return (
    <section ref={ref} className="relative z-10 bg-white" style={{ height: `calc(100vh + ${SCROLL}vh)` }}>
      <div className="sticky top-0 h-screen overflow-hidden bg-white">
        <Guides panel={false} />
        <motion.div className="absolute left-[9.2vw] top-[20vh] z-[1] max-w-[62vw] max-md:left-[calc(44px+6vw)] max-md:right-[6vw] max-md:top-[18vh] max-md:max-w-none" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          <h2 className="font-bold leading-[1.08] tracking-[-0.035em] text-ink" style={{ fontSize: 'clamp(30px,4.3vw,80px)' }}>
            {all.map((w, i) => (
              <Word key={i} i={i} n={all.length} progress={progress} icon={w.icon}>
                {w.t}
              </Word>
            ))}
          </h2>
        </motion.div>
        <motion.div className="absolute bottom-[10vh] right-[9vw] z-[1] w-[26vw] rounded-2xl border border-[#e8e5e0] border-l-4 border-l-brand bg-[#f7f6f3] p-[clamp(18px,2vw,30px)] shadow-[0_20px_55px_rgba(20,30,50,0.08)] max-md:bottom-[8vh] max-md:right-[6vw] max-md:w-[72vw]" style={{ x: noteX, opacity: noteOpacity }}>
          <p className="m-0 font-bold leading-[1.1] tracking-[-0.02em] text-ink" style={{ fontSize: 'clamp(20px,2.4vw,44px)' }}>{S.note}</p>
        </motion.div>
      </div>
    </section>
  )
}
