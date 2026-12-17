import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { EASE_OUT } from '../../lib/layout'
import { useViewport } from '../../hooks/useViewport'
import { ABOUT_PROCESS as P } from '../../data/aboutContent'
import { getLayout } from './processLayout'
import GridLines from '../graphic/GridLines'

/*
 * About – "Services path" (reference video: orange path that draws while you scroll, sticker icons pop in on it,
 * each step = big condensed title with an icon between the words + a tilted speech-bubble).
 * Text:  src/data/aboutContent.js → ABOUT_PROCESS (label, heading, steps[{ title, text }]).
 * Shape: ./processLayout.js   (desktop = traced path, mobile = simple winding path)
 * Icons: your own first  → public/images/about/process/<title-in-lowercase>.png
 *        fallback (mine) → public/services/icons/*.svg
 * Fonts: add the @font-face from services.css (Bebas Neue, Archivo 600, Inter Tight 500).
 */
const DISPLAY = '"Bebas Neue", Anton, Impact, "Arial Narrow", sans-serif'
const BODY = '"Archivo", system-ui, sans-serif'
const UI = '"Inter Tight", system-ui, sans-serif'
const BG = '#f6ebe6'
const ORANGE = '#f04605'
const BUBBLE = '#fcf7f4'
const SX = 1.17 // horizontal stretch of the condensed font (matches the reference letter widths)
const STEP = 4
const clamp01 = (v) => Math.max(0, Math.min(1, v))
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/* piecewise-linear tables: [item centre / viewport height, value]  (icon size multiplier, bubble size multiplier) */
const ICON_T = [[-9, 1], [0.5, 1], [0.55, 1.08], [0.6, 1.3], [0.64, 1.5], [0.7, 1.78], [0.76, 1.6], [0.8, 1.1], [0.86, 0], [9, 0]]
const BUB_T = [[-9, 1], [0.44, 1], [0.53, 1.16], [0.6, 1.29], [0.64, 1.31], [0.71, 1.13], [0.775, 1], [0.8, 0], [9, 0]]
const table = (tbl, t) => {
  if (t <= tbl[0][0]) return tbl[0][1]
  for (let i = 1; i < tbl.length; i++) {
    if (t <= tbl[i][0]) {
      const [t0, v0] = tbl[i - 1]
      const [t1, v1] = tbl[i]
      return v0 + ((v1 - v0) * (t - t0)) / (t1 - t0)
    }
  }
  return tbl[tbl.length - 1][1]
}

/* condensed word, stretched by SX; the box width follows the stretched width so neighbours never overlap */
function Word({ text, side = 'left', vw, lh, off }) {
  const ref = useRef(null)
  const [nat, setNat] = useState(0)
  useLayoutEffect(() => {
    let live = true
    const m = () => live && ref.current && setNat(ref.current.offsetWidth)
    m()
    document.fonts?.ready.then(m)
    return () => { live = false }
  }, [text, vw])
  return (
    <span className="relative block whitespace-nowrap uppercase" style={{ width: nat ? nat * SX : undefined, height: lh, lineHeight: lh, textAlign: side }}>
      <i ref={ref} className="relative inline-block not-italic" style={{ top: off, transform: `scaleX(${SX})`, transformOrigin: side === 'right' ? '100% 50%' : '0 50%' }}>
        {text}
      </i>
    </span>
  )
}

function Icon({ node, title, style }) {
  const [src, setSrc] = useState(`/images/about/process/${slug(title)}.png`)
  return <motion.img src={src} alt="" draggable={false} onError={() => setSrc(`/services/icons/${node.icon}.svg`)} className="absolute left-0 top-0 h-auto max-w-none select-none" style={style} />
}

