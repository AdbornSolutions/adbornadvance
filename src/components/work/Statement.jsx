import { useRef } from 'react'
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { useState } from 'react'
import { WORK_STATEMENT } from '../../data/workContent'

/*
 * Pinned statement (reference: "A diverse ■ and unexpected color palette…").
 * Words are outlined; scrolling fills them in one by one. The page colour changes in 4 steps while you scroll
 * (THEMES below: background, fill colour, little-square colour).  Scroll length SCROLL (vh).
 */
const SCROLL = 340
const THEMES = [
  { bg: '#f5f4f2', fg: '#1b1819', sq: '#14573a', dot: '#b8ee22' },
  { bg: '#04200f', fg: '#b8ee22', sq: '#b8ee22', dot: '#14573a' },
  { bg: '#2a1100', fg: '#f48c1e', sq: '#f48c1e', dot: '#2a1100' },
  { bg: '#26072f', fg: '#c7a8ec', sq: '#c7a8ec', dot: '#6b2a86' },
]

function Sq({ t }) {
  return (
    <span className="mx-[0.12em] inline-grid h-[0.82em] w-[0.82em] translate-y-[0.1em] place-items-center rounded-[0.16em] transition-colors duration-700" style={{ background: t.sq }}>
      <span className="h-[44%] w-[44%] rounded-[0.1em] transition-colors duration-700" style={{ background: t.dot }} />
    </span>
  )
}

function Word({ text, i, n, p, t }) {
  const a = 0.06 + (i / n) * 0.8
  const fill = useTransform(p, [a, a + 0.07], [0, 1])
  const op = useMotionValue(0)
  useMotionValueEvent(fill, 'change', (v) => op.set(v))
  return (
    <span className="relative mr-[0.26em] inline-block">
      <span className="transition-[color,-webkit-text-stroke-color] duration-700" style={{ color: 'transparent', WebkitTextStroke: `1px ${t.fg}`, opacity: 0.55 }}>{text}</span>
      <motion.span className="absolute inset-0 transition-colors duration-700" style={{ color: t.fg, opacity: op }}>{text}</motion.span>
    </span>
  )
}

export default function Statement() {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [k, setK] = useState(0)
  useMotionValueEvent(p, 'change', (v) => setK(Math.min(THEMES.length - 1, Math.max(0, Math.floor(v * THEMES.length * 0.999)))))
  const t = THEMES[k]

  // flatten: each text part → words; icon after the last word of an icon part
  const items = []
  WORK_STATEMENT.parts.forEach(([text, icon]) => {
    const ws = text.split(' ')
    ws.forEach((w, j) => items.push({ w, icon: icon && j === ws.length - 1 }))
  })

  return (
    <section ref={ref} className="relative z-10" style={{ height: `${100 + SCROLL}vh`, background: t.bg, transition: 'background-color 0.7s' }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <h2 className="mx-[9.2vw] max-w-[52vw] font-bold leading-[1.1] tracking-[-0.02em] max-md:ml-[calc(44px+6vw)] max-md:mr-[5vw] max-md:max-w-none" style={{ fontSize: 'clamp(28px,4.2vw,78px)' }}>
          {items.map((x, i) => (
            <span key={i}>
              <Word text={x.w} i={i} n={items.length} p={p} t={t} />
              {x.icon && <Sq t={t} />}
            </span>
          ))}
        </h2>
      </div>
    </section>
  )
}
