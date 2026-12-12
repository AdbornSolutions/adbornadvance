import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { EASE_OUT } from '../../lib/layout'
import { useViewport } from '../../hooks/useViewport'
import { ABOUT_PROCESS as P } from '../../data/aboutContent'
import { DESKTOP, MOBILE, smoothPath } from './processLayout'
import GridLines from '../graphic/GridLines'

/*
 * About – "The Way" (reference: winding dotted path + glowing head that draws a trail while you scroll).
 * White background. A dotted guide path winds down the page; the head (lime glow, dark centre) follows your scroll and leaves a
 * short dark trail. Each step dims until the head reaches it, then its dot fills and the text lights up.
 * Text: src/data/aboutContent.js → ABOUT_PROCESS.   Path shape: ./processLayout.js
 */
const FONT = { fontFamily: 'Anton, "Bebas Neue", Impact, "Arial Narrow", sans-serif' }
const INK = '#0b0b0b'
const LIME = '#f59f1f'
const clamp01 = (v) => Math.max(0, Math.min(1, v))

function Step({ node, step, len, headLen, L, mobile }) {
  const [x, y] = L.pts[node.at]
  const k = useTransform(headLen, (v) => clamp01((v - (len - 150)) / 150))
  const on = useTransform(headLen, (v) => (v >= len - 8 ? 1 : 0))
  const opacity = useTransform(k, [0, 1], [0.26, 1])
  const ty = useTransform(k, [0, 1], [16, 0])
  const blur = useTransform(k, (v) => `blur(${(1 - v) * 2.2}px)`)
  const dot = useTransform(on, [0, 1], ['#ffffff', INK])
  const ring = useTransform(k, [0.6, 1], [0, 1])
  const left = node.side === 'r'
  const px = (x / L.vbw) * 100
  const py = (y / L.vbh) * 100
  const size = mobile ? 14 : 18

  return (
    <>
      {/* dot */}
      <motion.span className="absolute z-[2] block rounded-full border-2" style={{ left: `${px}%`, top: `${py}%`, width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2, borderColor: INK, backgroundColor: dot }} />
      <motion.span className="pointer-events-none absolute z-[1] block rounded-full" style={{ left: `${px}%`, top: `${py}%`, width: size * 2.6, height: size * 2.6, marginLeft: -size * 1.3, marginTop: -size * 1.3, background: `${LIME}`, opacity: useTransform(ring, [0, 1], [0, 0.55]), scale: useTransform(ring, [0, 1], [0.4, 1]), filter: 'blur(6px)' }} />
      {/* text */}
      <motion.div className="absolute z-[3]" style={{ [left ? 'left' : 'right']: left ? `calc(${px}% + ${size + 12}px)` : `calc(${100 - px}% + ${size + 12}px)`, top: `${py}%`, width: `${L.textW}%`, textAlign: left ? 'left' : 'right', opacity, y: ty, filter: blur, translateY: '-52%' }}>
        <p className="font-mono text-[clamp(10px,0.8vw,13px)] font-bold tabular-nums text-black/45">{step.n}</p>
        <h3 className="mt-[0.2em] uppercase leading-[0.95] text-[#0b0b0b]" style={{ ...FONT, fontSize: 'clamp(34px,4.6vw,82px)' }}>
          {step.title}
        </h3>
        <p className={`mt-[0.7em] text-[clamp(12px,1.05vw,17px)] leading-snug text-black/60 ${left ? '' : 'ml-auto'} max-w-[26rem]`}>{step.text}</p>
        <span className="mt-3 inline-block rounded-full border border-black/20 px-2.5 py-1 font-mono text-[clamp(9px,0.72vw,12px)] font-bold uppercase tracking-wide text-black/70">{step.time}</span>
      </motion.div>
    </>
  )
}