function Step({ node, step, L, geo, scrollY, vw }) {
  const { kt, kb, vbw, vbh } = L
  const words = step.title.trim().split(/\s+/)
  const a = words[0]
  const b = words.length > 1 ? words.slice(1).join(' ') : null
  const extra = node.extra || 0

  /* where the step is on screen (0 = top, 1 = bottom of the viewport) drives icon + bubble */
  const t = useTransform(scrollY, (y) => {
    const g = geo.current
    return (g.top + (g.H * node.cy) / g.vbh - y) / g.vh
  })
  const sTarget = useTransform(t, (v) => table(ICON_T, v))
  const bTarget = useTransform(t, (v) => {
    const r = table(BUB_T, v)
    return r === 0 ? 0 : Math.max(1, r)
  })
  const s = useSpring(sTarget, { stiffness: 260, damping: 30, mass: 0.5 })
  const sb = useSpring(bTarget, { stiffness: 260, damping: 30, mass: 0.5 })

  const gap = useTransform(s, (v) => (80 + (78 + extra) * Math.min(v, 1) + 54 * Math.max(v - 1, 0)) * kt)
  const iconW = useTransform(s, (v) => `calc(var(--u) * ${node.rw * kt * Math.max(v, 0.001)})`)
  const iconO = useTransform(s, (v) => (v > 0.02 ? 1 : 0))
  const iconR = useTransform(s, (v) => (1 - Math.min(v, 1.8)) * 7)
  const bO = useTransform(sb, (v) => Math.min(v / 0.9, 1))
  const bS = useTransform(sb, (v) => (v < 1 ? 0.55 + 0.45 * v : v))
  const bR = useTransform(sb, (v) => -5 - 1.5 * clamp01((v - 1) / 0.3))

  const u = (n) => `calc(var(--u) * ${n})`
  return (
    <>
      {/* title row: icon sits on the path, words hang off both sides of it */}
      <motion.h3
        className="absolute z-[2] m-0 font-normal"
        style={{ left: `${(node.ix / vbw) * 100}%`, top: `${(node.cy / vbh) * 100}%`, width: 0, height: 0, fontFamily: DISPLAY, color: ORANGE, fontSize: u(91.4 * kt), '--gap': gap }}
      >
        <div className="absolute right-0 top-0" style={{ marginRight: 'calc(var(--gap) * var(--u) / 2)', transform: 'translateY(-50%)' }}>
          <Word text={a} side="right" vw={vw} lh={u(64 * kt)} off={u(4 * kt)} />
        </div>
        <Icon node={node} title={step.title} style={{ x: '-50%', y: '-50%', width: iconW, opacity: iconO, rotate: iconR }} />
        {b && (
          <div className="absolute left-0 top-0" style={{ marginLeft: 'calc(var(--gap) * var(--u) / 2)', transform: 'translateY(-50%)' }}>
            <Word text={b} side="left" vw={vw} lh={u(64 * kt)} off={u(4 * kt)} />
          </div>
        )}
      </motion.h3>

      {/* speech bubble */}
      <motion.p
        className="absolute z-[3] m-0 text-left font-semibold"
        style={{
          left: `${(node.bx / vbw) * 100}%`, top: `${((node.cy + node.by) / vbh) * 100}%`, x: '-50%', y: '-50%', rotate: bR, scale: bS, opacity: bO,
          width: u(node.bw * (L.mobile ? 1 : 1)), padding: `${u(13 * kb)} ${u(22 * kb)}`, borderRadius: u(42 * kb), border: `${u(1.5 * kb)} solid ${ORANGE}`,
          background: BUBBLE, color: ORANGE, fontFamily: BODY, fontSize: u(16.6 * kb), lineHeight: u(19 * kb), letterSpacing: '-0.035em', textWrap: 'balance',
        }}
      >
        {step.text}
      </motion.p>
    </>
  )
}

