import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion'
import { EASE_OUT } from '../../lib/layout'
import { useViewport } from '../../hooks/useViewport'
import { ABOUT_SERVICES as S } from '../../data/aboutContent'

/*
 * About – section 2 (reference: giant headline + a row of project squares).
 * Pinned: scrolling slides the huge headline one way and the 6 service cards the other way (a little skew while you scroll fast).
 * Cards: image (public/about/services/*.jpg), label chip, hover = zoom + tag + arrow, click = opens that service page.
 * Everything is in src/data/aboutContent.js → ABOUT_SERVICES.   SCROLL = scroll length in vh.
 */
const SCROLL = 320
const N = S.items.length
const FONT = { fontFamily: 'Anton, "Bebas Neue", Impact, "Arial Narrow", sans-serif' }

function Card({ it, size, i }) {
  const [failed, setFailed] = useState(false)
  return (
    <Link to={it.to} aria-label={`${it.title} – ${it.tag}`} className="group relative block shrink-0 overflow-hidden outline-none" style={{ width: size, height: size, background: it.color }}>
      {!failed && <img src={it.img} alt={it.title} loading="lazy" draggable={false} onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]" />}
      {failed && (
        <>
          <span className="absolute -bottom-[6%] -right-[2%] select-none leading-none text-black/20 transition-transform duration-700 group-hover:-translate-y-2 group-hover:scale-105" style={{ ...FONT, fontSize: size * 0.82 }}>
            {it.n}
          </span>
          <span className="absolute left-3 top-3 font-mono text-[10px] text-black/45 max-md:hidden">{`public${it.img}`}</span>
        </>
      )}
      {/* dark veil on hover */}
      <span className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/35" />
      {/* label chip */}
      <span className="absolute bottom-3 left-3 bg-white px-2.5 py-1.5 font-mono text-[clamp(8px,0.72vw,11px)] font-bold uppercase leading-none tracking-wide text-black max-md:bottom-2 max-md:left-2">
        {it.n} · {it.title}
      </span>
      {/* tag + arrow on hover */}
      <span className="pointer-events-none absolute inset-x-3 bottom-[3.1rem] translate-y-3 font-mono text-[clamp(9px,0.8vw,12px)] font-bold leading-tight text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 max-md:hidden">{it.tag}</span>
      <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white text-[15px] font-bold text-black opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100 max-md:hidden" aria-hidden>
        ↗
      </span>
    </Link>
  )
}

export default function Services() {
  const ref = useRef(null)
  const { w } = useViewport()
  const railOffset = w < 768 ? 44 + w * 0.04 : 64 + w * 0.03
  const size = w < 768 ? w * 0.58 : Math.max(200, Math.min(430, w * 0.24))
  const { scrollYProgress, scrollY } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 })

  /* headline moves right (two copies = endless), cards move left */
  const hx = useTransform(p, [0, 1], ['-50%', '0%'])
  const startX = w * 0.2
  const endX = w - N * size - w * 0.06
  const cx = useTransform(p, [0, 1], [startX, endX])

  /* skew a bit while the page scrolls fast */
  const vel = useVelocity(scrollY)
  const velS = useSpring(vel, { stiffness: 300, damping: 50 })
  const skewH = useTransform(velS, [-2500, 0, 2500], [7, 0, -7])
  const skewC = useTransform(velS, [-2500, 0, 2500], [3, 0, -3])

  /* which card is in the middle */
  const [active, setActive] = useState(0)
  useMotionValueEvent(cx, 'change', (x) => {
    const i = Math.max(0, Math.min(N - 1, Math.floor((w * 0.5 - x) / size)))
    setActive((a) => (a === i ? a : i))
  })
  const cur = S.items[active]
  const bar = useTransform(p, (v) => `${Math.round(v * 100)}%`)

  const text = `${S.marquee} `.repeat(4)

  return (
    <section ref={ref} data-cursor-theme="dark" className="relative z-10 bg-black" style={{ height: `${100 + SCROLL}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* giant headline */}
        <motion.div className="absolute top-[4vh] z-[1] flex w-max select-none whitespace-nowrap uppercase text-white will-change-transform" style={{ ...FONT, left: railOffset, x: hx, skewX: skewH, fontSize: 'min(27vh, 25vw)', lineHeight: 0.92, letterSpacing: '-0.005em' }} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 1.1, ease: EASE_OUT }}>
          <span aria-hidden>{text}</span>
          <span aria-hidden>{text}</span>
          <span className="sr-only">{S.marquee.replace(/\+/g, '·')}</span>
        </motion.div>

        {/* cards */}
        <motion.div className="absolute left-0 top-[28vh] z-[2] flex will-change-transform max-md:top-[30vh]" style={{ x: cx, skewX: skewC }} initial={{ opacity: 0, y: '40vh' }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 1.2, ease: EASE_OUT, delay: 0.1 }}>
          {S.items.map((it, i) => (
            <Card key={it.n} it={it} size={size} i={i} />
          ))}
        </motion.div>

        {/* bottom bar */}
        <div className="absolute inset-x-0 bottom-0 z-[3] flex items-end justify-between px-[calc(64px+3vw)] pb-[5vh] max-md:px-[calc(44px+4vw)]">
          <Link to={S.button.to} className="group inline-flex items-center gap-2 bg-white px-3 py-2.5 font-mono text-[clamp(9px,0.78vw,12px)] font-bold uppercase tracking-wide text-black transition-colors duration-300 hover:bg-[#c7f03a]">
            {S.button.label}
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>

          <div className="hidden min-w-0 flex-1 items-center justify-center gap-4 md:flex">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={cur.n} className="truncate font-mono text-[clamp(9px,0.78vw,12px)] font-bold uppercase tracking-wide text-white/70" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                <span style={{ color: cur.color }}>{cur.n}</span> {cur.title} — {cur.tag}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-3 font-mono text-[clamp(9px,0.78vw,12px)] font-bold uppercase tracking-[0.16em] text-white/45">
            <span className="max-md:hidden">{S.hint}</span>
            <span className="relative block h-[2px] w-16 overflow-hidden rounded-full bg-white/15">
              <motion.span className="absolute inset-y-0 left-0 bg-white" style={{ width: bar }} />
            </span>
            <span className="tabular-nums text-white">{cur.n}/{String(N).padStart(2, '0')}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
