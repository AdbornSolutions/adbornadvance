import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { EASE_OUT } from '../../lib/layout'
import { CLIENTS, CLIENTS_HEAD } from '../../data/metaAdsContent'
import Guides from './Guides'
import SmartImg from './SmartImg'

/*
 * Dark section: tabs (one per client) → dashboard screenshot with numbered annotations.
 * Hover / tap an annotation to read it. The screenshot fades in with a shimmer while loading.
 */
function Shot({ c }) {
  const [loaded, setLoaded] = useState(false)
  const [on, setOn] = useState(0)
  return (
    <div className="relative w-full overflow-hidden bg-black" style={{ aspectRatio: `${c.image.w} / ${c.image.h}` }}>
      {!loaded && <span className="absolute inset-0 animate-pulse bg-gradient-to-r from-[#1b1819] via-[#2c2a2b] to-[#1b1819]" />}
      <motion.div className="absolute inset-0" initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, ease: EASE_OUT }}>
        <SmartImg src={c.image.src} alt={c.image.alt} position="top" className="h-full w-full" placeholder="#1b1819" />
        <img src={c.image.src} alt="" className="hidden" onLoad={() => setLoaded(true)} onError={() => setLoaded(true)} />
      </motion.div>
      {c.points.map((pt, i) => (
        <button key={i} type="button" className="absolute z-[2]" style={{ left: `${pt.x}%`, top: `${pt.y}%` }} onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)} aria-label={pt.title}>
          <motion.span className="relative grid h-[clamp(16px,1.5vw,24px)] w-[clamp(16px,1.5vw,24px)] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#2f6bff] text-[clamp(8px,0.7vw,11px)] font-bold text-white" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.6 + i * 0.15, type: 'spring', stiffness: 300, damping: 16 }}>
            {i + 1}
            <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#2f6bff]/50" />
          </motion.span>
          <AnimatePresence>
            {on === i && (
              <motion.span className={`absolute top-[clamp(10px,1vw,16px)] z-10 w-[clamp(150px,15vw,240px)] bg-white p-[0.7vw] text-left text-ink shadow-[0_8px_24px_rgba(0,0,0,0.4)] ${pt.x > 60 ? 'right-0' : 'left-0 -translate-x-1/4'} ${pt.y > 70 ? '!top-auto bottom-[clamp(14px,1.4vw,22px)]' : ''}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                <b className="block text-[clamp(10px,0.9vw,14px)] leading-tight">{pt.title}</b>
                <span className="mt-1 block text-[clamp(9px,0.78vw,12px)] leading-snug text-[#6b6862]">{pt.text}</span>
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      ))}
    </div>
  )
}

export default function Clients() {
  const [t, setT] = useState(0)
  const c = CLIENTS[t]
  return (
    <section data-cursor-theme="dark" className="relative z-10 overflow-hidden bg-ink py-[12vh] text-white">
      <Guides dark panel={false} />
      <div className="relative z-[1] mx-[9.2vw] max-md:ml-[calc(44px+5vw)] max-md:mr-[5vw]">
        <motion.h2 className="max-w-[46vw] font-bold leading-[1.08] tracking-[-0.02em] max-md:max-w-none" style={{ fontSize: 'clamp(26px,3.5vw,66px)' }} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-15%' }} transition={{ duration: 1, ease: EASE_OUT }}>
          {CLIENTS_HEAD.title}
        </motion.h2>

        <div className="mt-[7vh] flex flex-col items-center">
          <div className="mb-[1.4vw] flex max-w-full flex-wrap justify-center gap-[2px] rounded-[0.5vw] bg-white/10 p-[3px] max-md:rounded-lg">
            {CLIENTS.map((x, i) => (
              <button key={x.id} onClick={() => setT(i)} className={`relative rounded-[0.35vw] px-[1vw] py-[0.45vw] text-[clamp(10px,0.85vw,14px)] font-semibold max-md:rounded-md max-md:px-3 max-md:py-1.5 ${i === t ? 'text-ink' : 'text-white/70 hover:text-white'}`}>
                {i === t && <motion.span layoutId="clientTab" className="absolute inset-0 rounded-[0.35vw] bg-white max-md:rounded-md" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                <span className="relative z-10" style={{ color: i === t ? '#1b1819' : 'rgba(255,255,255,0.82)' }}>{x.tab}</span>
              </button>
            ))}
          </div>

          <div className="w-full max-w-[64vw] max-md:max-w-none">
            <AnimatePresence mode="wait">
              <motion.div key={c.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4, ease: EASE_OUT }}>
                <Shot c={c} />
                <div className="mt-[1.2vw] flex flex-wrap items-end justify-between gap-4 text-[clamp(10px,0.85vw,13px)] text-white/60">
                  <span><b className="text-white">{c.name}</b> · {c.range}</span>
                  <span className="flex gap-[2.4vw]">
                    {c.stats.map((s) => (
                      <span key={s.label} className="text-right">
                        <b className="block text-[clamp(14px,1.6vw,26px)] leading-none text-white">{s.value}</b>
                        {s.label}
                      </span>
                    ))}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="mt-[3vh] w-full max-w-[64vw] text-right text-[clamp(9px,0.75vw,12px)] text-white/45 max-md:max-w-none">{CLIENTS_HEAD.hint}</p>
        </div>
      </div>
    </section>
  )
}
