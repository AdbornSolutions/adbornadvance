import { motion } from 'framer-motion'
import { logo } from '../../data/logoPaths'

/*
 * Card illustrations (one per tile). Grid.jsx drives them: the card is a motion.a with
 * animate="rest" / whileHover + whileTap="highlight", so every shape below just declares what it looks like
 * in the `rest` and `highlight` state (variants are inherited from the card – no CSS needed).
 *
 *  rest      → coloured, solid artwork
 *  highlight → white outline artwork (+ the little extras from the reference: moon, arrows, burst …)
 *
 * Add a new one: write a component here and register it in `ART` at the bottom.
 */

const CLEAR = 'rgba(255,255,255,0)'
const WHITE = '#fff'

/** fill → outline */
const solid = (fill) => ({
  variants: { rest: { fill, stroke: CLEAR }, highlight: { fill: CLEAR, stroke: WHITE } },
  strokeWidth: 1.4,
  vectorEffect: 'non-scaling-stroke',
  strokeLinejoin: 'round',
})

/** line colour → white */
const line = (stroke) => ({
  variants: { rest: { stroke }, highlight: { stroke: WHITE } },
  fill: 'none',
  vectorEffect: 'non-scaling-stroke',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
})

/** hand-drawn stroke that draws itself in on hover (delay / duration in seconds) */
const draw = (delay, duration) => ({
  variants: {
    rest: { pathLength: 0, opacity: 0, transition: { duration: 0.2 } },
    highlight: { pathLength: 1, opacity: 1, transition: { pathLength: { delay, duration, ease: [0.65, 0, 0.35, 1] }, opacity: { delay, duration: 0.01 } } },
  },
  fill: 'none',
  stroke: WHITE,
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
})

/** small rounded node: filled → hollow white */
function Node({ left, top, size = 12, color, radius = 3 }) {
  return (
    <motion.span
      className="absolute -translate-x-1/2 -translate-y-1/2 border-[1.5px]"
      style={{ left, top, width: size, height: size, borderRadius: radius }}
      variants={{
        rest: { backgroundColor: color, borderColor: color },
        highlight: { backgroundColor: CLEAR, borderColor: WHITE },
      }}
    />
  )
}

/* ───────── UI/UX tile: V-graph → hand-drawn arrows between three nodes ───────── */
const NET_NODES = [
  ['13%', '45%'],
  ['86.5%', '68%'],
  ['13%', '88%'],
]

function Network({ a }) {
  return (
    <>
      <svg viewBox="0 0 100 157" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" fill="none">
        <motion.path d="M13 70.7 L86.5 106.8 L13 138.2" stroke={a[0]} strokeWidth="0.6" variants={{ rest: { opacity: 1 }, highlight: { opacity: 0 } }} transition={{ duration: 0.3 }} />
        <motion.path strokeWidth="0.7" {...draw(0.25, 0.8)} d="M21 64.4 C 30 59.7 50 58.1 57 67.5 C 62 75.4 60 86.4 54 89.5 C 48 91.1 47 78.5 54 75.4 C 63 72.2 76 84.8 83 98.9" />
        <motion.path strokeWidth="0.7" {...draw(1.0, 0.2)} d="M76.5 93.4 L83 99.7 L86 94.2" />
        <motion.path strokeWidth="0.7" {...draw(0.85, 0.7)} d="M80 105.2 C 62 102 44 103.6 34 111.5 C 26 117.8 22 125.6 17 135" />
        <motion.path strokeWidth="0.7" {...draw(1.5, 0.2)} d="M14.5 126.4 L17 135.8 L23 134.2" />
      </svg>
      {NET_NODES.map(([l, t], i) => (
        <Node key={i} left={l} top={t} size={18} color={a[1]} radius={4} />
      ))}
    </>
  )
}

/* ───────── Video tile ───────── */
function Play({ a }) {
  return (
    <svg viewBox="0 0 100 100" className="absolute bottom-[8%] right-[7%] aspect-square h-[34%] w-auto overflow-visible">
      <motion.path d="M22 10 L90 50 L22 90 Z" {...solid(a[0])} />
    </svg>
  )
}

