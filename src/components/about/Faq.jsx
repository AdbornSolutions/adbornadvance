import { useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { EASE_OUT } from '../../lib/layout'
import { useViewport } from '../../hooks/useViewport'
import { ABOUT_FAQ as F } from '../../data/aboutContent'
import { siteConfig } from '../../data/siteConfig'
import GridLines from '../graphic/GridLines'

/*
 * About – FAQ, chat style (reference: "Things you might ask").
 * Questions are pills; the open one shrinks to its text, outlined, and its answer drops in as a chat bubble below it.
 * A round badge with a triangle sits next to the bubble (where the reference has a number).
 * Left side is sticky: big heading + your illustration (public/about/faq-illustration.png).
 * Colours: C below.  Triangle direction: TRI_DEG (0 = up, 90 = right).
 */
const FONT = { fontFamily: 'Anton, "Bebas Neue", Impact, "Arial Narrow", sans-serif' }
const C = { bg: '#f6ebe6', pill: '#efe3d9', pillOpen: '#f1dfda', accent: '#ef4303', ink: '#1d1a18', mute: '#6a625e', line: '#d9c9c2' }
const TRI_DEG = 90
const PILL = '14px 999px 999px 0px'

function Triangle() {
  return (
    <svg viewBox="0 0 24 24" className="h-[42%] w-[42%]" style={{ transform: `rotate(${TRI_DEG}deg)` }} aria-hidden>
      <path d="M12 3.2 L21.2 19.6 Q21.9 21 20.3 21 L3.7 21 Q2.1 21 2.8 19.6 Z" fill="#fff" />
    </svg>
  )
}

function Row({ it, open, onToggle, listW, pad, i }) {
  const probe = useRef(null)
  const [nat, setNat] = useState(0)
  useLayoutEffect(() => {
    const el = probe.current
    if (!el) return undefined
    const set = () => setNat(Math.ceil(el.getBoundingClientRect().width))
    set()
    const ro = new ResizeObserver(set)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const full = listW || '100%'
  const shrunk = nat ? Math.min(nat + pad * 2 + 8, listW || 9999) : full

  return (
    <motion.li className="relative list-none" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 'some' }} transition={{ duration: 0.7, ease: EASE_OUT, delay: Math.min(i, 6) * 0.05 }}>
      <motion.button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="group relative block h-[clamp(46px,3.8vw,56px)] max-w-full overflow-hidden text-left outline-none max-md:min-h-[48px] max-md:h-auto max-md:py-3"
        style={{ borderRadius: PILL, border: '1px solid transparent', paddingInline: pad }}
        initial={false}
        animate={{ width: open ? shrunk : full, backgroundColor: open ? C.pillOpen : C.pill, borderColor: open ? C.accent : 'rgba(239,67,3,0)' }}
        transition={{ duration: 0.55, ease: EASE_OUT }}
        whileHover={{ backgroundColor: open ? C.pillOpen : '#ead9ce' }}
      >
        <span className="flex h-full items-center whitespace-nowrap text-[clamp(13px,1.15vw,17px)] font-medium max-md:whitespace-normal max-md:leading-snug" style={{ color: C.ink }}>
          <span>{it.q}</span>
        </span>
        <span ref={probe} aria-hidden className="invisible absolute left-0 top-0 whitespace-nowrap text-[clamp(13px,1.15vw,17px)] font-medium">
          {it.q}
        </span>
      </motion.button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div key="a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.55, ease: EASE_OUT }} className="overflow-hidden">
            <div className="relative ml-[22%] mr-[8%] mt-[clamp(10px,1vw,16px)] mb-[2px] max-md:ml-0 max-md:mr-0 max-md:mt-2">
              <motion.div className="border px-[clamp(18px,2.1vw,34px)] py-[clamp(16px,1.7vw,26px)] max-md:px-4 max-md:py-4" style={{ borderColor: C.line, borderRadius: '30px 30px 30px 0', background: 'rgba(255,255,255,0.28)' }} initial={{ y: -10 }} animate={{ y: 0 }} transition={{ duration: 0.55, ease: EASE_OUT }}>
                <motion.p className="m-0 text-[clamp(13px,1.1vw,17px)] leading-[1.45]" style={{ color: C.mute }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, delay: 0.18 }}>
                  {it.a}
                </motion.p>
              </motion.div>
              {/* badge with a triangle (instead of a number) */}
              <motion.span className="absolute grid h-[clamp(40px,3.6vw,54px)] w-[clamp(40px,3.6vw,54px)] place-items-center rounded-full max-md:static max-md:ml-auto max-md:mt-2 md:-bottom-1 md:left-[calc(100%+10px)]" style={{ background: C.accent }} initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 16, delay: 0.25 }} aria-hidden>
                <Triangle />
              </motion.span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  )
}

