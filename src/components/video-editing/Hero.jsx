import { useEffect, useState } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import { EASE_OUT, pageTitleMetrics } from '../../lib/layout'
import { useViewport } from '../../hooks/useViewport'
import { VIDEO_HERO } from '../../data/videoEditingContent'
import { GUIDE_DARK } from './Guides'

/*
 * Dark hero (reference: "Motion").
 *   title left · animated bezier curve with draggable-looking handles · small editor tile (blob + brush) ·
 *   white "Watch reel" card · a paper plane that flies through the title now and then.
 * Curve box (% of hero): START / END points; handles ease back and forth (see `loop`).
 */
const S = { x: 51, y: 75 }
const E = { x: 77, y: 25 }
const BLUE = '#2f6bff'

function Plane() {
  return (
    <motion.svg
      className="pointer-events-none absolute z-20"
      style={{ left: 0, top: '38%', width: 'clamp(44px,4.6vw,76px)' }}
      viewBox="0 0 64 56"
      initial={{ x: '-12vw', y: 60, rotate: 18, opacity: 0 }}
      animate={{ x: ['-12vw', '45vw', '112vw'], y: [60, -30, -110], rotate: [18, -8, -22], opacity: [0, 1, 1, 0] }}
      transition={{ duration: 3.4, delay: 2.4, ease: 'easeInOut', repeat: Infinity, repeatDelay: 5.5 }}
    >
      <path d="M2 24L62 4 40 52 30 34z" fill="#f48c1e" />
      <path d="M30 34L62 4 24 28z" fill="#c9650a" />
      <path d="M30 34l-2 14 8-9z" fill="#e07712" />
    </motion.svg>
  )
}

