import { useRef, useState } from 'react'
import { motion, useInView, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { EASE_OUT } from '../../lib/layout'
import { useViewport } from '../../hooks/useViewport'
import { ABOUT_REVIEWS as R } from '../../data/aboutContent'

/*
 * About – client reviews. Lime section, pinned: scrolling flips through a stack of black review cards
 * (the front card flies up and away, the next one comes forward). Huge client names slide in the background,
 * the stack tilts with the mouse, arrows / numbers jump to a review, ← → keys also work.
 * Text + avatars: src/data/aboutContent.js → ABOUT_REVIEWS.   STEP = scroll length per review (vh).
 */
const STEP = 55
const LIME = '#c7f03a'
const INK = '#0b0b0b'
const FONT = { fontFamily: 'Anton, "Bebas Neue", Impact, "Arial Narrow", sans-serif' }
const N = R.items.length
const initials = (n) => n.split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

function Avatar({ it }) {
  const [failed, setFailed] = useState(!it.img)
  return (
    <span className="relative grid h-[clamp(40px,3.4vw,56px)] w-[clamp(40px,3.4vw,56px)] shrink-0 place-items-center overflow-hidden rounded-full text-[clamp(13px,1.1vw,18px)] font-bold text-black" style={{ background: LIME, boxShadow: `0 0 0 2px ${INK}, 0 0 0 4px ${LIME}` }}>
      {!failed ? <img src={it.img} alt={it.name} loading="lazy" draggable={false} onError={() => setFailed(true)} className="h-full w-full object-cover" /> : initials(it.name)}
    </span>
  )
}

function Card({ it, i, pos }) {
  const d = useTransform(pos, (v) => i - v)
  const x = useTransform(d, (v) => (v >= 0 ? v * 26 : v * 70))
  const y = useTransform(d, (v) => (v >= 0 ? v * 34 : v * 150))
  const rotate = useTransform(d, (v) => (v >= 0 ? v * 1.8 : v * 6))
  const scale = useTransform(d, (v) => (v >= 0 ? 1 - v * 0.055 : 1 + v * 0.04))
  const opacity = useTransform(d, (v) => (v < 0 ? Math.max(0, 1 + v * 2.2) : v <= 2.4 ? 1 : Math.max(0, 1 - (v - 2.4) * 1.6)))
  const bg = useTransform(d, [-1, 0, 1, 2], ['#0b0b0b', '#0b0b0b', '#1c1c1c', '#2b2b2b'])
  const z = useTransform(d, (v) => Math.round(100 - v * 10))
  const events = useTransform(d, (v) => (Math.abs(v) < 0.5 ? 'auto' : 'none'))
  const content = useTransform(d, (v) => (v <= 0.2 ? 1 : Math.max(0, 1 - (v - 0.2) * 2.5)))
  return (
    <motion.article className="absolute inset-0 origin-bottom-left overflow-hidden p-[clamp(20px,2.4vw,40px)] text-white shadow-[0_30px_60px_-24px_rgba(0,0,0,0.55)]" style={{ x, y, rotate, scale, opacity, zIndex: z, backgroundColor: bg, pointerEvents: events }}>
      <motion.div className="flex h-full flex-col justify-between" style={{ opacity: content }}>
      <span className="pointer-events-none absolute -right-2 -top-[0.12em] select-none leading-none" style={{ ...FONT, fontSize: 'clamp(110px,12vw,210px)', color: LIME, opacity: 0.9 }} aria-hidden>
        ”
      </span>
      <div className="relative">
        <span className="inline-block px-2.5 py-1.5 font-mono text-[clamp(8px,0.7vw,11px)] font-bold uppercase leading-none tracking-wide text-black" style={{ background: LIME }}>
          {it.tag}
        </span>
        <p className="mt-[clamp(14px,1.8vw,28px)] max-w-[92%] text-[clamp(16px,1.65vw,27px)] font-medium leading-[1.22] text-white">{it.lead}</p>
        <p className="mt-[clamp(10px,1.2vw,18px)] text-[clamp(12px,0.98vw,16px)] leading-relaxed text-white/60">{it.text}</p>
      </div>
      <div className="relative mt-5 flex items-center gap-4 border-t border-white/15 pt-[clamp(12px,1.3vw,20px)]">
        <Avatar it={it} />
        <div className="min-w-0">
          <p className="truncate text-[clamp(13px,1.1vw,18px)] font-semibold text-white">{it.name}</p>
          {it.role && <p className="truncate font-mono text-[clamp(9px,0.75vw,12px)] uppercase tracking-wide text-white/50">{it.role}</p>}
        </div>
      </div>
      </motion.div>
    </motion.article>
  )
}

export default function Reviews() {
  const ref = useRef(null)
  const { w } = useViewport()
  const mobile = w < 768
  const inView = useInView(ref, { once: true, amount: 'some' })
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const lin = useTransform(p, [0.05, 0.95], [0, N - 1], { clamp: true })
  /* each review rests for a while; the flip happens in the middle part of every step */
  const raw = useTransform(lin, (v) => {
    const f = Math.min(N - 1, Math.floor(v))
    const s = Math.max(0, Math.min(1, (v - f - 0.3) / 0.4))
    return Math.min(N - 1, f + s * s * (3 - 2 * s))
  })
  const pos = useSpring(raw, { stiffness: 120, damping: 24, mass: 0.45 })

  const [active, setActive] = useState(0)
  useMotionValueEvent(raw, 'change', (v) => {
    const r = Math.round(v)
    setActive((a) => (a === r ? a : r))
  })
  const bar = useTransform(pos, (v) => `${(v / (N - 1)) * 100}%`)
  const bgX = useTransform(pos, [0, N - 1], ['0%', '-50%'])

  /* mouse tilt for the stack */
  const tx = useSpring(0, { stiffness: 140, damping: 18 })
  const ty = useSpring(0, { stiffness: 140, damping: 18 })
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    ty.set(((e.clientX - r.left) / r.width - 0.5) * 8)
    tx.set(-((e.clientY - r.top) / r.height - 0.5) * 8)
  }
  const onLeave = () => (tx.set(0), ty.set(0))

  const jump = (i) => {
    // (each review sits in the first half of its step, so jumping lands exactly on it)
    const el = ref.current
    if (!el) return
    const i2 = Math.max(0, Math.min(N - 1, i))
    const top = el.getBoundingClientRect().top + window.scrollY
    const max = el.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + max * (0.05 + (i2 / (N - 1)) * 0.9 + 0.012), behavior: 'smooth' })
  }
  const onKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') (e.preventDefault(), jump(active + 1))
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') (e.preventDefault(), jump(active - 1))
  }

  const names = R.items.map((it) => it.company || it.name).join('  ✦  ').toUpperCase()

  return (
    <section ref={ref} data-cursor-theme="light" className="relative z-10" style={{ height: `${100 + N * STEP}vh`, background: LIME }}>
      <div className="sticky top-0 h-screen overflow-hidden" tabIndex={0} onKeyDown={onKey} aria-label="Client reviews">
        {/* giant names sliding in the background */}
        <motion.div className="pointer-events-none absolute left-0 top-1/2 flex w-max -translate-y-1/2 select-none whitespace-nowrap uppercase will-change-transform" style={{ ...FONT, x: bgX, fontSize: 'min(34vh, 26vw)', lineHeight: 1, color: 'rgba(0,0,0,0.07)' }} aria-hidden>
          <span>{names}  ✦  </span>
          <span>{names}  ✦  </span>
        </motion.div>

        {/* left: heading + controls */}
        <div className="absolute left-[calc(64px+3vw)] top-1/2 z-[2] w-[34vw] -translate-y-1/2 max-md:left-[calc(44px+4vw)] max-md:top-[7vh] max-md:w-[calc(100vw-44px-8vw)] max-md:translate-y-0">
          <motion.p className="font-mono text-[clamp(10px,0.85vw,13px)] font-bold tracking-wide text-black/60" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE_OUT }}>
            {R.label}
          </motion.p>
          <h2 className="mt-3 uppercase leading-[0.92] text-black" style={{ ...FONT, fontSize: mobile ? 'clamp(40px,13vw,64px)' : 'clamp(56px,6.6vw,124px)' }}>
            {R.heading.map((l, k) => (
              <span key={k} className="block overflow-hidden pb-[0.04em]">
                <motion.span className="block" initial={{ y: '105%' }} animate={{ y: inView ? 0 : '105%' }} transition={{ duration: 1, ease: EASE_OUT, delay: 0.08 + k * 0.12 }}>
                  {l}
                </motion.span>
              </span>
            ))}
          </h2>

          <div className="mt-[clamp(20px,3vw,48px)] flex items-center gap-4 max-md:hidden">
            <button type="button" onClick={() => jump(active - 1)} aria-label="Previous review" className="grid h-12 w-12 place-items-center bg-black text-[18px] text-[#c7f03a] outline-none transition-transform duration-300 hover:-translate-x-1 focus-visible:ring-2 focus-visible:ring-black disabled:opacity-30" disabled={active === 0}>
              ←
            </button>
            <button type="button" onClick={() => jump(active + 1)} aria-label="Next review" className="grid h-12 w-12 place-items-center bg-black text-[18px] text-[#c7f03a] outline-none transition-transform duration-300 hover:translate-x-1 focus-visible:ring-2 focus-visible:ring-black disabled:opacity-30" disabled={active === N - 1}>
              →
            </button>
            <p className="font-mono text-[clamp(11px,0.9vw,14px)] font-bold tabular-nums text-black">
              {String(active + 1).padStart(2, '0')} <span className="text-black/40">/ {String(N).padStart(2, '0')}</span>
            </p>
          </div>
          <div className="mt-5 flex items-center gap-3 max-md:hidden">
            <span className="relative block h-[2px] w-[min(16rem,60%)] overflow-hidden bg-black/15">
              <motion.span className="absolute inset-y-0 left-0 bg-black" style={{ width: bar }} />
            </span>
            <span className="font-mono text-[clamp(9px,0.75vw,12px)] font-bold uppercase tracking-[0.14em] text-black/50">{R.hint}</span>
          </div>
        </div>

        {/* stack */}
        <div className="absolute right-[6vw] top-1/2 z-[3] w-[clamp(320px,44vw,680px)] -translate-y-1/2 [perspective:1000px] max-md:left-[calc(44px+4vw)] max-md:right-[4vw] max-md:top-[26vh] max-md:w-auto max-md:translate-y-0" style={{ height: mobile ? '58vh' : 'min(64vh, 530px)' }} onPointerMove={onMove} onPointerLeave={onLeave}>
          <motion.div className="relative h-full w-full" style={{ rotateX: tx, rotateY: ty, transformPerspective: 1000 }}>
            {R.items.map((it, i) => (
              <Card key={it.name + i} it={it} i={i} pos={pos} />
            ))}
          </motion.div>
        </div>

        {/* mobile: dots */}
        <div className="absolute inset-x-0 bottom-[3.5vh] z-[4] flex justify-center gap-2 md:hidden">
          {R.items.map((it, i) => (
            <button key={i} type="button" onClick={() => jump(i)} aria-label={`Review ${i + 1}`} className="h-[6px] rounded-full bg-black transition-all duration-300" style={{ width: i === active ? 26 : 8, opacity: i === active ? 1 : 0.3 }} />
          ))}
        </div>
      </div>
    </section>
  )
}
