import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { EASE_OUT } from '../../lib/layout'
import { PROJECTS } from '../../data/seoContent'
import Guides from './Guides'
import SmartImg from './SmartImg'
import { projectViews } from './content'

const CYCLE_MS = 3600

const Search = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-4-4" />
  </svg>
)

function Pager({ views, i, set }) {
  return (
    <div className="flex w-full gap-1 rounded-xl bg-white p-1.5">
      {views.map((v, k) => (
        <button key={v.key} onClick={() => set(k, true)} className={`min-h-11 flex-1 rounded-lg border text-xs font-bold transition-colors ${k === i ? 'border-brand bg-brand text-white' : 'border-[#e3e6ee] bg-[#f4f5f8] text-brand hover:bg-[#dbe6fb]'}`} aria-pressed={k === i}>
          <span className={k === i ? 'text-white' : 'text-[#16294b]'}>{v.label}</span>
        </button>
      ))}
    </div>
  )
}

function Project({ p }) {
  const views = projectViews(p)
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.5 })
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState(false)
  const set = (k, user) => {
    setI(k)
    if (user) setPicked(true)
  }

  useEffect(() => {
    if (!inView || picked || views.length < 2) return
    const t = setInterval(() => setI((x) => (x + 1) % views.length), CYCLE_MS)
    return () => clearInterval(t)
  }, [inView, picked, views.length])

  const v = views[i]
  return (
    <section ref={ref} id={p.id} data-cursor-theme="dark" className="relative z-10 lg:min-h-screen overflow-hidden bg-ink text-white">
      <Guides dark panel={false} />
      <div className="relative z-[1] grid items-center gap-7 py-12 pl-[calc(44px+4vw)] pr-[4vw] md:pl-[calc(50px+4vw)] lg:min-h-screen lg:grid-cols-[26vw_minmax(0,1fr)] lg:gap-[4vw] lg:py-[7vh] lg:pl-[9.2vw] lg:pr-[6vw]">
        {/* text */}
        <motion.div initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-15%' }} transition={{ duration: 0.9, ease: EASE_OUT }}>
          <span className="mb-4 block text-[clamp(10px,0.8vw,13px)] font-semibold text-[#8fa9ff]">{p.number}</span>
          <h3 className="font-extrabold leading-[1.04] tracking-[-0.02em]" style={{ fontSize: 'clamp(26px,2.7vw,46px)' }}>
            {p.name}
          </h3>
          <p className="mt-3 text-[clamp(11px,0.9vw,14px)] font-semibold text-[#8fa9ff]">{p.tagline}</p>
          {p.paragraphs.map((t) => (
            <p key={t} className="mt-4 text-[clamp(12px,1vw,16px)] leading-[1.5] text-[#c8c6c3]">
              {t}
            </p>
          ))}
        </motion.div>

        <div className="mx-auto grid w-full min-w-0 max-w-[676px] gap-3">
          <div className="overflow-hidden rounded-lg bg-white text-ink">
            <div className="relative" style={{ aspectRatio: p.previewRatio }}>
              <AnimatePresence initial={false}>
                <motion.a
                  key={v.key}
                  href={v.src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${p.name} ${v.label} screenshot in a new tab`}
                  className="absolute inset-0 grid place-items-center cursor-zoom-in"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <SmartImg key={v.src} src={v.src} alt={v.alt} fit="contain" position="center" className="block h-auto max-h-full w-auto max-w-full" />
                </motion.a>
              </AnimatePresence>
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#292729] text-white px-3 py-3 md:px-5">
              <span className="text-sm font-bold md:text-lg">{p.name}</span>
              <SmartImg src={p.logo.src} alt={p.logo.alt} fit="contain" position="right center" className="h-8 w-1/3 max-w-36 brightness-0 invert" placeholder="transparent" />
            </div>
          </div>
          <Pager views={views} i={i} set={set} />
          <div className="flex flex-wrap gap-2">
            {p.keywords.map((keyword) => (
              <span key={keyword} className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs">
                <Search />{keyword}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Projects() {
  return (
    <>
      {PROJECTS.map((p) => (
        <Project key={p.id} p={p} />
      ))}
    </>
  )
}
