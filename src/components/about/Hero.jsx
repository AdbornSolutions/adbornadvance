import { useRef } from 'react'
import { motion, useAnimationFrame, useMotionValue } from 'framer-motion'
import '@fontsource/anton'
import { EASE_OUT } from '../../lib/layout'
import { ABOUT_HERO } from '../../data/aboutContent'
import Sticker from './Sticker'
import useLetterPhysics from './useLetterPhysics'

/*
 * About hero (reference: the black "play with the headline" page).
 *  – 5 stacked lines: the white ones are the message, the dim blurred ones are depth.
 *  – a lime sticker drifts around over the text. Click it → every letter breaks loose, spins, floats and bounces
 *    (mouse pushes them away). Click again ("Back to your seat, NOW!") → letters spring back home.
 * Text / sticker words: src/data/aboutContent.js.   Font: Anton (npm i @fontsource/anton).
 */
const FONT = { fontFamily: 'Anton, "Bebas Neue", Impact, "Arial Narrow", sans-serif', fontSize: 'min(7.6vw, 150px)', lineHeight: 0.9, letterSpacing: '0.005em' }

function Line({ text, tone, from }) {
  const back = tone === 'dim'
  let k = from
  return (
    <div className="flex flex-wrap whitespace-nowrap uppercase" style={{ marginTop: back ? '0.02em' : 0 }}>
      {text.split(' ').map((word, wi, arr) => (
        <span key={wi} className="inline-flex whitespace-nowrap" style={{ marginRight: wi < arr.length - 1 ? '0.26em' : 0 }}>
          {[...word].map((ch, ci) => {
            const idx = k++
            return (
              <span key={ci} data-letter data-layer={back ? 'back' : 'front'} className="relative inline-block" style={{ zIndex: back ? 1 : 2 }}>
                <motion.span
                  className="inline-block"
                  style={{ color: back ? '#4c4c4c' : '#fff' }}
                  initial={{ opacity: 0, y: '0.45em', filter: 'blur(14px)' }}
                  animate={{ opacity: 1, y: 0, filter: back ? 'blur(2.4px)' : 'blur(0px)' }}
                  transition={{ delay: 0.25 + idx * 0.02, duration: 0.9, ease: EASE_OUT }}
                >
                  {ch}
                </motion.span>
              </span>
            )
          })}
        </span>
      ))}
    </div>
  )
}

export default function Hero({ handoff }) {
  const root = useRef(null)
  const stickerBtn = useRef(null)
  const { broken, toggle } = useLetterPhysics(root, stickerBtn)

  /* the sticker wanders over the page by itself */
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rot = useMotionValue(0)
  useAnimationFrame((t) => {
    const el = root.current
    if (!el) return
    const W = el.clientWidth
    const H = el.clientHeight
    x.set(W * (0.5 + 0.3 * Math.sin(t / 4300)))
    y.set(H * (0.46 + 0.2 * Math.sin(t / 3100 + 1)))
    rot.set(9 * Math.sin(t / 2300))
  })

  let from = 0
  return (
    <section ref={root} data-cursor-theme="dark" className="relative h-screen min-h-[560px] overflow-hidden bg-black select-none">
      {/* fine blue grid lines, behind the headline and sticker */}
      <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
        <motion.span
          className="absolute inset-y-0 left-[50px] w-px max-md:left-[44px]"
          style={{ background: 'rgba(86,118,255,0.28)', transformOrigin: 'top' }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 0.2, duration: 1.1, ease: EASE_OUT }}
        />
        {[
          { left: '16.4vw', className: 'left-[16.4vw] max-md:left-[16vw]', delay: 0.28 },
          { left: '63vw', className: 'left-[63vw] max-md:left-[50vw]', delay: 0.4 },
          { left: '84.4vw', className: 'left-[84.4vw] max-md:left-[92vw]', delay: 0.52 },
        ].map((line) => (
          <motion.span
            key={line.left}
            className={`absolute inset-y-0 w-px ${line.className}`}
            style={{ background: 'rgba(86,118,255,0.22)', transformOrigin: 'top' }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: line.delay, duration: 1.15, ease: EASE_OUT }}
          />
        ))}
        {['43%', '56%', '82%'].map((top, i) => (
          <motion.span
            key={top}
            className="absolute left-[50px] right-0 h-px max-md:left-[44px]"
            style={{ top, background: 'rgba(86,118,255,0.22)', transformOrigin: 'left' }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.55 + i * 0.12, duration: 1.2, ease: EASE_OUT }}
          />
        ))}
      </div>
      {/* headline */}
      <h1 className="absolute inset-0 z-[2] flex items-center pl-[calc(64px+3vw)] pr-[3vw] max-md:pl-[calc(44px+3.5vw)]" style={FONT} aria-label={ABOUT_HERO.lines.filter((l) => l.tone === 'bright').map((l) => l.text).join(' ')}>
        <span className="block" aria-hidden>
          {ABOUT_HERO.lines.map((l, i) => {
            const start = from
            from += l.text.replace(/ /g, '').length
            return <Line key={i} text={l.text} tone={l.tone} from={start} />
          })}
        </span>
      </h1>

      {/* sticker */}
      <motion.div className="absolute left-0 top-0 z-[5]" style={{ x, y, rotate: rot }}>
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2"
          style={{ width: 'clamp(112px,14.4vw,230px)' }}
          initial={handoff ? { y: '-70vh', rotateY: 100, opacity: 0 } : { y: '-70vh', rotateY: 100, opacity: 0 }}
          animate={{ y: 0, rotateY: 0, opacity: 1 }}
          transition={{ delay: 1.1, duration: 1.3, ease: EASE_OUT }}
        >
          <Sticker ref={stickerBtn} broken={broken} onClick={toggle} text={ABOUT_HERO.sticker} />
        </motion.div>
      </motion.div>

      {/* little paper note, peeking in from the left */}
      <motion.div
        className="absolute bottom-[9%] left-0 z-[4] max-md:bottom-[12%]"
        initial={{ x: '-88%', rotate: -8, opacity: 0 }}
        animate={{ x: '-62%', rotate: -8, opacity: 1 }}
        whileHover={{ x: '8%', rotate: -3 }}
        transition={{ type: 'spring', stiffness: 150, damping: 16, opacity: { delay: 1.4 } }}
      >
        <div className="ml-[56px] w-[clamp(96px,9vw,140px)] bg-[#f5f4ee] p-[10%] pr-[8%] font-mono text-black shadow-[0_10px_24px_rgba(0,0,0,0.6)] max-md:ml-[44px]" style={{ fontSize: 'clamp(8px,0.72vw,11px)', lineHeight: 1.35 }}>
          <p className="font-bold opacity-50">{ABOUT_HERO.note.time}</p>
          {ABOUT_HERO.note.lines.map((t) => (
            <p key={t} className="font-bold">
              {t}
            </p>
          ))}
        </div>
      </motion.div>

      {/* scroll hint */}
      <motion.p className="absolute bottom-[4.5vh] right-[3vw] z-[3] flex items-center gap-2 font-mono text-[clamp(9px,0.75vw,12px)] font-bold uppercase tracking-[0.18em] text-white/45" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}>
        {ABOUT_HERO.scroll}
        <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}>
          ↓
        </motion.span>
      </motion.p>
    </section>
  )
}
