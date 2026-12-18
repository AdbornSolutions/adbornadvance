
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { EASE_OUT, pageTitleMetrics } from '../../lib/layout'
import { useViewport } from '../../hooks/useViewport'
import { GUIDE_DARK } from './Guides'

/*
 * SEO Hero
 * Animation sequence:
 * 1. Page title reveal
 * 2. Background guide lines
 * 3. Diamond network connecting lines
 * 4. Blue nodes appear
 *
 * Scroll behavior remains unchanged:
 * Network shrinks towards the bottom-right while scrolling.
 */

const X0 = 606
const DX = 157
const Y0 = 42
const DY = 99
const COLS = 4
const ROWS = 6

const X = (c) => X0 + c * DX
const Y = (r) => Y0 + r * DY

// Create zig-zag diamond nodes
const nodes = []

for (let c = 0; c < COLS; c++) {
  for (let r = 0; r <= ROWS; r++) {
    if ((c + r) % 2 === 1 && Y(r) < 600) {
      nodes.push([X(c), Y(r)])
    }
  }
}

// Connect neighboring nodes
const edges = []

nodes.forEach(([x, y]) => {
  nodes.forEach(([x2, y2]) => {
    if (x2 === x + DX && Math.abs(y2 - y) === DY) {
      edges.push(`M${x} ${y}L${x2} ${y2}`)
    }
  })
})

// Additional lower diamond
const extra = [
  [X(2), Y(3) + 33],
  [X(1), Y(4) + 33],
  [X(3), Y(4) + 33],
  [X(2), Y(5) + 33],
]

const extraEdges = [
  `M${extra[0]}L${extra[1]}`,
  `M${extra[0]}L${extra[2]}`,
  `M${extra[1]}L${extra[3]}`,
  `M${extra[2]}L${extra[3]}`,
].map((s) => s.replace(/,/g, ' '))

const allNodes = [...nodes, ...extra]

const gridX = [...new Set(allNodes.map((n) => n[0]))]
const gridY = [...new Set(allNodes.map((n) => n[1]))]

export default function Hero({ title, handoff }) {
  const { w, h } = useViewport()
  const t = pageTitleMetrics(w, h)
  const compact = w < 768 || w < h

  const ref = useRef(null)

  // Existing scroll-linked transformation preserved
  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const scale = useTransform(p, [0, 1], [1, 0.22])
  const x = useTransform(p, [0, 1], ['0%', '2%'])
  const y = useTransform(p, [0, 1], ['0%', '22%'])
  const titleY = useTransform(p, [0, 1], ['-50%', '-120%'])

  return (
    <section
      ref={ref}
      data-cursor-theme="dark"
      className="relative overflow-hidden bg-ink"
      style={{ height: compact ? 'clamp(410px, 134vw, 860px)' : '100vh' }}
    >
      {/* Left rail */}
      <span
        className="absolute inset-y-0 left-[50px] w-px max-md:left-[44px]"
        style={{ background: GUIDE_DARK }}
      />

      {/* Animated network */}
      <motion.div
        className="absolute inset-0"
        style={{
          scale,
          x,
          y,
          inset: compact ? '27% 4% 4% 15%' : undefined, transformOrigin: '84% 58%',
        }}
      >
        <svg
          viewBox={compact ? '574 10 535 590' : '0 0 1100 584'}
          preserveAspectRatio={compact ? 'xMidYMid meet' : 'xMidYMid slice'}
          className="absolute inset-0 h-full w-full"
          fill="none"
          overflow="visible"
        >
          {/* Background horizontal guide lines */}
          {gridY.map((gy, i) => (
            <motion.line
              key={`h${gy}`}
              x1="0"
              x2="1400"
              y1={gy}
              y2={gy}
              stroke={GUIDE_DARK}
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                delay: 1.5 + i * 0.12,
                duration: 1.2,
                ease: EASE_OUT,
              }}
            />
          ))}

          {/* Background vertical guide lines */}
          {gridX.map((gx, i) => (
            <motion.line
              key={`v${gx}`}
              y1="0"
              y2="640"
              x1={gx}
              x2={gx}
              stroke={GUIDE_DARK}
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                delay: 1.65 + i * 0.14,
                duration: 1.2,
                ease: EASE_OUT,
              }}
            />
          ))}

          {/* Diamond connecting lines */}
          {[...edges, ...extraEdges].map((d, i) => (
            <motion.path
              key={i}
              d={d}
              stroke="rgba(255,255,255,0.78)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                delay: 3.1 + i * 0.09,
                duration: 0.85,
                ease: EASE_OUT,
              }}
            />
          ))}

          {/* Blue network nodes — last animation */}
          {allNodes.map(([nx, ny], i) => (
            <motion.rect
              key={i}
              x={nx - 4}
              y={ny - 4}
              width="8"
              height="8"
              rx="2"
              fill="#1b1819"
              stroke="#2f6bff"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                transformBox: 'fill-box',
                transformOrigin: 'center',
              }}
              transition={{
                delay: 4.1 + i * 0.055,
                duration: 0.45,
                ease: EASE_OUT,
              }}
            />
          ))}
        </svg>
      </motion.div>

      {/* Main heading */}
      <motion.h1
        className="pointer-events-none absolute z-10 select-none whitespace-nowrap font-bold leading-none tracking-[-0.02em] text-white"
        style={{
          left: compact ? 44 + w * 0.05 : t.left,
          top: compact ? '15%' : t.centerY,
          fontSize: compact ? 'min(15vw, 104px)' : t.fontSize,
          y: titleY,
        }}
        initial={
          handoff
            ? false
            : {
                opacity: 0,
                filter: 'blur(8px)',
              }
        }
        animate={{
          opacity: 1,
          filter: 'blur(0px)',
        }}
        transition={{
          delay: 0.15,
          duration: 0.8,
          ease: EASE_OUT,
        }}
      >
        {title}
      </motion.h1>
    </section>
  )
}
