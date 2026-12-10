import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { VIDEO_HERO } from '../../data/videoEditingContent'
import Guides, { GUIDE_LIGHT } from './Guides'
import { TRACKS_A, TRACKS_B } from './content'

/*
 * Pinned "editing timeline" section (reference: "Our motion is fresh, inspiring, and flexible").
 *   part 1 : the headline types itself inside a frame while a playhead runs along coloured clips
 *   part 2 : the headline slides away, the paragraph appears between a second set of clips
 * Scroll length = SCROLL vh.  Typing ends at TYPE_END (0-1 of the scroll).
 */
const SCROLL = 260
const TYPE_END = 0.42
const SWITCH = [0.5, 0.64]

const HEAD = (VIDEO_HERO.title + VIDEO_HERO.highlight).trim()
const SPLIT = HEAD.length - VIDEO_HERO.highlight.length
const BRAND_AT = HEAD.indexOf('Brand')
// [text, boxColor?]  – "Brand" gets a red box, the highlight a cyan one
const TOKENS = (() => {
  const t = []
  const mark = (a, b, c) => ({ a, b, c })
  const marks = [BRAND_AT >= 0 ? mark(BRAND_AT, BRAND_AT + 5, '#f0431b') : null, mark(SPLIT, HEAD.length, '#1fd8ea')].filter(Boolean)
  let i = 0
  marks.forEach((m) => {
    if (m.a > i) t.push([HEAD.slice(i, m.a)])
    t.push([HEAD.slice(m.a, m.b), m.c])
    i = m.b
  })
  if (i < HEAD.length) t.push([HEAD.slice(i)])
  return t
})()

function Clips({ tracks, x, show }) {
  return (
    <motion.div className="absolute inset-x-0 top-0" style={{ opacity: show }}>
      {tracks.map((c, i) => (
        <motion.div key={i} className="absolute h-[clamp(8px,1.1vw,16px)]" style={{ top: `${c.row * 4.2}vh`, left: `${c.left}%`, width: `${c.width}%`, background: c.color, x }}>
          <span className="absolute -bottom-[5px] left-0 h-[5px] w-[5px] rounded-full bg-white/70" />
          <span className="absolute -bottom-[5px] right-0 h-[5px] w-[5px] rounded-full bg-white/70" />
        </motion.div>
      ))}
    </motion.div>
  )
}

export default function Timeline() {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [n, setN] = useState(0)
  useMotionValueEvent(p, 'change', (v) => setN(Math.round(Math.min(1, v / TYPE_END) * HEAD.length)))

  const head = useTransform(p, [SWITCH[0], SWITCH[1]], [0, 1])
  const headOpacity = useTransform(head, [0, 0.6], [1, 0])
  const headY = useTransform(head, [0, 1], ['0vh', '-24vh'])
  const clipsA = useTransform(head, [0, 0.8], [1, 0])
  const clipsB = useTransform(head, [0.3, 1], [0, 1])
  const para = useTransform(head, [0.4, 1], [0, 1])
  const paraY = useTransform(head, [0.4, 1], ['6vh', '0vh'])
  const xa = useTransform(p, [0, 1], ['0%', '-40%'])
  const xb = useTransform(p, [0.5, 1], ['10%', '-14%'])
  const play = useTransform(p, [0, TYPE_END + 0.05, 0.5], ['4%', '62%', '70%'])
  const time = useTransform(p, (v) => `${String(Math.floor(v * 9)).padStart(2, '0')}:${String(Math.floor((v * 900) % 30)).padStart(2, '0')}/10:00`)

  let left = n
  return (
    <section ref={ref} className="relative z-10 bg-white" style={{ height: `${100 + SCROLL}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <Guides panel={false} />

        {/* frame with the typed headline */}
        <motion.div className="absolute left-[9.2vw] right-[8.5vw] top-[8vh] h-[46vh] border bg-white max-md:left-[calc(44px+4vw)] max-md:right-[4vw]" style={{ borderColor: GUIDE_LIGHT, opacity: headOpacity, y: headY }}>
          <h2 className="absolute inset-0 flex items-center px-[1.2vw] font-bold leading-[1.1] tracking-[-0.02em] text-ink" style={{ fontSize: 'clamp(26px,4.3vw,80px)' }}>
            <span>
              {TOKENS.map(([text, color], i) => {
                const shown = text.slice(0, Math.max(0, left))
                left -= text.length
                if (!shown) return null
                const done = shown.length === text.length
                return color ? (
                  <span key={i} className="relative" style={{ outline: done ? `1px solid ${color}` : 'none', background: done ? `${color}14` : 'transparent' }}>
                    {shown}
                  </span>
                ) : (
                  <span key={i}>{shown}</span>
                )
              })}
              <span className="ml-[2px] inline-block h-[0.9em] w-[2px] translate-y-[0.1em] animate-pulse bg-brand align-baseline" />
            </span>
          </h2>
        </motion.div>

        {/* timeline */}
        <div className="absolute left-[9.2vw] right-[8.5vw] top-[58vh] h-[30vh] max-md:left-[calc(44px+4vw)] max-md:right-[4vw]">
          <span className="absolute inset-x-0 top-0 h-px" style={{ background: GUIDE_LIGHT }} />
          <div className="absolute inset-x-0 top-[3vh] overflow-hidden" style={{ height: '17vh' }}>
            <Clips tracks={TRACKS_A} x={xa} show={clipsA} />
            <Clips tracks={TRACKS_B} x={xb} show={clipsB} />
          </div>
          {/* playhead */}
          <motion.div className="absolute top-[1vh] z-[2] h-[20vh] w-px bg-brand" style={{ left: play, opacity: clipsA }}>
            <span className="absolute -left-[5px] -top-1 block h-0 w-0 border-x-[5px] border-t-[7px] border-x-transparent border-t-brand" />
          </motion.div>
          <div className="absolute inset-x-0 top-[22vh] flex items-center justify-between text-[clamp(8px,0.65vw,11px)] font-semibold text-brand">
            <motion.span>{time}</motion.span>
            <span className="flex items-center gap-2">
              <span className="block h-px w-[5vw] bg-brand/40" />
              <span className="block h-[7px] w-[7px] rounded-full bg-brand" />
              <span className="block h-px w-[5vw] bg-brand/40" />
            </span>
            <span>Frame render time 23.1 ms</span>
          </div>
        </div>

        {/* part 2 paragraph */}
        <motion.p className="absolute left-[9.2vw] right-[26vw] top-[34vh] font-semibold leading-[1.18] tracking-[-0.01em] text-ink max-md:left-[calc(44px+4vw)] max-md:right-[4vw]" style={{ fontSize: 'clamp(20px,2.5vw,46px)', opacity: para, y: paraY }}>
          {VIDEO_HERO.text}
        </motion.p>
      </div>
    </section>
  )
}
