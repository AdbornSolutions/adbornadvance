import { motion } from 'framer-motion'
import { EASE_OUT } from '../../lib/layout'
import { SHOWCASE, SHOWCASE_HEAD } from '../../data/workContent'
import Guides from './Guides'
import SmartImg from './SmartImg'

/*
 * "Matching color to imagery": three cells (portfolio, e-commerce, software). Hover paints the cell in its colour and
 * shows a tag; the image lifts a little. Each cell is a link (SHOWCASE in src/data/workContent.js).
 */
export default function Showcase() {
  return (
    <section className="relative z-10 overflow-hidden bg-white">
      <Guides panel={false} />
      <div className="relative z-[1] mx-[9.2vw] max-md:ml-[calc(44px+5vw)] max-md:mr-[5vw]">
        <div className="grid grid-cols-[1fr_0.5fr] items-end gap-x-[4vw] border-b border-[#d6e4fb] pb-[4vh] pt-[12vh] max-md:block">
          <motion.h2 className="font-bold leading-[1.05] tracking-[-0.02em] text-ink" style={{ fontSize: 'clamp(28px,3.4vw,62px)' }} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-12%' }} transition={{ duration: 0.9, ease: EASE_OUT }}>
            {SHOWCASE_HEAD.title}
          </motion.h2>
          <p className="text-[clamp(10px,0.8vw,13px)] leading-[1.5] text-[#6b6862] max-md:mt-4">{SHOWCASE_HEAD.text}</p>
        </div>

        <div className="grid grid-cols-3 max-md:grid-cols-1">
          {SHOWCASE.map((c, i) => (
            <motion.a key={c.label} href={c.url} target="_blank" rel="noreferrer" className="group relative flex h-[62vh] items-center justify-center border-r border-[#d6e4fb] last:border-r-0 max-md:h-[52vh] max-md:border-b max-md:border-r-0" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10%' }} transition={{ duration: 0.9, delay: i * 0.12, ease: EASE_OUT }} whileHover="on">
              <motion.span className="absolute inset-0" style={{ background: c.color }} variants={{ on: { opacity: 1 } }} initial={{ opacity: 0 }} transition={{ duration: 0.45 }} />
              <motion.div className="relative z-[1] h-[58%] w-[58%] shadow-[0_14px_30px_rgba(0,0,0,0.18)]" variants={{ on: { y: -10, scale: 1.04 } }} transition={{ duration: 0.5, ease: EASE_OUT }}>
                <SmartImg src={c.image} alt={`${c.label}: ${c.site}`} className="h-full w-full" position="top" />
                <motion.span className="absolute bottom-[6%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-[0.9vw] py-[0.3vw] text-[clamp(9px,0.75vw,12px)] font-bold text-white max-md:px-3 max-md:py-1" initial={{ opacity: 0, y: 8 }} variants={{ on: { opacity: 1, y: 0 } }} transition={{ duration: 0.3 }}>
                  {c.tag}
                </motion.span>
              </motion.div>
              <span className="absolute bottom-[4vh] left-0 right-0 z-[1] px-[1.4vw] text-center text-[clamp(10px,0.85vw,14px)] font-semibold text-ink">
                {c.label} <span className="text-[#6b6862]">· {c.site} ↗</span>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
      <div className="h-[8vh]" />
    </section>
  )
}
