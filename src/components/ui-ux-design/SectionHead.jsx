import { motion } from 'framer-motion'
import { EASE_OUT } from '../../lib/layout'
import { GUIDE_LIGHT } from './Guides'

/* Big title on the left, small grey description on the right, hairline underneath. */
export default function SectionHead({ title, text, minH = '33vh', padTop = 0 }) {
  return (
    <header className="relative z-[1] border-b" style={{ borderColor: GUIDE_LIGHT, minHeight: minH, paddingTop: padTop }}>
      <div className="mx-[9vw] grid h-full grid-cols-3 items-center gap-x-[1.8vw] max-md:mx-[calc(48px+5vw)] max-md:block max-md:py-10" style={{ minHeight: `calc(${minH} - ${padTop})` }}>
        <motion.h2
          className="col-span-2 font-extrabold leading-[1] tracking-[-0.025em] text-ink"
          style={{ fontSize: 'clamp(34px, 5.2vw, 96px)' }}
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-12%' }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
        >
          {title}
        </motion.h2>
        <motion.p
          className="text-[clamp(12px,0.9vw,15px)] leading-[1.55] text-[#666] max-md:mt-4"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-12%' }}
          transition={{ duration: 0.9, delay: 0.1, ease: EASE_OUT }}
        >
          {text}
        </motion.p>
      </div>
    </header>
  )
}
