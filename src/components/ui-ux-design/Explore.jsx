import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { UIUX_PAGE_LABELS } from '../../data/uiuxContent'
import LogoMark from '../LogoMark'
import { exploreTabs } from './content'
import Guides from './Guides'
import SmartImg from './SmartImg'
import { useCycle } from './useCycle'

/*
 * Dark closing section: heading, 4 tab pills, thumbnail rail on the left and a big preview card in the middle.
 * The preview auto-advances; click a tab or a thumbnail to jump. Tab contents → src/components/ui-ux-design/content.js
 */
export default function Explore() {
  const ref = useRef(null)
  const [tab, setTab] = useState(0)
  const [paused, setPaused] = useState(false)
  const items = exploreTabs[tab].items
  const [i, setI] = useCycle(ref, items.length, 3200, !paused)
  const cur = items[Math.min(i, items.length - 1)]
  const fit = exploreTabs[tab].fit

  useEffect(() => {
    setI(0)
  }, [tab, setI])

  const Card = cur.href ? 'a' : 'div'
  const cardProps = cur.href ? { href: cur.href, target: '_blank', rel: 'noreferrer', title: UIUX_PAGE_LABELS.visit } : {}

  return (
    <section ref={ref} data-cursor-theme="dark" className="relative z-10 overflow-hidden bg-ink text-white md:h-[136vh]">
      <Guides dark />

      <h2 className="relative z-[1] font-extrabold leading-[1.04] tracking-[-0.025em] md:absolute md:left-[16vw] md:top-[12vh] max-md:px-[calc(48px+5vw)] max-md:pt-14" style={{ fontSize: 'clamp(30px, 5.2vw, 96px)' }}>
        {UIUX_PAGE_LABELS.exploreTitle.map((l) => (
          <span key={l} className="block">
            {l}
          </span>
        ))}
      </h2>

      {/* tab pills */}
      <div className="z-20 flex max-w-full gap-1 overflow-x-auto rounded-full bg-white p-[3px] text-ink max-md:relative max-md:mx-[calc(48px+5vw)] max-md:mt-8 md:absolute md:left-[46.9vw] md:top-[46.4vh]">
        {exploreTabs.map((t, k) => (
          <button
            key={t.label}
            onClick={() => setTab(k)}
            className={`whitespace-nowrap rounded-full px-[1.05vw] py-[0.5vw] text-[clamp(11px,0.88vw,14px)] font-bold transition-colors max-md:px-4 max-md:py-2 ${k === tab ? 'bg-[#3b82f6] text-white' : 'hover:bg-[#dbe8ff]'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* panel */}
      <div className="bg-[#2a2928] max-md:hidden md:absolute md:left-[15.9vw] md:top-[49.4vh] md:h-[86.7vh] md:w-[68vw]" />

      {/* thumbnail rail */}
      <div className="z-10 flex flex-col items-center justify-between gap-2 rounded-[1vw] bg-white p-[0.9vw] max-md:relative max-md:mx-[calc(48px+5vw)] max-md:mt-6 max-md:flex-row max-md:justify-center max-md:rounded-xl max-md:p-3 md:absolute md:left-[12vw] md:top-[58vh] md:h-[71.4vh] md:w-[8vw]">
        {items.map((it, k) => (
          <button
            key={it.src}
            onClick={() => {
              setI(k)
              setPaused(true)
              setTimeout(() => setPaused(false), 6000)
            }}
            className={`aspect-square w-full overflow-hidden rounded-[0.5vw] border-[3px] transition-colors max-md:w-14 max-md:rounded-lg ${k === i ? 'border-[#2f6bff]' : 'border-transparent'}`}
          >
            <SmartImg src={it.src} alt={it.title} fit={fit} position="top" className="h-full w-full" placeholder="#eeeae3" />
          </button>
        ))}
      </div>

      {/* preview card */}
      <div className="z-10 max-md:relative max-md:mx-auto max-md:my-8 max-md:w-[72vw] md:absolute md:left-[38vw] md:top-[66.8vh] md:w-[23.8vw]" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
        <Card {...cardProps} className="relative block aspect-[214/256] overflow-hidden rounded-[1.1vw] bg-[#f5f3f0] text-ink max-md:rounded-2xl">
          <AnimatePresence mode="wait">
            <motion.div key={`${tab}-${i}`} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
              <div className="absolute inset-x-0 top-0 h-[52%] bg-[#e9e5dd]">
                <SmartImg src={cur.src} alt={cur.title} fit={fit} position="top" className={`h-full w-full ${fit === 'contain' ? 'p-[1.4vw] max-md:p-4' : ''}`} placeholder="#e9e5dd" />
              </div>
              <div className="absolute left-1/2 top-[52%] flex h-[2.3vw] w-[2.3vw] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[0.45vw] bg-brand text-white max-md:h-9 max-md:w-9 max-md:rounded-lg">
                <LogoMark className="h-[58%] w-[58%]" />
              </div>
              <div className="absolute inset-x-0 top-[60%] flex justify-center px-[10%]">
                <p className="text-center font-extrabold leading-[1.1] tracking-[-0.02em]" style={{ fontSize: 'clamp(15px, 1.55vw, 28px)' }}>
                  {cur.title}
                </p>
              </div>
              <p className="absolute inset-x-0 bottom-[5%] text-center text-[clamp(8px,0.62vw,11px)] font-bold">{cur.href ? `${UIUX_PAGE_LABELS.visit} ↗` : UIUX_PAGE_LABELS.exploreBrand}</p>
            </motion.div>
          </AnimatePresence>
        </Card>
      </div>
    </section>
  )
}
