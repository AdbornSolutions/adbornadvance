import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import LogoMark from '../LogoMark'
import { cards } from '../../data/cards'
import { siteConfig } from '../../data/siteConfig'
import { theme } from '../../data/theme'
import { useViewport } from '../../hooks/useViewport'
import { EASE, EASE_OUT, columnRect, isMobile } from '../../lib/layout'

/*
 * INTRO TIMELINE (matches the reference)
 *  draw   : hairlines sweep across, logo strokes itself in, fills, then docks bottom-left
 *           while the headline fades in            (~0 → 4s)
 *  ready  : chevron bounces; click / scroll / swipe / ↓ / Enter continues (or auto after N ms)
 *  panel  : headline column morphs into the blue statement panel, orange + cyan bars grow in
 *  zoom   : Shell zooms the real grid out from the panel (panel = the logo tile, scaled up)
 */

// faint page hairlines — they draw in bright blue, then settle to a pale grey
const LINES = [
  { v: true, x: 26.2, from: 0, len: 100, delay: 0.05, origin: 'top' },
  { v: true, x: 42, from: 0, len: 100, delay: 0.18, origin: 'bottom' },
  { v: true, x: 58, from: 0, len: 100, delay: 0.32, origin: 'top' },
  { v: true, x: 74.2, from: 0, len: 100, delay: 0.45, origin: 'bottom' },
  { v: false, y: 4.1, from: 0, len: 100, delay: 0.08, origin: 'left' },
  { v: false, y: 29.2, from: 0, len: 100, delay: 0.22, origin: 'right' },
  { v: false, y: 55.1, from: 0, len: 100, delay: 0.36, origin: 'left' },
  { v: false, y: 80.2, from: 0, len: 100, delay: 0.5, origin: 'right' },
]

function HairLine({ l, returning }) {
  const style = l.v
    ? { left: `${l.x}vw`, top: `${l.from}%`, height: `${l.len}%`, width: 1, transformOrigin: l.origin }
    : { top: `${l.y}vh`, left: `${l.from}%`, width: `${l.len}%`, height: 1, transformOrigin: l.origin }
  const scale = l.v ? 'scaleY' : 'scaleX'
  return (
    <motion.div
      className="absolute"
      style={style}
      initial={returning ? false : { [scale]: 0, backgroundColor: theme.brand }}
      animate={{ [scale]: 1, backgroundColor: returning ? theme.line : [theme.brand, theme.brand, theme.line] }}
      transition={{
        [scale]: { delay: l.delay, duration: 1.5, ease: EASE },
        backgroundColor: { delay: l.delay, duration: 2.6, times: [0, 0.45, 1] },
      }}
    />
  )
}

// Panel bounds measured from the supplied Dropbox reference recording.
function getIntroPanel(w, h) {
  return w < 768
    ? { left: w * 0.08, top: h * 0.2, width: w * 0.84, height: h * 0.6 }
    : { left: w * 0.309, top: h * 0.115, width: w * 0.383, height: h * 0.612 }
}

