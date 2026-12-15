import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { EASE_OUT } from '../../lib/layout'
import { useViewport } from '../../hooks/useViewport'
import { ABOUT_PROCESS as P } from '../../data/aboutContent'
import { DESKTOP, MOBILE, smoothPath } from './processLayout'

/*
 * About – "The Way" (reference: winding dotted path + glowing head that draws a trail while you scroll).
 * White background. A dotted guide path winds down the page; the head (lime glow, dark centre) follows your scroll and leaves a
 * short dark trail. Each step dims until the head reaches it, then its dot fills and the text lights up.
 * Text: src/data/aboutContent.js → ABOUT_PROCESS.   Path shape: ./processLayout.js
 * Icons: drawn ones are used until you add your own: public/about/process/<title-in-lowercase>.png (discovery.png, strategy.png, create.png, build.png, grow.png)
 */
const FONT = { fontFamily: 'Anton, "Bebas Neue", Impact, "Arial Narrow", sans-serif' }
const INK = '#0b0b0b'
const LIME = '#c7f03a'
const clamp01 = (v) => Math.max(0, Math.min(1, v))

const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/* simple drawn fallbacks, used until your own icon images exist */
const GLYPHS = [
  /* discovery – magnifier */ (
    <>
      <circle cx="27" cy="27" r="16" fill="#ffd9c8" stroke="#1a0f0a" strokeWidth="3" />
      <path d="M39 39l16 16" stroke="#1a0f0a" strokeWidth="9" strokeLinecap="round" />
      <path d="M39 39l16 16" stroke={LIME} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  /* strategy – target + arrow */ (
    <>
      <circle cx="30" cy="34" r="22" fill="#ffd9c8" stroke="#1a0f0a" strokeWidth="3" />
      <circle cx="30" cy="34" r="12" fill={LIME} stroke="#1a0f0a" strokeWidth="3" />
      <circle cx="30" cy="34" r="3.5" fill="#1a0f0a" />
      <path d="M32 32l22-22M46 8l8 2 2 8" stroke="#1a0f0a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
  /* create – pencil */ (
    <>
      <path d="M12 50L40 12l12 9-28 38-14 4z" fill={LIME} stroke="#1a0f0a" strokeWidth="3" strokeLinejoin="round" />
      <path d="M40 12l12 9" stroke="#1a0f0a" strokeWidth="3" />
      <path d="M12 50l12 9-14 3z" fill="#ffd9c8" stroke="#1a0f0a" strokeWidth="3" strokeLinejoin="round" />
    </>
  ),
  /* build – window with code */ (
    <>
      <rect x="6" y="10" width="52" height="44" rx="6" fill="#ffd9c8" stroke="#1a0f0a" strokeWidth="3" />
      <path d="M6 22h52" stroke="#1a0f0a" strokeWidth="3" />
      <circle cx="14" cy="16" r="2" fill="#1a0f0a" />
      <circle cx="21" cy="16" r="2" fill="#1a0f0a" />
      <path d="M26 31l-8 8 8 8M38 31l8 8-8 8" stroke={LIME} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
  /* grow – rising bars + arrow */ (
    <>
      <rect x="8" y="38" width="12" height="18" rx="2" fill="#ffd9c8" stroke="#1a0f0a" strokeWidth="3" />
      <rect x="26" y="28" width="12" height="28" rx="2" fill={LIME} stroke="#1a0f0a" strokeWidth="3" />
      <rect x="44" y="16" width="12" height="40" rx="2" fill="#ffd9c8" stroke="#1a0f0a" strokeWidth="3" />
      <path d="M10 26l16-12 10 6 18-14M46 6h8v8" stroke="#1a0f0a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
]

function Icon({ i, title }) {
  const [failed, setFailed] = useState(false)
  if (!failed) return <img src={`/images/about/process/${slug(title)}.png`} alt="" draggable={false} onError={() => setFailed(true)} className="block h-full w-full object-contain" />
  return (
    <svg viewBox="0 0 64 64" className="block h-full w-full overflow-visible" aria-hidden>
      {GLYPHS[i % GLYPHS.length]}
    </svg>
  )
}

function Step({ i, node, step, len, headLen, L, mobile }) {
  const [x, y] = L.pts[node.at]
  const k = useTransform(headLen, (v) => clamp01((v - (len - 170)) / 170))
  const on = useTransform(headLen, (v) => clamp01((v - (len - 14)) / 40))
  const opacity = useTransform(k, [0, 1], [0.22, 1])
  const ty = useTransform(k, [0, 1], [22, 0])
  const blur = useTransform(k, (v) => `blur(${(1 - v) * 2.6}px)`)
  const fill = useTransform(on, [0, 1], ['#ffffff', LIME])
  const pop = useTransform(on, [0, 0.55, 1], [0.86, 1.14, 1])
  const wob = useTransform(on, [0, 0.55, 1], [-10, 6, 0])
  const glow = useTransform(on, [0, 1], [0, 0.6])
  const left = node.side === 'r'
  const px = (x / L.vbw) * 100
  const py = (y / L.vbh) * 100
  const size = mobile ? '54px' : 'clamp(62px,6.4vw,112px)'
  const half = mobile ? '27px' : 'clamp(31px,3.2vw,56px)'
  const gap = mobile ? '16px' : 'clamp(16px,1.6vw,28px)'

  return (
    <>
      {/* glow + icon badge sitting on the path */}
      <motion.span className="pointer-events-none absolute z-[1] block rounded-full" style={{ left: `${px}%`, top: `${py}%`, width: `calc(${size} * 1.9)`, height: `calc(${size} * 1.9)`, marginLeft: `calc(${size} * -0.95)`, marginTop: `calc(${size} * -0.95)`, background: LIME, opacity: glow, filter: 'blur(14px)' }} />
      <motion.div
        className="absolute z-[2] grid place-items-center rounded-full border-[4px]"
        style={{ left: `${px}%`, top: `${py}%`, width: size, height: size, padding: `calc(${size} * 0.15)`, marginLeft: `calc(${half} * -1)`, marginTop: `calc(${half} * -1)`, borderColor: INK, backgroundColor: fill, scale: pop, rotate: wob, boxShadow: '0 6px 0 rgba(0,0,0,0.9)' }}
      >
        <Icon i={i} title={step.title} />
      </motion.div>
      {/* text */}
      <motion.div className="absolute z-[3]" style={{ [left ? 'left' : 'right']: left ? `calc(${px}% + ${half} + ${gap})` : `calc(${100 - px}% + ${half} + ${gap})`, top: `${py}%`, width: `${L.textW}%`, textAlign: left ? 'left' : 'right', opacity, y: ty, filter: blur, translateY: '-50%' }}>
        <p className="font-mono text-[clamp(12px,1vw,16px)] font-bold tabular-nums text-black/55">{step.n}</p>
        <h3 className="mt-[0.1em] font-normal uppercase leading-[0.92]" style={{ ...FONT, fontSize: mobile ? 'clamp(38px,11.5vw,52px)' : 'clamp(48px,5.4vw,100px)', color: INK, WebkitTextStroke: `1px ${INK}` }}>
          {step.title}
        </h3>
        <p className={`mt-[0.6em] text-[clamp(14px,1.3vw,21px)] font-medium leading-snug text-black/70 ${left ? '' : 'ml-auto'} max-w-[30rem]`}>{step.text}</p>
        <span className="mt-3 inline-block rounded-full border-2 border-black bg-white px-3.5 py-1.5 font-mono text-[clamp(10px,0.85vw,14px)] font-bold uppercase tracking-wide text-black shadow-[2px_2px_0_#000]">{step.time}</span>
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
    const pt = p.getPointAtLength(len)
    head.current?.setAttribute('cx', pt.x)
    head.current?.setAttribute('cy', pt.y)
    halo.current?.setAttribute('cx', pt.x)
    halo.current?.setAttribute('cy', pt.y)
  }
  useMotionValueEvent(headLen, 'change', paint)
  useLayoutEffect(() => {
    if (lens) paint(headLen.get())
  }, [lens]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section ref={sec} data-cursor-theme="light" className="relative z-10 w-full bg-white text-black" style={{ aspectRatio: `${L.vbw} / ${L.vbh}` }}>
      {/* heading */}
      <div className="absolute left-[calc(64px+3vw)] top-[clamp(36px,5.5vw,96px)] z-[3] max-md:left-[calc(44px+4vw)]">
        <motion.p className="font-mono text-[clamp(10px,0.85vw,13px)] font-bold tracking-wide text-black/50" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE_OUT }}>
          {P.label}
        </motion.p>
        <h2 className="mt-3 overflow-hidden pb-[0.05em] uppercase leading-[0.95] text-[#0b0b0b]" style={{ ...FONT, fontSize: 'clamp(76px,12vw,224px)', WebkitTextStroke: '2px #0b0b0b' }}>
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
        <path ref={path} d={d} stroke="#f4510b" strokeWidth={mobile ? 7 : 10} strokeLinecap="round" strokeLinejoin="round" vectorEffect="none" />
        {lens && (
          <>
            <circle ref={halo} r={mobile ? 28 : 38} fill="#f4510b" opacity="0.3" filter="url(#pGlow)" cx={L.pts[0][0]} cy={L.pts[0][1]} />
            <circle ref={head} r={mobile ? 11 : 14} fill={INK} stroke="#fff" strokeWidth="4" cx={L.pts[0][0]} cy={L.pts[0][1]} />
          </>
        )}
      </svg>

      {/* steps */}
      {lens && P.steps.map((s, i) => <Step key={s.n} i={i} node={L.nodes[i]} step={s} len={lens.nodes[i]} headLen={headLen} L={L} mobile={mobile} />)}
    </section>
  )
}
