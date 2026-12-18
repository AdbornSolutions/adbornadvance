import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { uiux } from '../../data/graphic'
import { EASE_OUT } from '../../lib/layout'
import GridLines from './GridLines'
import SmartImg from './SmartImg'

/* Editorial closing showcase: category tabs select a brand area and the pager swaps its images. */
export default function StrategyTabs() {
  const { lines, tabs } = uiux.strategy
  const [tab, setTab] = useState(0)
  const [slide, setSlide] = useState(0)
  const cur = tabs[tab]

  const pick = (i) => {
    setTab(i)
    setSlide(0)
  }

  return (
    <div className="relative z-10 bg-ink">
    <section className="relative isolate overflow-hidden rounded-b-[64px] bg-ink py-[clamp(76px,11vh,150px)] text-white max-md:rounded-b-[40px]">
      <GridLines theme="dark" v={[64, '16.4vw', '50vw', '84.2vw']} h={['8vh', '48vh', '92vh']} />

      <div className="relative z-[1] ml-[16.4vw] mr-[15.8vw] max-md:ml-[calc(44px+5vw)] max-md:mr-[4vw]">
        <motion.h2
          className="max-w-[19ch] font-bold leading-[1.03] tracking-[-0.035em]"
          style={{ fontSize: 'clamp(30px, 4.1vw, 68px)' }}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
        >
          {lines.map((line) => <span key={line} className="block">{line}</span>)}
        </motion.h2>

        <div className="mt-8 md:mt-16" role="tablist" aria-label="Graphic design categories">
          <div className="flex flex-wrap items-end justify-between gap-x-5 gap-y-3 border-b border-white/30">
            <div className="flex min-w-0 flex-1 max-lg:basis-full max-lg:justify-between max-lg:gap-2 max-sm:text-[clamp(11px,3.5vw,14px)]">
              {tabs.map((item, i) => (
                <button
                  key={item.label}
                  id={`graphic-tab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={i === tab}
                  aria-controls="graphic-tab-panel"
                  onClick={() => pick(i)}
                  className="relative min-w-0 flex-1 px-2 py-4 text-left text-xs font-semibold transition-colors duration-300 sm:px-5 sm:py-5 sm:text-sm max-lg:flex-none max-lg:px-0 max-lg:whitespace-nowrap md:flex-none md:text-base"
                  style={{ color: i === tab ? '#fff' : 'rgba(255,255,255,0.58)' }}
                >
                  {item.label}
                  <motion.span
                    className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left"
                    animate={{ scaleX: i === tab ? 1 : 0, backgroundColor: item.color }}
                    transition={{ duration: 0.3, ease: EASE_OUT }}
                  />
                </button>
              ))}
            </div>
            <div className="ml-auto flex items-center gap-2 pb-3" aria-label="Showcase image">
              {cur.images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSlide(i)}
                  aria-label={`Show ${cur.label} image ${i + 1}`}
                  aria-pressed={i === slide}
                  className="grid h-8 min-w-8 place-items-center rounded-full border px-2 text-xs font-semibold transition-colors duration-300"
                  style={{
                    borderColor: i === slide ? cur.color : 'rgba(255,255,255,0.28)',
                    backgroundColor: i === slide ? cur.color : 'transparent',
                    color: '#fff',
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            id="graphic-tab-panel"
            role="tabpanel"
            aria-labelledby={`graphic-tab-${tab}`}
            className="relative mt-5 overflow-hidden p-[clamp(12px,4.5vw,64px)]"
            animate={{ backgroundColor: cur.color }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          >
            <div className="relative aspect-[0.82] w-full overflow-hidden bg-black/10 sm:aspect-[1.25] md:aspect-[1.7]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${tab}-${slide}`}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.025 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.42, ease: EASE_OUT }}
                >
                  <SmartImg src={cur.images[slide]} alt={`${cur.label} design example ${slide + 1}`} className="h-full w-full" placeholder="rgba(255,255,255,0.12)" />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
    </div>
  )
}
