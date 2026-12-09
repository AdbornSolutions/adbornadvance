
import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { EASE_OUT, isMobile, pageTitleMetrics, railSize } from '../../lib/layout'
import { useViewport } from '../../hooks/useViewport'
import { UIUX_HERO, UIUX_PAGE_LABELS, WEBSITES } from '../../data/uiuxContent'
import { heroShots } from './content'
import Doodle from './Doodle'
import SmartImg from './SmartImg'

const CREAM = '#f6f4f0'
const BLUE = '#2f6bff'

// Desktop layout: slightly balanced collage with the large title as the focus.

const desk = {
  // Small label — upper left
  chip: [19, 19, 12, 6],

  // Design illustration — upper middle/right
  doodle: [49, 3, 25, 43],

  // Main tall website preview — extreme right
  page1: [76, 0, 23, 70],

  // Second overlapping website preview — right lower area
  page2: [78, 66, 21, 29],

  // Large visual/chart card — middle lower area
  chart: [47, 66, 31, 23],

  // Main project image — lower left, partly cropped
  photo: [24, 73, 33, 40],

  // Small floating dashboard preview — above chart
  badge: [64, 56, 11, 18],
}


const phone = {
  chip: [14, 12, 40, 6],
  doodle: [56, 14, 36, 36],
  page2: [70, 26, 36, 36],
  page1: [64, 8, 36, 40],
  chart: [8, 70, 60, 16],
  photo: [14, 62, 52, 28],
  badge: [48, 58, 30, 9],
}

function Selection() {
  const h = 'absolute h-[7px] w-[7px] border border-[#2f6bff] bg-white'

  return (
    <div className="pointer-events-none absolute -inset-px z-50 border" style={{ borderColor: BLUE }}>
      {[
        '-left-1 -top-1',
        'left-1/2 -top-1 -translate-x-1/2',
        '-right-1 -top-1',
        '-left-1 top-1/2 -translate-y-1/2',
        '-right-1 top-1/2 -translate-y-1/2',
        '-left-1 -bottom-1',
        'left-1/2 -bottom-1 -translate-x-1/2',
        '-right-1 -bottom-1',
      ].map((p) => (
        <span key={p} className={`${h} ${p}`} />
      ))}
    </div>
  )
}

function Piece({ box, z, bump, constraints, delay = 0, children, className = '' }) {
  const [hover, setHover] = useState(false)
  const [drag, setDrag] = useState(false)
  const [zi, setZi] = useState(z)

  return (
    <motion.div
      className={`absolute cursor-grab touch-none ${className}`}
      style={{
        left: `${box[0]}vw`,
        top: `${box[1]}vh`,
        width: `${box[2]}vw`,
        height: `${box[3]}vh`,
        zIndex: zi,
      }}
      drag
      dragConstraints={constraints}
      dragElastic={0.05}
      dragMomentum={false}
      whileDrag={{ cursor: 'grabbing' }}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onDragStart={() => {
        setDrag(true)
        setZi(bump())
      }}
      onDragEnd={() => setDrag(false)}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 + delay, duration: 0.9, ease: EASE_OUT }}
    >
      {children}
      {(hover || drag) && <Selection />}
    </motion.div>
  )
}

function Paper({ shot, n, total }) {
  return (
    <div
      className="flex h-full w-full flex-col overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
      style={{ background: CREAM }}
    >
      <SmartImg
        src={shot.src}
        alt={shot.alt}
        position="top"
        className="min-h-0 w-full flex-1"
      />
      <div className="py-[0.5vw] text-center text-[clamp(8px,0.7vw,11px)] font-semibold text-[#8a857c]">
        {n} {UIUX_PAGE_LABELS.paperFooter} {total}
      </div>
    </div>
  )
}

