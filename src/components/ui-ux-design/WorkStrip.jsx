import { motion } from 'framer-motion'
import { EASE_OUT } from '../../lib/layout'
import { WORK_DETAIL_SECTION } from '../../data/uiuxContent'
import { stripShots } from './content'
import Guides, { GUIDE_LIGHT } from './Guides'
import SectionHead from './SectionHead'
import SmartImg from './SmartImg'

/* One wide grey tile with seven overlapping pictures, tallest in the middle. l / w / h are vw. */
const SLOTS = [
  { l: 0, w: 5.3, h: 10.4 },
  { l: 5.3, w: 9.1, h: 15.8 },
 { l: 14.4, w: 11.8, h: 22.2 },
  { l: 26.2, w: 23.4, h: 30.1 },
 { l: 49.6, w: 9.4, h: 22.2 },
{ l: 59.0, w: 9.9, h: 15.8 },
{ l: 68.9, w: 7.2, h: 10.6 },
]

export default function WorkStrip() {
  const mid = stripShots[3]
  return (
    <section className="relative z-10 overflow-hidden rounded-b-[64px] bg-white pb-[6vw] max-md:rounded-b-[40px]">
      <Guides />
      <SectionHead title={WORK_DETAIL_SECTION.eyebrow} text={WORK_DETAIL_SECTION.subtitle} minH="33vh" />

      <div className="relative border-b" style={{ borderColor: GUIDE_LIGHT }}>
        {/* desktop: exact collage */}
        <div className="relative mx-[9vw] h-[40vw] bg-[#f5f3f0] max-md:hidden">
          {SLOTS.map((s, i) => (
            <motion.div
              key={i}
              className="absolute top-1/2 overflow-hidden"
              style={{ left: `${s.l}vw`, width: `${s.w}vw`, height: `${s.h}vw`, y: '-50%', zIndex: i === 3 ? 2 : 1 }}
              initial={{ opacity: 0, scale: 0.86 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.9, delay: Math.abs(i - 3) * 0.1, ease: EASE_OUT }}
            >
              <SmartImg src={stripShots[i].src} alt={stripShots[i].alt} position="top" className="h-full w-full" />
            </motion.div>
          ))}
        </div>
        <p className="mx-[9vw] flex h-[3vw] items-center justify-center text-[clamp(9px,0.78vw,13px)] font-medium text-[#4b8df0] max-md:hidden">{mid.alt}</p>

        {/* mobile: swipe row */}
        <div className="ml-[calc(48px+5vw)] flex snap-x gap-3 overflow-x-auto bg-[#f5f3f0] py-5 pl-4 pr-6 md:hidden">
          {stripShots.map((s) => (
            <SmartImg key={s.src} src={s.src} alt={s.alt} position="top" className="h-64 w-40 shrink-0 snap-center" />
          ))}
        </div>
      </div>
    </section>
  )
}
