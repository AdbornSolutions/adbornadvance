import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { EASE_OUT } from '../../lib/layout'
import { PROJECTS } from '../../data/seoContent'
import Guides from './Guides'
import SmartImg from './SmartImg'
import { projectViews } from './content'

/*
 * Dark "Planes" section, one block per project.
 *   left   : number, name, tagline, paragraphs
 *   centre : white card whose image changes (Results / Google screenshots) + keyword chips as a small popover
 *   right  : pager (click, or it cycles by itself until you pick one)
 */
const CYCLE_MS = 3600

const Search = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-4-4" />
  </svg>
)

function Pager({ views, i, set }) {
  return (
    <div className="absolute right-[9vw] top-1/2 z-[2] flex -translate-y-1/2 flex-col gap-[0.5vw] rounded-[1.1vw] bg-white p-[0.55vw] shadow-[0_10px_30px_rgba(0,0,0,0.35)] max-md:right-[4vw] max-md:top-[auto] max-md:bottom-[18vh] max-md:translate-y-0 max-md:gap-1 max-md:rounded-xl max-md:p-1.5">
      {views.map((v, k) => (
        <button key={v.key} onClick={() => set(k, true)} className={`grid place-items-center rounded-[0.7vw] border px-[0.8vw] py-[1.4vw] text-[clamp(9px,0.75vw,12px)] font-bold transition-colors max-md:rounded-lg max-md:px-3 max-md:py-3 ${k === i ? 'border-brand bg-brand text-white' : 'border-[#e3e6ee] bg-[#f4f5f8] text-brand hover:bg-[#dbe6fb]'}`} style={{ minWidth: 'clamp(54px,5.2vw,86px)' }}>
          <span
            className={`rounded-full border px-[0.6vw] py-[0.18vw] ${k === i ? 'border-white/80' : 'border-[#53627c]'}`}
            style={{ color: k === i ? '#fff' : '#26334f' }}
          >
            {v.label}
          </span>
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
    <section ref={ref} id={p.id} data-cursor-theme="dark" className="relative z-10 min-h-screen overflow-hidden bg-ink text-white">
      <Guides dark panel={false} />
      <div className="relative z-[1] grid min-h-screen grid-cols-[25.5vw_1fr] items-center gap-x-[3vw] py-[7vh] pl-[9.2vw] pr-[9vw] max-md:block max-md:py-[12vh] max-md:pl-[calc(44px+5vw)] max-md:pr-[5vw]">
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

        {/* panel + card */}
        <div className="relative mr-[7vw] grid h-[76vh] place-items-center bg-[#2a2829] max-md:mr-0 max-md:mt-10 max-md:h-[56vh]">
          <motion.div className="relative w-[68%] overflow-hidden bg-white text-ink shadow-[0_20px_50px_rgba(0,0,0,0.4)]" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-15%' }} transition={{ duration: 1, delay: 0.1, ease: EASE_OUT }}>
            <div className="relative aspect-[1.55] overflow-hidden bg-[#e9e7e1]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div key={v.key} className="absolute inset-0" initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease: EASE_OUT }}>
                  <SmartImg src={v.src} alt={v.alt} className="h-full w-full" />
                </motion.div>
              </AnimatePresence>
              {/* keyword popover (like the Edit / Copy link menu) */}
              <div className="absolute bottom-[8%] right-[5%] z-[2] w-[44%] overflow-hidden rounded-[0.5vw] bg-white/95 shadow-[0_6px_18px_rgba(0,0,0,0.25)] max-md:rounded-md">
                {p.keywords.map((k) => (
                  <div key={k} className="flex items-center gap-[0.5vw] px-[0.8vw] py-[0.55vw] text-[clamp(8px,0.7vw,12px)] font-bold text-ink max-md:gap-1.5 max-md:px-2 max-md:py-1.5 [&+&]:bg-[#ececec]">
                    <span className="shrink-0 text-ink"><Search /></span>
                    <span className="truncate">{k}</span>
                  </div>
                ))}
                <span className="block bg-[#8a6a00] px-[0.8vw] py-[0.25vw] text-[clamp(7px,0.6vw,10px)] font-bold text-white">{v.label}</span>
              </div>
            </div>
            <div className="flex items-center justify-between gap-4 px-[1.6vw] py-[1.1vw] max-md:px-3 max-md:py-2">
              <span className="text-[clamp(11px,1.15vw,19px)] font-extrabold leading-tight">{p.name}</span>
              <div className="h-[clamp(20px,2.6vw,42px)] w-[clamp(52px,6.5vw,104px)] shrink-0">
                <SmartImg src={p.logo.src} alt={p.logo.alt} fit="contain" position="right center" className="h-full w-full" placeholder="transparent" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <Pager views={views} i={i} set={set} />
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