export default function Hero({ title, handoff, total = 12 }) {
  const { w, h } = useViewport()
  const t = pageTitleMetrics(w, h)
  const rail = railSize(w)
  const L = isMobile(w) ? phone : desk

  const ref = useRef(null)
  const z = useRef(20)
  const bump = () => ++z.current
  const line = 'rgba(86,118,255,0.4)'

  // CRL Transport landscape screenshot replaces the blue Adborn preview.
  const replacementShot = WEBSITES[0]

  return (
    <section
      ref={ref}
      data-cursor-theme="dark"
      className="relative overflow-hidden bg-ink"
      style={{ height: '100vh' }}
    >
      {/* Blue editorial grid lines */}
      <span
        className="absolute inset-y-0 w-px"
        style={{ left: rail, background: line }}
      />
      <span
        className="absolute inset-y-0 left-[79.5vw] w-px max-md:hidden"
        style={{ background: line }}
      />

      {['22vh', '56vh', '61vh'].map((y, i) => (
        <motion.span
          key={y}
          className="absolute left-0 right-0 h-px origin-left"
          style={{ top: y, background: line }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            delay: 0.5 + i * 0.12,
            duration: 1.2,
            ease: EASE_OUT,
          }}
        />
      ))}

      {/* Main heading */}
      <motion.h1
        className="pointer-events-none absolute z-10 select-none whitespace-nowrap font-bold leading-none tracking-[-0.02em] text-white"
        style={{
          left: t.left,
          top: t.centerY,
          fontSize: t.fontSize,
          y: '-50%',
        }}
        initial={handoff ? false : { opacity: 0, filter: 'blur(8px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ delay: 0.15, duration: 0.8, ease: EASE_OUT }}
      >
        {title}
      </motion.h1>

      {/* UI/UX label */}
      <Piece
        box={L.chip}
        z={6}
        bump={bump}
        constraints={ref}
        delay={0.1}
        className="max-md:hidden"
      >
        <div
          className="flex h-full w-full items-center gap-[0.7vw] px-[0.9vw]"
          style={{ background: CREAM }}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-[1.6vw] w-[1.6vw] shrink-0"
            fill="none"
            stroke="#1b1819"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 19c3 0 3-6 5-6s0 5 2 5 2-3 3-3M10 5l2 2M8 9l5-5 3 3-5 5H8z" />
          </svg>
          <span className="truncate text-[clamp(8px,0.68vw,12px)] font-semibold text-[#1b1819]">
            {UIUX_HERO.eyebrow}
          </span>
        </div>
      </Piece>

      {/* Design illustrations */}
      <Piece
        box={L.doodle}
        z={7}
        bump={bump}
        constraints={ref}
        delay={0.2}
        className="max-md:hidden"
      >
        <Doodle />
      </Piece>

      {/* Small responsive preview */}
      <Piece box={L.chart} z={8} bump={bump} constraints={ref} delay={0.35}>
        <div className="flex h-full w-full flex-col overflow-hidden bg-white p-[0.25vw] shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
          <SmartImg
            src={heroShots[3].src}
            alt={heroShots[3].alt}
            position="top"
            className="min-h-0 w-full flex-1"
          />
          <div className="flex justify-between px-[0.25vw] py-[0.12vw] text-[clamp(6px,0.55vw,9px)] font-bold text-ink">
            <span>{UIUX_PAGE_LABELS.heroBadge[0]}</span>
            <span>{UIUX_PAGE_LABELS.heroBadge[1]}</span>
          </div>
        </div>
      </Piece>

      {/* CRL Transport preview — replaces blue Adborn image */}
      <Piece box={L.photo} z={9} bump={bump} constraints={ref} delay={0.45}>
        <div className="h-full w-full overflow-hidden bg-white shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
          <SmartImg
            src={replacementShot.src}
            alt={replacementShot.alt}
            fit="cover"
            position="top"
            className="h-full w-full"
          />
        </div>
      </Piece>

      {/* HealthFit and ABCO previews */}
      <Piece box={L.page2} z={10} bump={bump} constraints={ref} delay={0.3}>
        <Paper shot={heroShots[1]} n={2} total={total} />
      </Piece>

      <Piece box={L.page1} z={11} bump={bump} constraints={ref} delay={0.25}>
        <Paper shot={heroShots[0]} n={1} total={total} />
      </Piece>

      {/* IT dashboard preview */}
      <Piece box={L.badge} z={12} bump={bump} constraints={ref} delay={0.55}>
        <div className="h-full w-full overflow-hidden rounded-[1vw] border-[0.65vw] border-white bg-white shadow-[0_8px_24px_rgba(0,0,0,0.4)]">
          <SmartImg
            src={heroShots[4].src}
            alt={heroShots[4].alt}
            position="top"
            className="h-full w-full rounded-[0.45vw]"
          />
        </div>
      </Piece>
    </section>
  )
}