export default function Process() {
  const { w, h } = useViewport()
  const mobile = w < 768
  const L = mobile ? MOBILE : DESKTOP
  const d = useMemo(() => smoothPath(L.pts), [L])

  const sec = useRef(null)
  const path = useRef(null)
  const head = useRef(null)
  const halo = useRef(null)
  const tailA = useRef(null)
  const tailB = useRef(null)
  const geo = useRef({ top: 0, H: 1, total: 1, vh: 1, L })
  const [lens, setLens] = useState(null)

  /* path length + where each step sits along it */
  useLayoutEffect(() => {
    const p = path.current
    if (!p) return
    const total = p.getTotalLength()
    const N = 1400
    const samples = Array.from({ length: N + 1 }, (_, k) => p.getPointAtLength((total * k) / N))
    let from = 0
    const nodes = L.nodes.map((n) => {
      const [nx, ny] = L.pts[n.at]
      let best = from
      let bd = Infinity
      for (let k = from; k <= N; k++) {
        const dd = (samples[k].x - nx) ** 2 + (samples[k].y - ny) ** 2
        if (dd < bd) ((bd = dd), (best = k))
      }
      from = best
      return (total * best) / N
    })
    geo.current.total = total
    geo.current.L = L
    setLens({ total, nodes })
  }, [L, d])

  /* section position (re-measured on resize / layout changes) */
  useEffect(() => {
    const el = sec.current
    if (!el) return undefined
    const measure = () => {
      const r = el.getBoundingClientRect()
      geo.current.top = r.top + window.scrollY
      geo.current.H = r.height
      geo.current.vh = window.innerHeight
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    ro.observe(document.body)
    window.addEventListener('load', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('load', measure)
    }
  }, [L, w, h])

  /* scroll → length along the path (head sits ~55% down the screen) */
  const { scrollY } = useScroll()
  const tRaw = useTransform(scrollY, (y) => {
    const g = geo.current
    const ys = (g.L.pts[0][1] / g.L.vbh) * g.H
    const ye = (g.L.pts[g.L.pts.length - 1][1] / g.L.vbh) * g.H
    return clamp01((y + g.vh * 0.55 - g.top - ys) / (ye - ys))
  })
  const t = useSpring(tRaw, { stiffness: 120, damping: 28, mass: 0.4 })
  const headLen = useTransform(t, (v) => v * geo.current.total)

  const paint = (len) => {
    const p = path.current
    if (!p) return
    const total = geo.current.total
    const pt = p.getPointAtLength(len)
    head.current?.setAttribute('cx', pt.x)
    head.current?.setAttribute('cy', pt.y)
    halo.current?.setAttribute('cx', pt.x)
    halo.current?.setAttribute('cy', pt.y)
    // Reveal the complete trail from the path's start to the moving head.
    // A fixed dash length made only a short segment follow the head.
    const revealed = Math.max(0, Math.min(len, total))
    const dash = `${revealed} ${Math.max(total, 1)}`
    tailA.current?.setAttribute('stroke-dasharray', dash)
    tailB.current?.setAttribute('stroke-dasharray', dash)
    tailA.current?.setAttribute('stroke-dashoffset', 0)
    tailB.current?.setAttribute('stroke-dashoffset', 0)
  }
  useMotionValueEvent(headLen, 'change', paint)
  useLayoutEffect(() => {
    if (lens) paint(headLen.get())
  }, [lens]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section ref={sec} data-cursor-theme="light" className="relative z-10 w-full bg-white text-black" style={{ aspectRatio: `${L.vbw} / ${L.vbh}` }}>
      <GridLines theme="light" v={[64, '9.2vw', '16.4vw', '50.4vw', '83.8vw', '91vw']} h={['12vh', '37vh', '50vh', '88vh']} />
      {/* heading */}
      <div className="absolute left-[calc(64px+3vw)] top-[clamp(36px,5.5vw,96px)] z-[3] max-md:left-[calc(44px+4vw)]">
        <motion.p className="font-mono text-[clamp(10px,0.85vw,13px)] font-bold tracking-wide text-black/50" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE_OUT }}>
          {P.label}
        </motion.p>
        <h2 className="mt-3 overflow-hidden pb-[0.05em] uppercase leading-[0.95] text-[#0b0b0b]" style={{ ...FONT, fontSize: 'clamp(64px,9.5vw,176px)' }}>
          <motion.span className="block" initial={{ y: '105%' }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE_OUT, delay: 0.08 }}>
            {P.heading}
          </motion.span>
        </h2>
      </div>

      {/* path */}
      <svg viewBox={`0 0 ${L.vbw} ${L.vbh}`} className="absolute inset-0 h-full w-full overflow-visible" fill="none" aria-hidden>
        <defs>
          <filter id="pGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>
        <path ref={path} d={d} stroke="#b9b9b9" strokeWidth={mobile ? 3 : 2.4} strokeDasharray="1 11" strokeLinecap="round" vectorEffect="none" />
        {lens && (
          <>
            <path ref={tailA} d={d} stroke={LIME} strokeWidth={mobile ? 16 : 14} strokeLinecap="round" strokeDasharray={`0 ${lens.total}`} strokeDashoffset="0" opacity="0.65" filter="url(#pGlow)" />
            <path ref={tailB} d={d} stroke={INK} strokeWidth={mobile ? 4.5 : 3.6} strokeLinecap="round" strokeDasharray={`0 ${lens.total}`} strokeDashoffset="0" />
            <circle ref={halo} r={mobile ? 20 : 26} fill={LIME} opacity="0.55" filter="url(#pGlow)" cx={L.pts[0][0]} cy={L.pts[0][1]} />
            <circle ref={head} r={mobile ? 7.5 : 9.5} fill={INK} stroke="#fff" strokeWidth="3" cx={L.pts[0][0]} cy={L.pts[0][1]} />
          </>
        )}
      </svg>

      {/* steps */}
      {lens && P.steps.map((s, i) => <Step key={s.n} node={L.nodes[i]} step={s} len={lens.nodes[i]} headLen={headLen} L={L} mobile={mobile} />)}
    </section>
  )
}
