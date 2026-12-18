import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { OUR_WORK, SITES } from '../../data/workContent'
import { siteConfig } from '../../data/siteConfig'
import { useViewport } from '../../hooks/useViewport'
import { host } from './content'

/*
 * "Our Work": pinned dark section. Scrolling turns a wheel of website names – the one in the middle is big and white,
 * the others fade out above and below, every line is indented a little differently. Each name is a link.
 * A soft yellow doodle on the left changes shape as the list moves. Last line = "Yours next?" (opens e-mail).
 * Scroll length per website: STEP (svh).
 */
const STEP = 50
const INDENT = [0, 1.4, 3.2, 1.1, 2.4, 0.4, 2, 3.6] // vw, repeated

const ITEMS = [...SITES.map((s) => ({ ...s, href: s.url })), { name: OUR_WORK.end, href: `mailto:${siteConfig.email}`, end: true }]
const N = ITEMS.length

function Item({ it, i, pos, line, indent }) {
  const d = useTransform(pos, (v) => i - v)
  const y = useTransform(d, (v) => v * line)
  const opacity = useTransform(d, (v) => {
    const a = Math.abs(v)
    return a < 0.5 ? 1 - a * 0.7 : Math.max(0, 0.65 - (a - 0.5) * 0.2 - Math.max(0, a - 3) * 0.2) * (a > 5 ? 0 : 1)
  })
  const scale = useTransform(d, (v) => 1 + Math.max(0, 1 - Math.abs(v)) * 0.26)
  const tag = useTransform(d, (v) => Math.max(0, 1 - Math.abs(v) * 2.4))
  const events = useTransform(d, (v) => (Math.abs(v) < 3.2 ? 'auto' : 'none'))
  return (
    <motion.a
      href={it.href}
      target={it.end ? undefined : '_blank'}
      rel="noreferrer"
      className="group absolute right-0 top-1/2 flex flex-row-reverse origin-right -translate-y-1/2 items-baseline gap-[1.2vw] whitespace-nowrap font-medium text-white outline-none"
      style={{ y, opacity, scale, marginRight: `${indent}vw`, pointerEvents: events, fontSize: 'var(--work-title-size, clamp(min(4.4vw,18px),2.2vw,40px))', lineHeight: 1.15 }}
    >
      <span className="underline-offset-[0.14em] group-hover:underline group-focus-visible:underline">{it.name}</span>
      {!it.end && (
        <motion.span className="hidden items-baseline gap-2 text-[clamp(9px,0.8vw,13px)] font-semibold text-[#f2d98a] lg:flex" style={{ opacity: tag }}>
          {it.sub} · {host(it.url)} ↗
        </motion.span>
      )}
    </motion.a>
  )
}

function SiteBackdrop({ site, index, pos }) {
  const opacity = useTransform(pos, (value) => {
    // Hold the screenshot around its active title, then crossfade to the next.
    // The next screenshot fades over the opaque current one to avoid a dark dip.
    const offset = Math.min(value, SITES.length - 1) - index
    if (offset >= 1 || offset <= -0.75) return 0
    const t = Math.min(1, (offset + 0.75) / 0.5)
    return t * t * (3 - 2 * t)
  })

  return (
    <motion.div
      aria-hidden="true"
      className="absolute inset-0 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url("${site.image}")`, opacity }}
    />
  )
}