/* default doodle (only shown while public/about/faq-illustration.png is missing): a sleepy triangle */
function Sleepy() {
  return (
    <svg viewBox="0 0 600 380" className="h-full w-full" fill="none" stroke="#000" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 372 Q300 340 585 372" />
      <path d="M300 70 L470 330 Q480 346 460 346 L140 346 Q120 346 130 330 Z" fill={C.accent} />
      <path d="M232 238 q16 14 32 0" />
      <path d="M338 238 q16 14 32 0" />
      <path d="M284 270 q16 10 32 0" strokeWidth="6" />
      <path d="M382 130 l30 0 l-30 34 l32 0" strokeWidth="8" />
      <path d="M430 88 l22 0 l-22 26 l24 0" strokeWidth="7" />
      <path d="M468 52 l16 0 l-16 20 l18 0" strokeWidth="6" />
    </svg>
  )
}

export default function Faq() {
  const [open, setOpen] = useState(0)
  const sec = useRef(null)
  const list = useRef(null)
  const [listW, setListW] = useState(0)
  const [imgOk, setImgOk] = useState(true)
  const { w } = useViewport()
  const mobile = w < 768
  const pad = mobile ? 20 : 33
  const inView = useInView(sec, { once: true, amount: 'some' })

  useLayoutEffect(() => {
    const el = list.current
    if (!el) return undefined
    const set = () => setListW(el.offsetWidth)
    set()
    const ro = new ResizeObserver(set)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <section ref={sec} data-cursor-theme="light" className="relative z-10 pb-[clamp(60px,8vw,140px)] pr-[3vw] pt-[clamp(28px,3vw,52px)] max-md:pb-12 max-md:pl-[calc(44px+5vw)] max-md:pr-4 max-md:pt-8 md:pl-[64px]" style={{ background: C.bg }}>
      <GridLines theme="light" v={[64, '9.2vw', '37.3vw', '63vw', '91vw']} h={['12vh', '50vh', '88vh']} />
      <div className="relative z-[1] grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-[2vw] max-md:grid-cols-1 max-md:gap-6">
        {/* left: heading + illustration (sticky on desktop) */}
        <div className="relative md:sticky md:top-0 md:h-screen md:-mt-[clamp(28px,3vw,52px)] md:pt-[clamp(28px,3vw,52px)]">
          <h2 className="pl-[3vw] uppercase leading-[0.86] max-md:pl-0" style={{ ...FONT, fontSize: mobile ? 'clamp(40px,12vw,56px)' : 'clamp(54px,6.4vw,118px)', color: '#000', maxWidth: mobile ? '10ch' : undefined }}>
            {F.heading.map((l, k) => (
              <span key={k} className="block overflow-hidden pb-[0.04em]">
                <motion.span className="block" initial={{ y: '105%' }} animate={{ y: inView ? 0 : '105%' }} transition={{ duration: 1, ease: EASE_OUT, delay: 0.08 + k * 0.12 }}>
                  {l}
                </motion.span>
              </span>
            ))}
          </h2>
          <motion.div className="absolute bottom-0 left-[1vw] w-[min(40vw,600px)] max-md:hidden" style={{ aspectRatio: '600 / 380' }} initial={{ opacity: 0, y: 40 }} animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 40 }} transition={{ duration: 1, ease: EASE_OUT, delay: 0.4 }}>
            {imgOk ? <img src={F.illustration} alt="" draggable={false} onError={() => setImgOk(false)} className="h-full w-full object-contain object-bottom" /> : <Sleepy />}
          </motion.div>
        </div>

        {/* right: chat list */}
        <ul ref={list} className="m-0 flex min-w-0 flex-col gap-[clamp(10px,1.1vw,16px)] p-0 max-md:gap-2.5">
          {F.items.map((it, i) => (
            <Row key={it.q} it={it} i={i} open={open === i} onToggle={() => setOpen((o) => (o === i ? -1 : i))} listW={listW} pad={pad} />
          ))}
          <motion.li className="list-none" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE_OUT }}>
            <a href={`mailto:${siteConfig.email}`} className="group inline-flex h-[clamp(46px,3.8vw,56px)] max-w-full items-center gap-3 bg-black text-[clamp(13px,1.15vw,17px)] font-medium text-white outline-none transition-colors duration-300 hover:bg-[#ef4303]" style={{ borderRadius: PILL, paddingInline: pad }}>
              {F.more.label}
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </a>
          </motion.li>
        </ul>
      </div>
    </section>
  )
}
