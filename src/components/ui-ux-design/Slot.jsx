import { useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Pill from './Pill'
import SmartImg from './SmartImg'
import { useCycle } from './useCycle'

/*
 * One tile (grey area + blue caption underneath). With several `items` it cross-fades between them,
 * pill + caption follow the visible one.   inset="video" → 16:9 picture centred inside the tile.
 */
export default function Slot({ items, area = 'h-[17vw]', inset = 'fill', offset = 0, ms = 3400 }) {
  const ref = useRef(null)
  const [i] = useCycle(ref, items.length, ms, true, offset)
  const cur = items[i]

  return (
    <figure ref={ref} className="m-0">
      <div className={`relative overflow-hidden bg-[#f5f3f0] ${area} max-md:h-[62vw]`}>
        <Pill>{cur.title}</Pill>
        <AnimatePresence>
          <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
            {inset === 'video' ? (
              <SmartImg src={cur.src} alt={cur.title} className="absolute left-1/2 top-[7.5vw] aspect-video w-[46vw] -translate-x-1/2 rounded-[0.4vw] max-md:top-[18vw] max-md:w-[84%] max-md:rounded-md" placeholder="#1b1819" />
            ) : (
              <SmartImg src={cur.src} alt={cur.title} fit="contain" className="h-full w-full p-[2.4vw] max-md:p-6" placeholder="#f5f3f0" />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <figcaption className="flex h-[2.4vw] items-center text-[clamp(9px,0.78vw,13px)] font-medium text-[#4b8df0] max-md:h-9 max-md:text-[12px]">{cur.caption}</figcaption>
    </figure>
  )
}
