import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { EASE_OUT, pageTitleMetrics } from '../../lib/layout'
import { useViewport } from '../../hooks/useViewport'
import { HERO_DEFAULT, WORK_HERO } from '../../data/workContent'
import { GROUPS } from './content'
import { GUIDE_DARK } from './Guides'

/*
 * Dark hero (reference: "Color").
 * Starts black (HERO_DEFAULT). Click one of the four colour chips and the whole hero re-colours:
 * background, the big square on top, the little bars and tiles, and a "lollipop" line grows from the chip.
 * Click the same chip again to go back to black.  Colours live in GROUPS / HERO_DEFAULT (src/data/workContent.js).
 */

export default function Hero({ title, handoff }) {
  const { w, h } = useViewport()
  const t = pageTitleMetrics(w, h)
  const compact = w < 900 || w < h
  const rail = w < 768 ? 44 : 50
  const inset = rail + Math.round(w * 0.045)
  const guides = compact ? ['29%', '52%', '65%', '88%'] : ['26%', '56%', '69%', '89%']
  const [i, setI] = useState(-1) // -1 = default black state
  const g = i < 0 ? { ...HERO_DEFAULT, bars: HERO_DEFAULT.bars, tiles: HERO_DEFAULT.tiles } : { bg: GROUPS[i].bg, sq: GROUPS[i].sq, blob: GROUPS[i].blob, bars: [GROUPS[i].dot, GROUPS[i].dot], tiles: [GROUPS[i].dot, GROUPS[i].sq], label: GROUPS[i].label, dot: GROUPS[i].dot }
  const tr = { duration: 0.8, ease: EASE_OUT }

  return (
    <motion.section data-cursor-theme="dark" className="relative overflow-hidden" style={{ height: compact ? 'clamp(420px, min(100svh, 170vw), 960px)' : '100vh' }} animate={{ backgroundColor: g.bg }} initial={false} transition={tr}>
      <span className="absolute inset-y-0 left-[50px] w-px max-md:left-[44px]" style={{ background: GUIDE_DARK }} />
      {guides.map((y, k) => (
        <motion.span key={y} className="absolute left-[50px] right-0 h-px origin-left" style={{ left: rail, top: y, background: GUIDE_DARK }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.4 + k * 0.15, duration: 1.3, ease: EASE_OUT }} />
      ))}
      {['28%', '40%', '58%', '84%'].map((x) => (
        <span key={x} className="absolute inset-y-0 w-px max-md:hidden" style={{ left: x, background: GUIDE_DARK }} />
      ))}

      {/* top bars */}
      <motion.span style={compact ? { left: rail, width: '19%' } : undefined} className="absolute left-[3.5%] top-0 h-[1.6%] w-[24%]" animate={{ backgroundColor: g.bars[0] }} transition={tr} />
      <motion.span className="absolute left-[68%] top-0 h-[1.6%] w-[16%]" animate={{ backgroundColor: g.bars[1] }} transition={tr} />

      {/* big square with blob */}
      <motion.div className="absolute left-[28%] top-0 grid h-[24%] w-[12%] place-items-center" style={compact ? { left: '37%', width: 'min(30vw, 29svh, 278px)', height: 'auto', aspectRatio: 1 } : undefined} animate={{ backgroundColor: g.sq, y: 0 }} initial={{ y: '-100%' }} transition={{ ...tr, y: { duration: 1, ease: EASE_OUT, delay: 0.3 } }}>
        <motion.span className="block h-[62%] w-[56%]" style={{ borderRadius: '46% 54% 50% 50% / 54% 46% 54% 46%' }} animate={{ backgroundColor: g.blob, rotate: [0, 8, -6, 0] }} transition={{ backgroundColor: tr, rotate: { duration: 6, repeat: Infinity, ease: 'easeInOut' } }} />
      </motion.div>

      <motion.h1
        className="pointer-events-none absolute z-10 select-none whitespace-nowrap font-bold leading-none tracking-[-0.02em] text-white"
        style={{ left: compact ? inset : t.left, top: compact ? '42%' : t.centerY, fontSize: compact ? 'min(13vw, 10svh, 76px)' : t.fontSize, y: '-50%' }}
        initial={handoff ? false : { opacity: 0, filter: 'blur(8px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ delay: 0.15, duration: 0.8, ease: EASE_OUT }}
      >
        {title}
      </motion.h1>

      {/* chips + lollipop */}
      <div className="absolute z-10" style={compact ? { left: inset, right: '4.5vw', top: '52%', height: '13%' } : { left: '58%', top: '56%', width: '26%', height: '13%' }}>
        <motion.div className="flex h-full" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8, ease: EASE_OUT }}>
          {GROUPS.map((x, k) => (
            <button key={x.id} type="button" aria-label={x.label} aria-pressed={k === i} onClick={() => setI((cur) => (cur === k ? -1 : k))} className="relative grid min-w-0 flex-1 place-items-center" style={{ background: x.chip }}>
              <span className="grid aspect-square place-items-center" style={{ height: compact ? 'auto' : '58%', width: compact ? 'min(62%, 7svh, 68px)' : 'auto', background: x.dot, borderRadius: '42% 58% 50% 50% / 52% 46% 54% 48%' }}>
                {k === i && <span className="h-[34%] w-[34%] rounded-full border-2 border-white/90" />}
              </span>
            </button>
          ))}
        </motion.div>
        <AnimatePresence mode="wait">
          {i >= 0 && <motion.span key={i} className="pointer-events-none absolute bottom-full origin-bottom" style={{ left: `${(i + 0.5) * 25}%`, width: 1, height: compact ? '16%' : '24vh', background: 'rgba(255,255,255,0.7)' }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease: EASE_OUT }}>
            <span className="absolute -left-[8px] -top-[8px] block h-[17px] w-[17px] rounded-full" style={{ background: g.dot }} />
          </motion.span>}
        </AnimatePresence>
        <p className="absolute left-0 top-[calc(100%+12px)] text-[clamp(9px,0.75vw,12px)] font-semibold text-white/70" style={compact ? { width: '100%', fontSize: 'clamp(12px, 2.5vw, 16px)', lineHeight: 1.4 } : { whiteSpace: 'nowrap' }}>
          {i >= 0 ? `${g.label} · ` : ''}{WORK_HERO.hint}
        </p>
      </div>

      {/* bottom tiles */}
      <motion.span className="absolute left-[30%] top-[89%] h-[12%] w-[14%] rounded-t-[1.2vw]" style={compact ? { top: '88%', width: '20%' } : undefined} animate={{ backgroundColor: g.tiles[0] }} transition={tr} />
      <motion.span className="absolute left-[84%] top-[89%] h-[12%] w-[16%] rounded-t-[1.2vw]" style={compact ? { top: '88%', left: '74%', width: '26%' } : undefined} animate={{ backgroundColor: g.tiles[1] }} transition={tr} />
    </motion.section>
  )
}