export default function Intro({ returning, onZoom, onDone }) {
  const { w, h } = useViewport()
  const mobile = isMobile(w)
  const [phase, setPhase] = useState(returning ? 'reverseZoom' : 'draw')
  const showPanel = phase === 'panel' || phase === 'zoom'
  const reversing = phase === 'reverseZoom' || phase === 'reversePanel'
  const hideHeadline = showPanel || phase === 'reverseZoom'
  const { headline, statement, readyAfterMs, autoAdvanceMs, panelHoldMs } = siteConfig.intro

  const orange = cards.find((c) => c.area === 'color')?.bg
  const cyan = cards.find((c) => c.area === 'logo')?.bg

  // draw → ready
  useEffect(() => {
    if (returning) return
    const t = setTimeout(() => setPhase((p) => (p === 'draw' ? 'ready' : p)), readyAfterMs)
    return () => clearTimeout(t)
  }, [readyAfterMs, returning])

  useEffect(() => {
    if (phase !== 'reverseZoom') return
    let cancelled = false
    const frame = requestAnimationFrame(async () => {
      await onZoom(getIntroPanel(window.innerWidth, window.innerHeight), true)
      if (!cancelled) setPhase('reversePanel')
    })
    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
    }
  }, [phase, onZoom])

  useEffect(() => {
    if (phase !== 'reversePanel') return
    const timer = setTimeout(() => setPhase('ready'), 1000)
    return () => clearTimeout(timer)
  }, [phase])

  const advance = useCallback(() => setPhase((p) => (p === 'ready' ? 'panel' : p)), [])

  // ready → panel : user input or idle timer
  useEffect(() => {
    if (phase !== 'ready') return
    let y0 = null
    const onWheel = (e) => e.deltaY > 8 && advance()
    const onKey = (e) => ['ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key) && advance()
    const onStart = (e) => (y0 = e.touches[0].clientY)
    const onMove = (e) => y0 !== null && y0 - e.touches[0].clientY > 24 && advance()
    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('touchstart', onStart, { passive: true })
    window.addEventListener('touchmove', onMove, { passive: true })
    const idle = !returning && autoAdvanceMs ? setTimeout(advance, autoAdvanceMs) : null
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('touchstart', onStart)
      window.removeEventListener('touchmove', onMove)
      if (idle) clearTimeout(idle)
    }
  }, [phase, advance, autoAdvanceMs, returning])

  // panel → zoom → done
  useEffect(() => {
    if (phase !== 'panel') return
    const t = setTimeout(async () => {
      setPhase('zoom')
      await onZoom(getIntroPanel(window.innerWidth, window.innerHeight))
      onDone()
    }, panelHoldMs)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])

  // geometry
  const dock = 52
  const colLeft = mobile ? w * 0.08 : w * 0.281
  const col = columnRect(w, h)
  const panel = getIntroPanel(w, h)
  const headSize = mobile ? Math.min(Math.max(w * 0.08, 26), 38) : Math.min(Math.max(w * 0.0305, 28), 56)
  const stateSize = mobile ? Math.min(Math.max(w * 0.052, 17), 26) : Math.min(Math.max(w * 0.022, 18), 40)

  return (
    <motion.div
      className="fixed inset-0 z-30 overflow-hidden bg-white"
      initial={returning ? { opacity: 0 } : false}
      animate={{ opacity: phase === 'zoom' ? 0 : 1 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: phase === 'reverseZoom' ? 0.9 : phase === 'zoom' ? 0.08 : 0 }}
    >
      {LINES.map((l, i) => (
        <HairLine key={i} l={l} returning={returning} />
      ))}

      {/* headline */}
      <motion.h1
        className="absolute font-bold leading-[1.08] tracking-[-0.02em] text-brand"
        style={{ left: colLeft, top: h * 0.075, width: mobile ? w * 0.84 : w * 0.32, fontSize: headSize }}
        initial={returning ? false : { opacity: 0, y: 14 }}
        animate={hideHeadline ? { opacity: 0, y: 0, transition: { duration: 0.35 } } : { opacity: 1, y: 0, transition: { delay: returning ? 0.4 : 0.2, duration: returning ? 0.55 : 0.75, ease: EASE_OUT } }}
      >
        {headline}
      </motion.h1>

      {/* logo: stays docked at the lower-left of the text column, as in the reference */}
      <motion.div
        className="absolute text-brand"
        initial={returning ? false : { left: colLeft, top: h * 0.725, width: dock, height: dock, opacity: 1 }}
        animate={{ left: colLeft, top: h * 0.725, width: dock, height: dock, opacity: hideHeadline ? 0 : 1 }}
        transition={{ default: { delay: 0, duration: 0.8, ease: EASE }, opacity: { duration: 0.3, delay: 0 } }}
      >
        <LogoMark mode={returning ? 'solid' : 'draw'} className="h-full w-full" />
      </motion.div>

      {/* chevron */}
      <motion.button
        aria-label="Continue"
        onClick={advance}
        className="absolute text-brand"
        style={{ left: mobile ? w * 0.84 : w * 0.7, top: h * 0.86 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === 'ready' ? 1 : 0 }}
        disabled={phase !== 'ready'}
        transition={{ duration: 0.4, delay: phase === 'draw' ? 0 : 0.1 }}
      >
        <motion.svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" animate={{ y: [0, 5, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}>
          <path d="M6 5l6 6 6-6" />
          <path d="M6 12l6 6 6-6" />
        </motion.svg>
      </motion.button>

      {/* panel stage */}
      {(showPanel || reversing) && (
        <>
          <motion.div
            className="absolute bottom-0 left-0"
            style={{ top: h * 0.31, background: orange }}
            initial={reversing ? false : { width: 0 }}
            animate={{ width: phase === 'reversePanel' ? 0 : w * 0.105 }}
            transition={reversing ? { duration: 1, ease: EASE } : { duration: 2.6, ease: EASE_OUT, delay: 0.15 }}
          />
          <motion.div
            className="absolute right-0 top-0"
            style={{ height: h * 0.53, background: cyan }}
            initial={reversing ? false : { width: 0 }}
            animate={{ width: phase === 'reversePanel' ? 0 : w * 0.105 }}
            transition={reversing ? { duration: 1, ease: EASE } : { duration: 2.6, ease: EASE_OUT, delay: 0.3 }}
          />
          <motion.div
            className="absolute overflow-hidden"
            initial={reversing ? false : { ...col, backgroundColor: theme.brandSoft }}
            animate={phase === 'reversePanel' ? { ...col, backgroundColor: theme.brandSoft, opacity: 0 } : { ...panel, backgroundColor: theme.brand, opacity: 1 }}
            transition={{ duration: 1, ease: EASE, opacity: { delay: 0.5, duration: 0.5 } }}
          >
            <motion.p
              className="absolute font-bold leading-[1.1] tracking-[-0.015em] text-white"
              style={{ left: '5%', top: '4.5%', right: '8%', fontSize: stateSize }}
              initial={reversing ? false : { opacity: 0 }}
              animate={{ opacity: phase === 'reversePanel' ? 0 : 1 }}
              transition={reversing ? { duration: 0.35 } : { delay: 0.45, duration: 0.6 }}
            >
              {statement}
            </motion.p>
            <LogoMark className="absolute bottom-[5%] left-[5%] w-[9%] min-w-8 text-white" />
          </motion.div>
        </>
      )}
    </motion.div>
  )
}
