import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { uiux } from '../../data/graphic'
import { EASE_OUT } from '../../lib/layout'
import GridLines from './GridLines'
import SmartImg from './SmartImg'

/* Dark closing section: folder-style tabs (hover or click switches), 2-image pager, footer links. */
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
    <section className="relative bg-ink text-white" style={{ minHeight: '78vw' }}>
      <GridLines theme="dark" v={[64, '16.4vw', '84.2vw']} h={['3vw']} />

      <motion.h2
        className="absolute font-bold leading-[1.1] tracking-[-0.015em]"
        style={{ left: '16.4vw', top: '9vw', fontSize: 'clamp(20px, 2.35vw, 46px)' }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.9, ease: EASE_OUT }}
      >
        {lines.map((l) => (
          <span key={l} className="block">
            {l}
          </span>
        ))}
      </motion.h2>

      <div className="absolute" style={{ left: '16.4vw', top: '19vw', width: '67.8vw' }} role="tablist">
        {/* tabs */}
        <div className="flex">
          {tabs.map((t, i) => (
            <button
              key={t.label}
              role="tab"
              aria-selected={i === tab}
              onMouseEnter={() => pick(i)}
              onFocus={() => pick(i)}
              onClick={() => pick(i)}
              className="relative flex items-center justify-center rounded-t-[0.6vw] border border-b-0 text-[clamp(11px,0.95vw,16px)] font-semibold transition-colors duration-300"
              style={{ width: '12.3vw', height: '3.3vw', background: i === tab ? t.color : 'transparent', borderColor: 'rgba(255,255,255,0.7)', zIndex: i === tab ? 2 : 1, marginBottom: i === tab ? -1 : 0, marginRight: -1 }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* pager */}
        <div className="absolute right-0 top-[1vw] flex gap-1">
          {cur.images.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              aria-label={`Image ${i + 1}`}
              className="flex h-[1.3vw] min-h-[20px] w-[1.3vw] min-w-[20px] items-center justify-center rounded-full text-[clamp(9px,0.75vw,12px)] font-semibold transition-colors duration-300"
              style={{ background: i === slide ? '#d9d9d9' : '#5a5a5a', color: i === slide ? '#111' : '#fff' }}
            >
              {i + 1}
            </button>
          ))}
        </div>

        {/* panel */}
        <motion.div className="relative rounded-b-[0.6vw] rounded-tr-[0.6vw] border" style={{ padding: '4.4vw', borderColor: 'rgba(255,255,255,0.7)' }} animate={{ backgroundColor: cur.color }} transition={{ duration: 0.45 }}>
          <div className="relative w-full overflow-hidden" style={{ aspectRatio: 1.7 }}>
            <AnimatePresence mode="wait">
              <motion.div key={`${tab}-${slide}`} className="absolute inset-0" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                <SmartImg src={cur.images[slide]} alt={cur.label} className="h-full w-full" placeholder="rgba(255,255,255,0.12)" />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      <ul className="absolute bottom-[3vw] m-0 flex list-none justify-between p-0 text-[clamp(9px,0.78vw,13px)] text-white/80" style={{ left: '16.4vw', width: '67.8vw' }}>
        {uiux.footerLinks.map((l) => (
          <li key={l}>
            <a href="#" onClick={(e) => e.preventDefault()} className="text-inherit no-underline hover:text-white">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
