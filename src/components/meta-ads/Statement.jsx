import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { META_STATEMENT as S } from '../../data/metaAdsContent'
import Guides from './Guides'

/*
 * White statement, driven by scroll: words (each of the 3 verbs comes with a small icon) appear one by one,
 * then the grey note slides in from the right.  Scroll length SCROLL (vh).
 */
const SCROLL = 150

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

function Word({ children, i, n, p, icon }) {
  const a = 0.04 + (i / n) * 0.5
  const b = a + 0.12
  const opacity = useTransform(p, [a, b], [0, 1])
  const y = useTransform(p, [a, b], [24, 0])
  const filter = useTransform(p, [a, b], ['blur(6px)', 'blur(0px)'])
  return (
    <motion.span className="mr-[0.26em] inline-block" style={{ opacity, y, filter }}>
      {icon && <Icon kind={icon} />}
      {children}
    </motion.span>
  )
}

export default function Statement() {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const lead = S.lead.split(' ')
  const verbs = S.words.flatMap((w, k) => {
    const parts = w.split(' ')
    return parts.map((t, j) => ({ t, icon: j === parts.length - 1 ? KINDS[k] : null }))
  })
  const tail = S.tail.split(' ')
  const all = [...lead.map((t) => ({ t })), ...verbs, ...tail.map((t) => ({ t }))]
  const noteX = useTransform(p, [0.62, 0.85], ['110%', '0%'])
  const noteO = useTransform(p, [0.62, 0.8], [0, 1])

  return (
    <section ref={ref} className="relative z-10 bg-white" style={{ height: `${100 + SCROLL}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden bg-white">
        <Guides panel={false} />
        <div className="absolute left-[9.2vw] top-[24vh] z-[1] max-w-[56vw] max-md:left-[calc(44px+6vw)] max-md:max-w-[80vw]">
          <h2 className="font-bold leading-[1.12] tracking-[-0.03em] text-ink" style={{ fontSize: 'clamp(28px,4.3vw,80px)' }}>
            {all.map((w, i) => (
              <Word key={i} i={i} n={all.length} p={p} icon={w.icon}>
                {w.t}
              </Word>
            ))}
          </h2>
        </div>
        <motion.div className="absolute bottom-[12vh] right-[9vw] z-[1] w-[26vw] bg-[#f4f2ef] p-[1.6vw] max-md:right-[4vw] max-md:w-[60vw] max-md:p-5" style={{ x: noteX, opacity: noteO }}>
          <p className="font-bold leading-[1.1] tracking-[-0.02em] text-ink" style={{ fontSize: 'clamp(20px,2.4vw,44px)' }}>{S.note}</p>
        </motion.div>
      </div>
    </section>
  )
}
