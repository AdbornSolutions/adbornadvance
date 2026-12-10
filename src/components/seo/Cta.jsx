import { motion } from 'framer-motion'
import { EASE_OUT } from '../../lib/layout'
import { SEO_CTA } from '../../data/seoContent'
import { siteConfig } from '../../data/siteConfig'
import Guides from './Guides'

/* Closing call-to-action on dark. The button opens a mail to siteConfig.email. */
export default function Cta() {
  return (
    <section data-cursor-theme="dark" className="relative z-10 flex min-h-[80vh] items-center overflow-hidden bg-ink py-[14vh] text-white">
      <Guides dark panel={false} />
      <div className="relative z-[1] mx-[9.2vw] max-md:ml-[calc(44px+5vw)] max-md:mr-[5vw]">
        <motion.h2 className="max-w-[60vw] font-bold leading-[1.04] tracking-[-0.025em] max-md:max-w-none" style={{ fontSize: 'clamp(32px,5.2vw,96px)' }} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-15%' }} transition={{ duration: 1, ease: EASE_OUT }}>
          {SEO_CTA.title} <span className="text-[#8fa9ff]">{SEO_CTA.highlight}</span>
        </motion.h2>
        <p className="mt-6 max-w-[34vw] text-[clamp(13px,1.15vw,19px)] leading-[1.5] text-[#c8c6c3] max-md:max-w-none">{SEO_CTA.text}</p>
        <motion.a href={`mailto:${siteConfig.email}`} className="mt-10 inline-flex items-center gap-3 rounded-full bg-brand px-[2vw] py-[1vw] text-[clamp(13px,1.05vw,17px)] font-bold text-white max-md:px-6 max-md:py-3" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.2 }}>
          {SEO_CTA.button}
          <span aria-hidden>→</span>
        </motion.a>
      </div>
    </section>
  )
}
