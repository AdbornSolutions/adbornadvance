import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

/*
 * Footer (reference: dark, mono link columns, giant outlined wordmark that lights up with a
 * soft orange / blue / violet gradient under the cursor and leaves a trail).
 * Wordmark text: WORDMARK below. Colours: BLOBS below. Links: SOCIAL_LINKS / LEGAL (optional) / `pages` prop.
 */
const WORDMARK = 'adbornsolutions'
const SOCIAL_LINKS = [
  { name: 'LinkedIn', href: 'https://in.linkedin.com/company/adbornsolutions' },
  { name: 'Instagram', href: 'https://www.instagram.com/adbornsolutions/?hl=en' },
  { name: 'Facebook', href: 'https://www.facebook.com/AdBornSolutions' },
  { name: 'X', href: 'https://x.com/AdbornSolutions' },
]
const LEGAL = [] // e.g. [{ name: 'Privacy', to: '/privacy' }]

/* three blobs chasing the cursor at different speeds = the soft colour trail.  r = radius in px (at 100% size) */
const BLOBS = [
  { c: 'rgba(255,92,48,0.95)', r: 230, k: 0.07 },
  { c: 'rgba(143,64,230,0.85)', r: 170, k: 0.12 },
  { c: 'rgba(70,40,255,0.95)', r: 120, k: 0.2 },
  { c: 'rgba(214,200,255,0.9)', r: 70, k: 0.32 },
]

const mono = { fontFamily: "'JetBrains Mono','IBM Plex Mono',ui-monospace,SFMono-Regular,Menlo,monospace" }

function Wordmark() {
  const box = useRef(null)
  const txt = useRef(null)
  const st = useRef({ tx: -999, ty: -999, s: 0, ts: 0, p: BLOBS.map(() => ({ x: -999, y: -999 })), raf: 0 })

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

  const loop = () => {
    const s = st.current, t = txt.current
    if (!t) return
    s.s += (s.ts - s.s) * 0.1
    let moving = Math.abs(s.ts - s.s) > 0.002
    s.p.forEach((p, i) => {
      if (p.x < -900) { p.x = s.tx; p.y = s.ty }
      const dx = s.tx - p.x, dy = s.ty - p.y
      p.x += dx * BLOBS[i].k
      p.y += dy * BLOBS[i].k
      if (Math.abs(dx) + Math.abs(dy) > 0.4) moving = true
      t.style.setProperty(`--x${i}`, `${p.x}px`)
      t.style.setProperty(`--y${i}`, `${p.y}px`)
    })
    t.style.setProperty('--s', s.s.toFixed(3))
    s.raf = moving ? requestAnimationFrame(loop) : 0
  }
  const kick = () => { if (!st.current.raf) st.current.raf = requestAnimationFrame(loop) }
  useEffect(() => () => cancelAnimationFrame(st.current.raf), [])

  const move = (e) => {
    const r = box.current.getBoundingClientRect()
    const s = st.current
    s.tx = e.clientX - r.left
    s.ty = e.clientY - r.top
    s.ts = 1
    kick()
  }
  const leave = () => {
    const s = st.current
    s.ts = 0
    s.p.forEach((p) => { p.x = -999 })
    kick()
  }

  const bg = BLOBS.map((b, i) => `radial-gradient(circle calc(var(--s,0) * ${b.r}px) at var(--x${i},-999px) var(--y${i},-999px), ${b.c} 0%, transparent 100%)`).join(',')

  return (
    <div ref={box} onPointerMove={move} onPointerLeave={leave} className="mt-[clamp(8px,1.6vw,24px)] w-full select-none overflow-hidden" aria-label="Adborn Solutions" role="img">
      <p
        ref={txt}
        aria-hidden="true"
        className="m-0 inline-block whitespace-nowrap pb-[0.12em] pt-[0.02em] font-extrabold leading-[0.86] tracking-[-0.06em]"
        style={{
          fontFamily: "'Helvetica Neue',Helvetica,'Inter',Arial,sans-serif",
          fontSize: '20vw',
          color: 'transparent',
          WebkitTextStroke: '1.5px rgba(255,255,255,0.42)',
          backgroundImage: bg,
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
        }}
      >
        {WORDMARK}
      </p>
    </div>
  )
}

const H = ({ children }) => <h2 className="mb-4 text-[12px] uppercase tracking-[0.12em] text-white/50" style={mono}>{children}</h2>

export default function SiteFooter({ pages = [] }) {
  const link = 'footer-link text-[clamp(12px,1vw,15px)] font-medium leading-none text-white transition-colors duration-200 hover:text-[#ff6a3d] focus-visible:text-[#ff6a3d]'
  return (
    <footer data-collab-zone className="relative overflow-hidden bg-[#111] text-white">
      {/* grid lines – the left one separates the footer from the sidebar */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <span className="absolute inset-y-0 left-[64px] w-px bg-[#5676ff]/30 max-md:left-[44px]" />
        <span className="absolute inset-y-0 left-[25vw] w-px bg-[#5676ff]/20" />
        <span className="absolute inset-y-0 left-[50vw] w-px bg-[#5676ff]/20" />
        <span className="absolute inset-y-0 left-[75vw] w-px bg-[#5676ff]/20" />
        <span className="absolute left-[64px] right-0 top-0 h-px bg-[#5676ff]/30 max-md:left-[44px]" />
        <span className="absolute left-[64px] right-0 top-1/2 h-px bg-[#5676ff]/20 max-md:left-[44px]" />
        <span className="absolute left-[64px] right-0 top-[calc(100%-1px)] h-px bg-[#5676ff]/20 max-md:left-[44px]" />
      </div>
      <div className="relative z-10 mx-auto max-w-[1700px] pb-3 pl-[calc(64px+clamp(20px,2.6vw,40px))] pr-[clamp(20px,2.6vw,40px)] pt-[clamp(22px,2.4vw,36px)] max-md:pl-[calc(44px+16px)] max-md:pr-4" style={mono}>
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-[1.35fr_1.35fr_1.3fr] lg:gap-10">
          <nav aria-label="Site navigation">
            <H>Site</H>
            <div className="flex max-w-[22rem] flex-wrap gap-x-5 gap-y-[14px]">
              <Link className={link} to="/">Home</Link>
              {pages.map((p) => <Link key={p.slug} className={link} to={`/${p.slug}`}>{p.title}</Link>)}
            </div>
          </nav>

          <nav aria-label="Social links">
            <H>Social</H>
            <div className="flex max-w-[22rem] flex-wrap gap-x-5 gap-y-[14px]">
              {SOCIAL_LINKS.map((s) => (
                <a key={s.name} className={link} href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.name} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </nav>

          <div className="sm:col-span-2 lg:col-span-1">
            <H>{LEGAL.length ? 'Legal' : 'Copyright'}</H>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
              <div className="flex flex-wrap gap-x-5 gap-y-[14px]">
                {LEGAL.map((l) => <Link key={l.name} className={link} to={l.to}>{l.name}</Link>)}
              </div>
              <p className="text-[clamp(11px,0.9vw,14px)] leading-none text-white/45">© 2026 Adborn Solutions</p>
            </div>
          </div>
        </div>

        <Wordmark />
      </div>
    </footer>
  )
}
