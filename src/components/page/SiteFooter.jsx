import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { siteConfig } from '../../data/siteConfig'
import PixelCity from './PixelCity'

/*
 * Footer (reference: curtain reveal – the page slides away and the dark footer is revealed underneath).
 *  • reveal: the footer is pinned to the bottom of the screen and only uncovered while you scroll (clip-path trick, no layout changes needed)
 *  • big e-mail line (turns orange on hover) + "Back to top" pill
 *  • pixel city skyline (PixelCity.jsx) – buildings rise up on reveal, the cursor lights up the pixels
 *  • link columns + giant outlined wordmark; the colour gradient reacts to the cursor from FAR AWAY and leaves a trail
 * Wordmark text: WORDMARK.  Colours: BLOBS.  Links: SOCIAL_LINKS / LEGAL / `pages` prop.  E-mail: data/siteConfig.js
 */
const WORDMARK = 'adbornsolutions'
const SOCIAL_LINKS = [
  { name: 'LinkedIn', href: 'https://in.linkedin.com/company/adbornsolutions' },
  { name: 'Instagram', href: 'https://www.instagram.com/adbornsolutions/?hl=en' },
  { name: 'Facebook', href: 'https://www.facebook.com/AdBornSolutions' },
  { name: 'X', href: 'https://x.com/AdbornSolutions' },
]
const LEGAL = [] // e.g. [{ name: 'Privacy', to: '/privacy' }]
const REACH = 2.6 // how far (× wordmark height) the cursor is felt

/* blobs chasing the cursor at different speeds = the soft colour trail.  r = radius in px, k = follow speed */
const BLOBS = [
  { c: 'rgba(255,92,48,0.95)', r: 250, k: 0.06 },
  { c: 'rgba(143,64,230,0.85)', r: 190, k: 0.1 },
  { c: 'rgba(70,40,255,0.95)', r: 135, k: 0.17 },
  { c: 'rgba(214,200,255,0.9)', r: 80, k: 0.28 },
]

const mono = { fontFamily: "'JetBrains Mono','IBM Plex Mono',ui-monospace,SFMono-Regular,Menlo,monospace" }
const sans = { fontFamily: "'Helvetica Neue',Helvetica,'Inter',Arial,sans-serif" }