/* soft yellow 4-lobe doodle, lobes change length / twist with the scroll position */
function Doodle({ pos }) {
  const lobes = [0, 1, 2, 3].map((k) => {
    const ang = useTransform(pos, (v) => ((k * 90 + 45 + v * 36) * Math.PI) / 180)
    const len = useTransform(pos, (v) => 27 + 9 * Math.sin(v * 1.35 + k * 1.9))
    const x2 = useTransform([ang, len], ([a, l]) => 50 + Math.cos(a) * l)
    const y2 = useTransform([ang, len], ([a, l]) => 50 + Math.sin(a) * l)
    const hx = useTransform([ang, len], ([a, l]) => 47 + Math.cos(a) * l * 0.86)
    const hy = useTransform([ang, len], ([a, l]) => 46 + Math.sin(a) * l * 0.86)
    return { x2, y2, hx, hy }
  })
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" fill="none" aria-hidden>
      <defs>
        <linearGradient id="doodleG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbeeb4" />
          <stop offset="1" stopColor="#d4b350" />
        </linearGradient>
      </defs>
      {lobes.map((l, k) => (
        <motion.line key={k} x1="50" y1="50" x2={l.x2} y2={l.y2} stroke="url(#doodleG)" strokeWidth="21" strokeLinecap="round" />
      ))}
      <circle cx="50" cy="50" r="13" fill="url(#doodleG)" />
      {lobes.map((l, k) => (
        <motion.line key={`h${k}`} x1="46" y1="46" x2={l.hx} y2={l.hy} stroke="rgba(255,255,255,0.55)" strokeWidth="4" strokeLinecap="round" />
      ))}
    </svg>
  )
}

export default function OurWork() {
  const ref = useRef(null)
  const { w, h } = useViewport()
  const line = Math.max(28, Math.min(54, w * 0.04, h * 0.065))
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const pos = useTransform(p, [0.04, 0.94], [0, N - 1], { clamp: true })
  const count = useTransform(pos, (v) => `${String(Math.min(N - 1, Math.round(v) + 1)).padStart(2, '0')} / ${String(N - 1).padStart(2, '0')}`)
  const doodleY = useTransform(pos, (v) => Math.sin(v * 0.9) * 14)
  const doodleR = useTransform(pos, (v) => v * 22)

  return (
    <section ref={ref} data-cursor-theme="dark" className="relative z-10 bg-[#141414]" style={{ height: `${100 + N * STEP}svh` }}>
      <div className="work-gallery sticky top-0 h-svh overflow-hidden">
        <div className="work-preview pointer-events-none absolute inset-0" aria-hidden="true">
          {SITES.map((site, i) => <SiteBackdrop key={site.name} site={site} index={i} pos={pos} />)}
          <span className="absolute inset-0 bg-[#141414]/55" />
        </div>
        <span className="absolute inset-y-0 left-[50px] w-px max-md:left-[44px]" style={{ background: 'rgba(86,118,255,0.25)' }} />
        {/* heading */}
        <div className="work-heading absolute right-[9.2vw] text-right top-1/2 z-[2] -translate-y-1/2 max-md:right-[6vw] max-md:top-[16vh] max-md:translate-y-0">
          <p className="text-[clamp(11px,1.05vw,17px)] font-bold text-white">{OUR_WORK.heading}:</p>
          <motion.p className="mt-2 text-[clamp(9px,0.75vw,12px)] font-semibold text-white/45">{count}</motion.p>
        </div>
        {/* wheel */}
        <div className="work-list absolute inset-y-0 right-[23vw] left-[26vw] max-md:left-[calc(44px+4vw)] max-md:right-[8vw] max-md:top-[10vh]">
          {ITEMS.map((it, i) => (
            <Item key={it.name} it={it} i={i} pos={pos} line={line} indent={INDENT[i % INDENT.length]} />
          ))}
          {/* little pointer dot above the active line */}
          <motion.span className="absolute -right-[max(1.4vw,14px)] top-1/2 h-[7px] w-[7px] -translate-y-1/2 rounded-full bg-[#f2d98a]" animate={{ scale: [1, 1.7, 1], opacity: [1, 0.5, 1] }} transition={{ duration: 1.6, repeat: Infinity }} />
        </div>
        {/* doodle */}
        <motion.div className="work-doodle absolute left-[9vw] top-1/2 h-[clamp(70px,9vw,150px)] w-[clamp(70px,9vw,150px)] -translate-y-1/2 max-md:left-[calc(44px+4vw)] max-md:top-[17vh] max-md:h-12 max-md:w-12" style={{ y: doodleY, rotate: doodleR }}>
          <Doodle pos={pos} />
        </motion.div>
        <p className="work-hint absolute bottom-[4vh] right-[9.2vw] text-right text-[clamp(9px,0.75vw,12px)] font-semibold text-white/40 max-md:right-[6vw]">{OUR_WORK.hint}</p>
      </div>
    </section>
  )
}