/* ───────── Logo tile: the mark bursts apart and snaps back together as an outline ───────── */
function Mark({ a }) {
  return (
    <motion.svg
      viewBox={logo.viewBox}
      className="absolute bottom-[9%] right-[9%] w-[34%] overflow-visible"
      variants={{
        rest: { rotate: 0, scale: 1, transition: { duration: 0.3 } },
        highlight: { rotate: [0, -50, 0], scale: [1, 0.5, 1], transition: { duration: 1, times: [0, 0.4, 1], ease: 'easeOut' } },
      }}
    >
      {logo.paths.map((d, i) => (
        <motion.path key={i} d={d} fillRule="evenodd" {...solid(a[0])} />
      ))}
    </motion.svg>
  )
}

/* ───────── SEO tile: "Aa" fill → outline ───────── */
function Type({ a }) {
  return (
    <motion.span
      className="absolute bottom-[1%] right-[6%] font-bold leading-none"
      style={{ fontSize: 'clamp(56px, 7.6vw, 132px)', WebkitTextStrokeWidth: '1.3px' }}
      variants={{
        rest: { color: a[0], WebkitTextStrokeColor: CLEAR },
        highlight: { color: CLEAR, WebkitTextStrokeColor: WHITE },
      }}
    >
      Aa
    </motion.span>
  )
}

/* ───────── Meta Ads tile ───────── */
function Squares({ a }) {
  return (
    <svg viewBox="0 0 100 100" className="absolute bottom-[3%] right-[9%] aspect-square w-[40%] overflow-visible">
      <motion.rect x="0" y="0" width="50" height="50" {...solid(a[0])} />
      <motion.circle cx="25" cy="25" r="14" {...solid(a[1])} />
      <motion.rect x="50" y="50" width="50" height="50" {...solid(a[0])} />
      <motion.circle cx="75" cy="75" r="14" {...solid(a[1])} />
    </svg>
  )
}

/* ───────── Work tile: picture → outline frame + wave, the sun turns into a crescent moon ───────── */
function Image({ a }) {
  return (
    <svg viewBox="0 0 100 78" className="absolute bottom-[7%] right-[5%] w-[38%] overflow-visible">
      <motion.rect width="100" height="78" {...solid(a[0])} />
      <motion.path d="M0 62 C 22 40, 40 70, 62 52 S 90 40, 100 46 V78 H0 Z" {...solid(a[1])} />
      <motion.circle cx="35" cy="30" r="8" fill={a[1]} variants={{ rest: { opacity: 1, scale: 1 }, highlight: { opacity: 0, scale: 0.6 } }} style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
      <motion.path
        d="M31 21 A 9 9 0 1 0 41 36 A 7.5 7.5 0 0 1 31 21 Z"
        fill="none"
        stroke={WHITE}
        strokeWidth="1.4"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        variants={{ rest: { opacity: 0, x: 5 }, highlight: { opacity: 1, x: 0, transition: { delay: 0.15, duration: 0.45 } } }}
      />
    </svg>
  )
}

/* ───────── About tile: easing curve with both handles ───────── */
const CURVE_NODES = [
  ['18%', '91%'],
  ['41%', '91%'],
  ['65%', '19.5%'],
  ['90%', '19.5%'],
]

function Curve({ a }) {
  return (
    <>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <motion.path d="M18 91 C 41 91, 65 19.5, 90 19.5 M18 91 H41 M65 19.5 H90" strokeWidth="1.6" {...line(a[0])} />
      </svg>
      {CURVE_NODES.map(([l, t], i) => (
        <Node key={i} left={l} top={t} size={12} color={a[1]} />
      ))}
    </>
  )
}

/* ───────── Contact tile: sparkle fill → outline, turns a quarter ───────── */
function Spark({ a }) {
  return (
    <motion.svg
      viewBox="0 0 100 100"
      className="absolute bottom-[7%] left-[10%] aspect-square w-[44%] overflow-visible"
      variants={{
        rest: { rotate: 0, scale: 1, transition: { duration: 0.35 } },
        highlight: { rotate: 90, scale: 1.06, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
      }}
    >
      <motion.path d="M50 4 C 54 34, 66 46, 96 50 C 66 54, 54 66, 50 96 C 46 66, 34 54, 4 50 C 34 46, 46 34, 50 4 Z" {...solid(a[0])} />
    </motion.svg>
  )
}

const ART = { network: Network, play: Play, mark: Mark, type: Type, squares: Squares, image: Image, curve: Curve, spark: Spark }

export default function CardArt({ name, colors, transition }) {
  const Art = ART[name]
  return Art ? (
    <motion.div className="pointer-events-none absolute inset-0" transition={transition}>
      <Art a={colors} />
    </motion.div>
  ) : null
}