function Wordmark({ pointer, active }) {
  const box = useRef(null)
  const txt = useRef(null)

  /* fit the word to the footer width */
  useEffect(() => {
    const fit = () => {
      const b = box.current, t = txt.current
      if (!b || !t) return
      t.style.fontSize = '100px'
      const w = t.scrollWidth || 1
      t.style.fontSize = `${(100 * b.clientWidth * 0.985) / w}px`
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(box.current)
    document.fonts?.ready.then(fit)
    return () => ro.disconnect()
  }, [])

  /* cursor → gradient, felt from far away (distance to the word, not only hover) */
  useEffect(() => {
    if (!active) return undefined
    const t = txt.current
    const p = BLOBS.map(() => ({ x: -999, y: -999 }))
    let s = 0, raf = 0
    const loop = () => {
      raf = requestAnimationFrame(loop)
      const r = box.current.getBoundingClientRect()
      const px = pointer.current.x, py = pointer.current.y
      const cx = Math.max(r.left, Math.min(r.right, px))
      const cy = Math.max(r.top, Math.min(r.bottom, py))
      const dist = Math.hypot(px - cx, py - cy)
      const target = px < -900 ? 0 : Math.max(0, 1 - dist / (r.height * REACH))
      s += (target - s) * 0.09
      const tx = cx - r.left, ty = cy - r.top
      p.forEach((b, i) => {
        if (b.x < -900) { b.x = tx; b.y = ty }
        b.x += (tx - b.x) * BLOBS[i].k
        b.y += (ty - b.y) * BLOBS[i].k
        t.style.setProperty(`--x${i}`, `${b.x}px`)
        t.style.setProperty(`--y${i}`, `${b.y}px`)
      })
      t.style.setProperty('--s', s.toFixed(3))
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [active, pointer])

  const bg = BLOBS.map((b, i) => `radial-gradient(circle calc(var(--s,0) * ${b.r}px) at var(--x${i},-999px) var(--y${i},-999px), ${b.c} 0%, transparent 100%)`).join(',')

  return (
    <div ref={box} className="w-full select-none overflow-hidden" aria-label="Adborn Solutions" role="img">
      <p
        ref={txt}
        aria-hidden="true"
        className="m-0 inline-block whitespace-nowrap pb-[0.12em] pt-[0.02em] font-extrabold leading-[0.86] tracking-[-0.06em]"
        style={{ ...sans, fontSize: '20vw', color: 'transparent', WebkitTextStroke: '1.5px rgba(255,255,255,0.42)', backgroundImage: bg, WebkitBackgroundClip: 'text', backgroundClip: 'text' }}
      >
        {WORDMARK}
      </p>
    </div>
  )
}

const H = ({ children }) => <h2 className="mb-3 text-[11px] uppercase tracking-[0.12em] text-white/50" style={mono}>{children}</h2>

export default function SiteFooter({ pages = [] }) {
  const isGeneralPage = ({ slug }) => slug === 'about' || slug === 'contact'
  const sitePages = [...pages.filter(isGeneralPage), ...pages.filter(p => !isGeneralPage(p))]
  const wrap = useRef(null)
  const pointer = useRef({ x: -9999, y: -9999 })
  const inView = useInView(wrap, { margin: '0px 0px 0px 0px' })
  const [revealed, setRevealed] = useState(false)
  const show = inView || revealed
  useEffect(() => {
    if (inView) setRevealed(true)
  }, [inView])

  /* global cursor position (the effects react from far away) */
  useEffect(() => {
    const move = (e) => { pointer.current.x = e.clientX; pointer.current.y = e.clientY }
    const leave = () => { pointer.current.x = -9999; pointer.current.y = -9999 }
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [])

  const link = 'text-[clamp(12px,1vw,15px)] font-medium leading-none text-white transition-colors duration-200 hover:text-[#ff6a3d] focus-visible:text-[#ff6a3d]'
  const rise = (i) => ({ initial: { opacity: 0, y: 24 }, animate: show ? { opacity: 1, y: 0 } : {}, transition: { duration: 0.8, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] } })

  return (
    /* the wrapper scrolls normally; the inner footer is fixed to the bottom and clipped by it = curtain reveal */
    <footer ref={wrap} data-collab-zone data-cursor-theme="dark" className="relative z-0 h-[max(100svh,640px)] w-full" style={{ clipPath: 'inset(0)' }}>
      <div className="fixed bottom-0 left-0 flex h-[max(100svh,640px)] w-full flex-col overflow-hidden bg-[#111] text-white">
        {/* grid lines – the left one separates the footer from the sidebar */}
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <span className="absolute inset-y-0 left-[64px] w-px bg-[#5676ff]/30 max-md:left-[44px]" />
          <span className="absolute inset-y-0 left-[25vw] w-px bg-[#5676ff]/20 max-md:hidden" />
          <span className="absolute inset-y-0 left-[50vw] w-px bg-[#5676ff]/20 max-md:hidden" />
          <span className="absolute inset-y-0 left-[75vw] w-px bg-[#5676ff]/20 max-md:hidden" />
          <span className="absolute left-[64px] right-0 top-0 h-px bg-[#5676ff]/30 max-md:left-[44px]" />
          <span className="absolute left-[64px] right-0 top-[calc(100%-1px)] h-px bg-[#5676ff]/20 max-md:left-[44px]" />
        </div>

        <div className="relative z-10 flex min-h-0 flex-1 flex-col pb-3 pl-[calc(64px+clamp(20px,2.6vw,40px))] pr-[clamp(20px,2.6vw,40px)] pt-[clamp(26px,3.2vw,48px)] max-md:pl-[calc(44px+16px)] max-md:pr-4" style={mono}>
          {/* e-mail + back to top */}
          <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
            <div>
              <motion.p className="m-0 mb-2 text-[11px] uppercase tracking-[0.12em] text-white/50" {...rise(0)}>Write to us</motion.p>
              <motion.a
                href={`mailto:${siteConfig.email}`}
                className="block break-all text-[clamp(26px,4.2vw,76px)] font-medium leading-[1.02] tracking-[-0.035em] text-white transition-colors duration-300 hover:text-[#ff5c30]"
                style={sans}
                {...rise(1)}
              >
                {siteConfig.email}
              </motion.a>
            </div>
            <motion.button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="mt-1 shrink-0 rounded-full border border-white/25 px-3.5 py-2 text-[11px] uppercase tracking-[0.1em] text-white transition-colors duration-200 hover:border-[#ff5c30] hover:text-[#ff5c30]"
              {...rise(2)}
            >
              Back to top ↑
            </motion.button>
          </div>

          {/* artwork */}
          <motion.div className="relative my-[clamp(8px,1.4vw,20px)] min-h-[120px] flex-1" initial={{ opacity: 0 }} animate={show ? { opacity: 1 } : {}} transition={{ duration: 1.2, delay: 0.25 }}>
            <PixelCity pointer={pointer} active={show} />
          </motion.div>

          {/* links */}
          <div className="grid grid-cols-1 gap-5 border-t border-white/15 pt-5 sm:grid-cols-[1.5fr_1fr] lg:grid-cols-[1.6fr_1fr_1fr] lg:gap-10">
            <motion.nav aria-label="Site navigation" {...rise(3)}>
              <H>Site</H>
              <div className="grid grid-cols-2 justify-items-start gap-x-3 gap-y-3 sm:grid-flow-col sm:grid-cols-[max-content_max-content_max-content] sm:grid-rows-3 sm:gap-x-[clamp(16px,2vw,40px)]">
                <Link className={link} to="/">Home</Link>
                {sitePages.map((p) => <Link key={p.slug} className={link} to={`/${p.slug}`}>{p.title}</Link>)}
              </div>
            </motion.nav>
            <motion.nav aria-label="Social links" {...rise(4)}>
              <H>Social</H>
              <div className="grid grid-cols-[max-content_max-content] justify-items-start gap-x-5 gap-y-3">
                {SOCIAL_LINKS.map((s) => (
                  <a key={s.name} className={link} href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.name} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </motion.nav>
            <motion.div className="sm:col-span-2 lg:col-span-1" {...rise(5)}>
              <H>{LEGAL.length ? 'Legal' : 'Copyright'}</H>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
                {LEGAL.length > 0 && <div className="flex flex-wrap gap-x-5 gap-y-3">{LEGAL.map((l) => <Link key={l.name} className={link} to={l.to}>{l.name}</Link>)}</div>}
                <p className="text-[clamp(11px,0.9vw,14px)] leading-none text-white/45">© 2026 Adborn Solutions</p>
              </div>
            </motion.div>
          </div>

          <Wordmark pointer={pointer} active={show} />
        </div>
      </div>
    </footer>
  )
}

