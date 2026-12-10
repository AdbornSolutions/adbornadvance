import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { EASE_OUT } from '../../lib/layout'
import Guides from './Guides'
import { FEATURED_WORK } from './content'

/*
 * Last section – a fan of clips (like the reference image): the active clip is big in the middle,
 * neighbours get smaller towards the edges. Click a side clip to bring it to the centre; it also advances on its own.
 * Only the centre clip plays.  Sizes per slot (vw): SLOTS below.  Caption sits on the bottom guide line.
 */
// const SLOTS = {
//   '-2': { w: 11.5, h: 15.5 },
//   '-1': { w: 12.4, h: 22.8 },
//   0: { w: 23.6, h: 29.5 },
//   1: { w: 9.8, h: 21.5 },
//   2: { w: 9.2, h: 15.5 },
// }
const SLOTS = {
  '-3': { w: 7.2, h: 12 },
  '-2': { w: 11.5, h: 15.5 },
  '-1': { w: 12.4, h: 22.8 },
  0: { w: 23.6, h: 29.5 },
  1: { w: 9.8, h: 21.5 },
  2: { w: 9.2, h: 15.5 },
  3: { w: 7.2, h: 12 },
}
const AUTO_MS = 3400

function Clip({ v, off, active, onPick }) {
  const ref = useRef(null)
  const s = SLOTS[off]
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (active) el.play().catch(() => {})
    else el.pause()
  }, [active])
  return (
    <motion.button
      layout
      type="button"
      onClick={() => onPick(v)}
      className="relative shrink-0 overflow-hidden bg-[#d9d6d0]"
      style={{ cursor: active ? 'default' : 'pointer' }}
      initial={false}
      animate={{ width: `${s.w}vw`, height: `${s.h}vw`, opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE_OUT }}
      aria-label={v.client}
    >
      <video ref={ref} src={`${v.preview}#t=0.1`} muted loop playsInline preload="metadata" className="h-full w-full object-cover" onError={(e) => (e.currentTarget.style.opacity = 0)} />
      {!active && <span className="absolute inset-0 bg-[#f7f5f3]/20" />}
    </motion.button>
  )
}

export default function Showreel() {
  const n = FEATURED_WORK.length
  const [c, setC] = useState(0)
  const [hold, setHold] = useState(false)
  useEffect(() => {
    if (hold) return
    const t = setInterval(() => setC((x) => (x + 1) % n), AUTO_MS)
    return () => clearInterval(t)
  }, [hold, n])

  // const order = [-2, -1, 0, 1, 2].map((off) => ({ off, v: FEATURED_WORK[(c + off + n * 4) % n] }))
  const order = [-3, -2, -1, 0, 1, 2, 3].map((off) => ({
  off,
  v: FEATURED_WORK[(c + off + n) % n],
}))
  const pick = (v) => setC(FEATURED_WORK.indexOf(v))

  return (
    <section id="showreel" className="relative z-10 h-screen overflow-hidden bg-white" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
      <Guides panel={false} />
      <div className="absolute inset-y-[0] left-[5vw] right-[9vw] bg-[#f7f5f3] max-md:left-[calc(44px)] max-md:right-0">
        <div className="absolute inset-0 flex items-center justify-center gap-0">
          {/* {order.map(({ off, v }) => (
            <Clip key={v.id} v={v} off={off} active={off === 0} onPick={pick} />
          ))} */}
          {order.map(({ off, v }) => (
  <Clip key={v.id} v={v} off={off} active={off === 0} onPick={pick} />
))}
        </div>
      </div>
      <span className="absolute inset-x-0 bottom-[6vh] h-px bg-[#d6e4fb]" />
      <motion.span key={FEATURED_WORK[c].id} className="absolute inset-x-0 bottom-[2.2vh] text-center text-[clamp(10px,0.85vw,14px)] font-bold text-brand" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        {FEATURED_WORK[c].client}
      </motion.span>
    </section>
  )
}
