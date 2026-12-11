import { useRef, useState } from 'react'
import { AnimatePresence, motion  } from 'framer-motion'
import { EASE_OUT } from '../../lib/layout'
import { ABOUT_FAQ as F } from '../../data/aboutContent'
import { siteConfig } from '../../data/siteConfig'

/*
 * About – FAQ (reference: "Good to know" accordion). Same black + lime theme as the rest of the About page.
 * Left: label, big heading, text, button, two little dots that chase your mouse.
 * Right: numbered questions, one open at a time (+ turns into ×), row lights up on hover.
 * Everything: src/data/aboutContent.js → ABOUT_FAQ.
 */
const FONT = { fontFamily: 'Anton, "Bebas Neue", Impact, "Arial Narrow", sans-serif' }
const LIME = '#c7f03a'

function Row({ it, n, open, onToggle, delay }) {
  return (
    <motion.div className="relative border-b border-white/15" initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 'some' }} transition={{ duration: 0.8, ease: EASE_OUT, delay }}>
      <button type="button" onClick={onToggle} aria-expanded={open} className="group relative flex w-full items-center gap-[clamp(14px,1.6vw,28px)] py-[clamp(18px,2.3vw,32px)] text-left outline-none">
        {/* hover fill that sweeps in from the left */}
        <span className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-white/[0.04] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100" />
        <span className="relative w-6 shrink-0 font-mono text-[clamp(10px,0.8vw,12px)] tabular-nums transition-colors duration-300" style={{ color: open ? LIME : 'rgba(255,255,255,0.4)' }}>
          {String(n).padStart(2, '0')}
        </span>
        <span className="relative flex-1 text-[clamp(17px,1.85vw,30px)] font-medium leading-tight text-white transition-transform duration-500 ease-out group-hover:translate-x-1">{it.q}</span>
        <motion.span className="relative grid h-[clamp(30px,2.4vw,38px)] w-[clamp(30px,2.4vw,38px)] shrink-0 place-items-center text-[clamp(16px,1.3vw,20px)] font-medium leading-none" animate={{ backgroundColor: open ? LIME : 'rgba(255,255,255,0.1)', color: open ? '#0b0b0b' : '#ffffff' }} transition={{ duration: 0.4, ease: EASE_OUT }} aria-hidden>
          <motion.span className="block" animate={{ rotate: open ? 135 : 0 }} transition={{ duration: 0.45, ease: EASE_OUT }}>
            +
          </motion.span>
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div key="a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: EASE_OUT }} className="overflow-hidden">
            <p className="max-w-[44rem] pb-[clamp(18px,2.3vw,32px)] pl-[calc(24px+clamp(14px,1.6vw,28px))] pr-[clamp(48px,5vw,80px)] text-[clamp(13px,1.05vw,17px)] leading-relaxed text-white/60">{it.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* two little dots that follow the mouse inside the left column (and float quietly when it is away) */



export default function Faq() {
  const [open, setOpen] = useState(0)
  const box = useRef(null)
  const words = F.heading

  return (
    <section data-cursor-theme="dark" className="relative z-10 bg-[#0b0b0b] px-[calc(64px+3vw)] py-[clamp(72px,12vh,140px)] max-md:px-[calc(44px+4vw)]">
      <span className="absolute inset-x-0 top-0 h-px bg-white/10" />
      <div className="mx-auto grid max-w-[1500px] grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-[6vw] max-md:grid-cols-1 max-md:gap-10">
        {/* left */}
        <div ref={box} className="relative min-h-[min(72vh,560px)] max-md:min-h-0">
          <motion.p className="font-mono text-[clamp(10px,0.85vw,13px)] font-bold uppercase tracking-[0.16em] text-white" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE_OUT }}>
            {F.label}
          </motion.p>
          <h2 className="mt-[clamp(14px,2vw,28px)] uppercase leading-[0.92] text-white" style={{ ...FONT, fontSize: 'clamp(52px,7vw,128px)' }}>
            {words.map((line, li) => (
              <span key={li} className="block overflow-hidden pb-[0.04em]">
                <motion.span className="block" style={{ color: li === words.length - 1 ? 'rgba(255,255,255,0.32)' : '#fff' }} initial={{ y: '105%' }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE_OUT, delay: 0.1 + li * 0.12 }}>
                  {line}
                </motion.span>
              </span>
            ))}
          </h2>
          <motion.p className="mt-[clamp(16px,2vw,28px)] max-w-[22rem] text-[clamp(13px,1.05vw,17px)] leading-relaxed text-white/50" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.3 }}>
            {F.text}
          </motion.p>
          <motion.a href={`mailto:${siteConfig.email}`} className="group mt-[clamp(20px,2.4vw,34px)] inline-flex items-center gap-3 px-[clamp(20px,1.8vw,30px)] py-[clamp(13px,1.2vw,19px)] text-[clamp(12px,0.95vw,15px)] font-semibold text-black outline-none" style={{ background: LIME }} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.4 }} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            {F.button.label}
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </motion.a>
         
        </div>

        {/* right */}
        <div className="border-t border-white/15">
          {F.items.map((it, i) => (
            <Row key={it.q} it={it} n={i + 1} open={open === i} onToggle={() => setOpen((o) => (o === i ? -1 : i))} delay={i * 0.07} />
          ))}
        </div>
      </div>
    </section>
  )
}