function Brush() {
  return (
    <div className="relative h-full w-full rounded-[14%] border-[3px] border-white bg-ink">
      <span className="absolute left-[12%] top-[10%] flex gap-[6%]">
        {[0, 1, 2].map((i) => (
          <i key={i} className="block h-[5px] w-[5px] rounded-full bg-white" />
        ))}
      </span>
      <motion.span className="absolute left-[18%] top-[26%] block h-[56%] w-[62%] bg-[#c1136e]" initial={false} animate={{ borderRadius: ['42% 58% 70% 30% / 45% 30% 70% 55%', '58% 42% 36% 64% / 60% 50% 50% 40%', '42% 58% 70% 30% / 45% 30% 70% 55%'], rotate: [0, 18, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.span className="absolute -bottom-[10%] -left-[14%] block h-[3px] w-[74%] origin-left rotate-[-48deg] rounded bg-white" animate={{ x: [0, 10, 0], y: [0, -8, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }} />
    </div>
  )
}

export default function Hero({ title, handoff }) {
  const { w, h } = useViewport()
  const t = pageTitleMetrics(w, h)
  const h1 = useMotionValue(68)
  const h2 = useMotionValue(63)
  const [mascot, setMascot] = useState(true)

  useEffect(() => {
    const a = animate(h1, [68, 58, 74, 68], { duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1.5 })
    const b = animate(h2, [63, 72, 58, 63], { duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1.5 })
    return () => (a.stop(), b.stop())
  }, [h1, h2])

  const d = useTransform([h1, h2], ([a, b]) => `M${S.x} ${S.y} C${a} ${S.y}, ${b} ${E.y}, ${E.x} ${E.y}`)
  const l1 = useTransform(h1, (a) => `M${S.x} ${S.y} H${a}`)
  const l2 = useTransform(h2, (b) => `M${E.x} ${E.y} H${b}`)
  const h1l = useTransform(h1, (a) => `${a}%`)
  const h2l = useTransform(h2, (b) => `${b}%`)
  const label = useTransform([h1, h2], ([a, b]) => `cubic-bezier(${(a / 100).toFixed(2)}, 0.00, ${(b / 100).toFixed(2)}, 1.00)`)

  const node = 'absolute h-[9px] w-[9px] -translate-x-1/2 -translate-y-1/2 rounded-[2px] border bg-[#2f6bff]'
  return (
    <section data-cursor-theme="dark" className="relative overflow-hidden bg-ink" style={{ height: '100vh' }}>
      <span className="absolute inset-y-0 left-[50px] w-px max-md:left-[44px]" style={{ background: GUIDE_DARK }} />
      {/* guide lines through the curve */}
      {[S.y, E.y].map((y, i) => (
        <motion.span key={y} className="absolute left-[50px] right-0 h-px origin-left" style={{ top: `${y}%`, background: GUIDE_DARK }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5 + i * 0.2, duration: 1.3, ease: EASE_OUT }} />
      ))}
      <span className="absolute inset-y-0 w-px" style={{ left: `${S.x}%`, background: GUIDE_DARK }} />
      <span className="absolute inset-y-0 w-px" style={{ left: `${E.x}%`, background: GUIDE_DARK }} />

      {/* the curve */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full max-md:opacity-50" fill="none">
        <motion.path d={l1} stroke={BLUE} strokeWidth="1" vectorEffect="non-scaling-stroke" opacity="0.7" />
        <motion.path d={l2} stroke={BLUE} strokeWidth="1" vectorEffect="non-scaling-stroke" opacity="0.7" />
        <motion.path d={d} stroke="rgba(255,255,255,0.8)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.7, duration: 1.6, ease: EASE_OUT }} />
      </svg>
      <div className="max-md:opacity-50">
        <span className={node} style={{ left: `${S.x}%`, top: `${S.y}%`, borderColor: '#9db8ff' }} />
        <span className={node} style={{ left: `${E.x}%`, top: `${E.y}%`, borderColor: '#9db8ff' }} />
        <motion.span className={node} style={{ left: h1l, top: `${S.y}%`, borderColor: '#9db8ff' }} />
        <motion.span className={node} style={{ left: h2l, top: `${E.y}%`, borderColor: '#9db8ff' }} />
        <motion.span className="absolute whitespace-nowrap text-[clamp(7px,0.6vw,10px)] font-semibold text-[#5b86ff]" style={{ left: `${S.x}%`, top: `calc(${S.y}% + 10px)` }}>
          {label}
        </motion.span>
      </div>

      <motion.h1
        className="pointer-events-none absolute z-10 select-none whitespace-nowrap font-bold leading-none tracking-[-0.02em] text-white"
        style={{ left: t.left, top: t.centerY, fontSize: t.fontSize, y: '-50%' }}
        initial={handoff ? false : { opacity: 0, filter: 'blur(8px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ delay: 0.15, duration: 0.8, ease: EASE_OUT }}
      >
        {title}
      </motion.h1>
      <Plane />

      {/* editor tile */}
      <motion.div className="absolute z-10 h-[clamp(56px,6.3vw,96px)] w-[clamp(56px,6.3vw,96px)]" style={{ left: t.left, top: `calc(${t.centerY}px + ${t.fontSize * 0.62}px)` }} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8, ease: EASE_OUT }}>
        {mascot ? <img src={VIDEO_HERO.mascot} alt="" onError={() => setMascot(false)} className="h-full w-full object-contain" /> : null}
        {!mascot && <Brush />}
      </motion.div>

      {/* reel card */}
      <motion.a href="#showreel" className="absolute z-10 flex flex-col justify-between overflow-hidden rounded-[0.8vw] bg-white text-ink max-md:rounded-xl" style={{ left: '77%', top: '67%', width: '19%', height: '20%' }} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -4, scale: 1.02 }} transition={{ delay: 0.9, duration: 0.8, ease: EASE_OUT }}>
        <video className="absolute inset-0 h-full w-full object-cover opacity-90" src={VIDEO_HERO.video} poster={VIDEO_HERO.poster} autoPlay muted loop playsInline preload="metadata" onError={(e) => (e.currentTarget.style.display = 'none')} />
        <span className="relative z-[1] m-[12%] mt-[10%] grid h-[clamp(16px,1.7vw,26px)] w-[clamp(16px,1.7vw,26px)] place-items-center rounded-full bg-white shadow">
          <svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 1l7 4-7 4z" fill="#1b1819" /></svg>
        </span>
        <span className="relative z-[1] m-[8%] mt-0 self-start rounded bg-white/90 px-1.5 py-0.5 text-[clamp(9px,0.85vw,14px)] font-bold">Watch reel</span>
      </motion.a>
    </section>
  )
}
