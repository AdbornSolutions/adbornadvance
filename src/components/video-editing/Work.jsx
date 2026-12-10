import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { EASE_OUT } from '../../lib/layout'
import { WORK_SECTION } from '../../data/videoEditingContent'
import Guides, { GUIDE_LIGHT } from './Guides'
import { FEATURED_WORK } from './content'

/*
 * "Our Work" 2-column grid (reference: "Motion Principles").
 * Tile: first frame shows; hover → the clip plays and the tile art lifts, caption + info dot underneath.
 * Click → full video in a lightbox.  Which / how many videos: FEATURED in ./content.js
 */
function Tile({ v, i, open }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (on) el.play().catch(() => {})
    else {
      el.pause()
      el.currentTime = 0.1
    }
  }, [on])
  const tall = v.type === 'tall'
  return (
    <motion.button
      type="button"
      onClick={() => open(v)}
      onPointerEnter={() => setOn(true)}
      onPointerLeave={() => setOn(false)}
      onFocus={() => setOn(true)}
      onBlur={() => setOn(false)}
      className="group relative block w-full text-left"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.9, delay: (i % 2) * 0.12, ease: EASE_OUT }}
    >
      <div className={`relative w-full overflow-hidden bg-[#1b1819] ${tall ? 'aspect-[9/10]' : 'aspect-[16/11]'}`}>
        <motion.video ref={ref} src={`${v.preview}#t=0.1`} muted loop playsInline preload="metadata" className="h-full w-full object-cover" animate={{ scale: on ? 1.06 : 1 }} transition={{ duration: 0.8, ease: EASE_OUT }} onError={(e) => (e.currentTarget.style.opacity = 0)} />
        <span className="absolute bottom-[5%] left-[4%] right-[4%] truncate text-[clamp(9px,0.7vw,11px)] font-semibold text-white/50 group-hover:hidden">{v.preview}</span>
        {/* play badge */}
        <motion.span className="absolute right-[4%] top-[5%] grid h-[clamp(28px,2.8vw,46px)] w-[clamp(28px,2.8vw,46px)] place-items-center rounded-full bg-white text-ink" animate={{ scale: on ? 1 : 0.8, opacity: on ? 1 : 0.85 }} transition={{ duration: 0.3 }}>
          <svg width="12" height="12" viewBox="0 0 10 10"><path d="M2 1l7 4-7 4z" fill="currentColor" /></svg>
        </motion.span>
        {/* sliding caption sheet */}
        <motion.div className="absolute inset-x-0 bottom-0 bg-[#f6f4f0] px-[4%] py-[3%] text-[clamp(10px,0.9vw,14px)] leading-snug text-[#6b6862]" initial={false} animate={{ y: on ? '0%' : '101%' }} transition={{ duration: 0.5, ease: EASE_OUT }}>
          {WORK_SECTION.subtitle}
        </motion.div>
      </div>
      <div className="mt-[0.9vw] flex items-center justify-between text-[clamp(11px,0.9vw,15px)] font-bold text-ink max-md:mt-2">
        <span>{v.client}</span>
        <motion.span className="grid h-[15px] w-[15px] place-items-center rounded-full border border-brand text-[9px] text-brand" animate={{ rotate: on ? 90 : 0 }}>
          i
        </motion.span>
      </div>
    </motion.button>
  )
}

function Lightbox({ v, close }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [close])
  return (
    <motion.div className="fixed inset-0 z-[60] grid place-items-center bg-black/85 p-[5vw]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} data-cursor-hide>
      <motion.video src={v.video} controls autoPlay playsInline className="max-h-[86vh] max-w-full bg-black shadow-2xl" initial={{ scale: 0.92 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} transition={{ duration: 0.4, ease: EASE_OUT }} onClick={(e) => e.stopPropagation()} />
      <button onClick={close} className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white text-ink" aria-label="Close">✕</button>
    </motion.div>
  )
}

export default function Work() {
  const [vid, setVid] = useState(null)
  return (
    <section id="work" className="relative z-10 bg-white pb-[10vh]">
      <Guides panel={false} />
      <div className="relative z-[1] mx-[9.2vw] max-md:ml-[calc(44px+5vw)] max-md:mr-[5vw]">
        <header className="border-b pb-[3vh] pt-[14vh]" style={{ borderColor: GUIDE_LIGHT }}>
          <motion.span className="mb-4 block text-[clamp(10px,0.8vw,13px)] font-semibold text-brand" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            {WORK_SECTION.eyebrow}
          </motion.span>
          <motion.h2 className="font-extrabold leading-[1] tracking-[-0.025em] text-ink" style={{ fontSize: 'clamp(34px,5.2vw,96px)' }} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-12%' }} transition={{ duration: 0.9, ease: EASE_OUT }}>
            {WORK_SECTION.title} <span className="text-brand">{WORK_SECTION.highlight}</span>
          </motion.h2>
        </header>
        <div className="mt-[5vh] grid grid-cols-2 gap-x-[1.2vw] gap-y-[3.5vw] max-md:grid-cols-1 max-md:gap-y-8">
          {FEATURED_WORK.map((v, i) => (
            <Tile key={v.id} v={v} i={i} open={setVid} />
          ))}
        </div>
      </div>
      <AnimatePresence>{vid && <Lightbox v={vid} close={() => setVid(null)} />}</AnimatePresence>
    </section>
  )
}