export default function Process() {
  const { w, h } = useViewport()
  const mobile = w < 768
  const steps = P.steps.slice(0, 7)
  const L = useMemo(() => getLayout(mobile, steps.length), [mobile, steps.length])

  const sec = useRef(null)
  const path = useRef(null)
  const geo = useRef({ top: 0, H: 1, vh: 1, vbh: L.vbh, total: 1, pref: null })
  const [lens, setLens] = useState(null)

  /* path length + running max of its y (the head waits while the path loops back up) */
  useLayoutEffect(() => {
    const p = path.current
    if (!p) return
    const total = p.getTotalLength()
    const pref = []
    let m = -Infinity
    for (let d = 0; d <= total; d += STEP) {
      m = Math.max(m, p.getPointAtLength(d).y)
      pref.push(m)
    }
    geo.current.total = total
    geo.current.pref = pref
    geo.current.vbh = L.vbh
    setLens({ total })
  }, [L])

  /* section position (re-measured on resize / layout changes) */
  useEffect(() => {
    const el = sec.current
    if (!el) return undefined
    const measure = () => {
      const r = el.getBoundingClientRect()
      geo.current.top = r.top + window.scrollY
      geo.current.H = r.height
      geo.current.vh = window.innerHeight
      window.dispatchEvent(new Event('scroll')) // re-evaluate scroll-driven values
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
  }, [L, w, h, lens])

  /* scroll → length along the path (the head sits ~70% down the screen) */
  const { scrollY } = useScroll()
  const target = useTransform(scrollY, (y) => {
    const g = geo.current
    if (!g.pref) return 0
    const Y = ((y - g.top + g.vh * 0.7) / g.H) * g.vbh
    const atEnd = y >= document.documentElement.scrollHeight - g.vh - 4
    if (atEnd || Y >= g.pref[g.pref.length - 1]) return g.total
    let lo = 0
    let hi = g.pref.length - 1
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1
      if (g.pref[mid] <= Y) lo = mid
      else hi = mid - 1
    }
    return lo * STEP
  })
  const headLen = useSpring(target, { stiffness: 120, damping: 28, mass: 0.4 })
  const lineOffset = useTransform(headLen, (v) => (v < 1 ? geo.current.total + 40 : Math.max(0, geo.current.total - v)))
  const endO = useTransform(headLen, (v) => clamp01((v - (geo.current.total - 40)) / 37))

  /* heading: "THIS IS OUR THING" → 2 lines */
  const words = String(P.heading).split(/\s+/)
  const lines = String(P.heading).includes('\n') ? String(P.heading).split('\n') : words.length > 2 ? [words.slice(0, -1).join(' '), words[words.length - 1]] : [P.heading]
  const u = (n) => `calc(var(--u) * ${n})`
  const sw = mobile ? 5.4 : 17.2
  const br = mobile ? { rx: 6.5, ry: 10 } : { rx: 15, ry: 23 }
  const ball = (cx, cy, dx) => (
    <>
      <ellipse cx={cx + dx} cy={cy + dx / 2} {...br} fill="#000" />
      <ellipse cx={cx} cy={cy} {...br} fill={ORANGE} stroke="#000" strokeWidth="1" />
    </>
  )

  return (
    <section ref={sec} data-cursor-theme="light" className="relative z-10 w-full overflow-hidden text-black" style={{ aspectRatio: `${L.vbw} / ${L.vbh}`, backgroundColor: BG, containerType: 'inline-size' }}>
      <div className="absolute inset-0" style={{ '--u': `calc(100cqw / ${L.vbw})` }}>
        <GridLines theme="light" v={['16.66%', '33.33%', '50%', '66.66%', '83.33%']} h={['16.66%', '33.33%', '50%', '66.66%', '83.33%']} />
        {/* heading */}
        <motion.p className="absolute z-[3] m-0 leading-none text-black" style={{ left: u(L.label.x), top: u(L.label.y), fontFamily: UI, fontWeight: 500, fontSize: u(L.label.size), letterSpacing: '0.005em' }}
          initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE_OUT }}>
          {P.label}
        </motion.p>
        <h2 className="absolute z-[3] m-0 w-full font-black text-black" style={{ left: 0, right: 0, top: u(L.head.y), textAlign: 'center', fontFamily: DISPLAY, fontWeight: 900, fontSize: mobile ? `min(${u(L.head.size)}, calc(100cqw - ${u(48)}))` : u(L.head.size), lineHeight: 0.88, letterSpacing: '-0.045em' }}>
          {lines.map((ln, i) => (
            <div key={ln}>
              <motion.div initial={{ y: '105%' }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE_OUT, delay: 0.08 + i * 0.08 }}>
              <span className="block w-full text-center" style={{ lineHeight: mobile ? `min(${u(L.head.lineH)}, calc((100cqw - ${u(48)}) * 0.72))` : u(L.head.lineH) }}>{ln}</span>
              </motion.div>
            </div>
          ))}
        </h2>

        {/* path: faint route stays, orange route draws over it */}
        <svg viewBox={`0 0 ${L.vbw} ${L.vbh}`} className="pointer-events-none absolute inset-0 z-[1] h-full w-full overflow-visible" fill="none" aria-hidden>
          <path ref={path} d={L.d} stroke={ORANGE} strokeOpacity="0.24" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
          {lens && <motion.path d={L.d} stroke={ORANGE} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${lens.total} ${lens.total}`} style={{ strokeDashoffset: lineOffset }} />}
          {ball(L.start[0], L.start[1], 4)}
          <motion.g style={{ opacity: endO }}>{ball(L.end[0], L.end[1], -4)}</motion.g>
        </svg>

        {/* steps */}
        {lens && steps.map((s, i) => <Step key={s.title} node={L.nodes[i]} step={s} L={L} geo={geo} scrollY={scrollY} vw={w} />)}
      </div>
    </section>
  )
}
