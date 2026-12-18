import { motion } from 'framer-motion'
import { uiux } from '../../data/graphic'

/*
 * Hand-drawn doodles in the hero. Every stroke "draws itself" (pathLength) one after another.
 * To move one: change cx / cy (vw / vh of the hero). To add one: copy a <Doodle> block.
 * All strokes are SVG paths in a 100-unit box, so shapes are easy to tweak.
 */
const BASE = 1.7 // seconds after the page opens before the first doodle starts

function Stroke({ d, color, delay, width = 4.5, fill = 'none' }) {
  return (
    <motion.path
      d={d}
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
      fill={fill}
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ delay, duration: 0.9, ease: [0.45, 0, 0.2, 1] }}
    />
  )
}

function Doodle({ cx, cy, w, mobile, vb, children, rotate = 0 }) {
  return (
    <div className="absolute" style={{ left: `${cx}vw`, top: `${cy}vh`, width: mobile ? `${w}vmin` : `${w}vw`, transform: `translate(-50%,-50%) rotate(${rotate}deg)` }}>
      <svg viewBox={vb} className="block w-full overflow-visible" fill="none">
        {children}
      </svg>
    </div>
  )
}

const LIME = '#b8ee22'
const CYAN = '#2fd2e4'
const BLUE = '#2f6bff'
const RED = '#ee4a24'
const LAV = '#c7a8ec'

export default function Doodles({ mobile }) {
  // Position centres in viewport units and cap the artwork on short screens.
  const place = (cx, cy, w, phoneX, phoneY, phoneSize) =>
    mobile ? { cx: phoneX, cy: phoneY, w: phoneSize, mobile } : { cx, cy, w }
  return (
    <div className="pointer-events-none absolute inset-0 z-[12] overflow-hidden">
      {/* crown */}
      <Doodle {...place(23, 30, 6.4, 30, 25, 17)} vb="0 0 100 80" rotate={-3}>
        <Stroke color={LIME} delay={BASE} width={5} d="M6 70 L10 18 L32 42 L50 8 L68 42 L90 18 L94 70 Q50 77 6 70 Z" />
      </Doodle>

      {/* sparkle dashes */}
      <Doodle {...place(37.5, 36, 5, 51, 39, 11)} vb="0 0 100 60">
        <Stroke color={CYAN} delay={BASE + 0.15} width={6} d="M10 8 L18 46" />
        <Stroke color={CYAN} delay={BASE + 0.25} width={6} d="M46 2 L50 44" />
        <Stroke color={CYAN} delay={BASE + 0.35} width={6} d="M92 10 L74 44" />
      </Doodle>

      {/* folder */}
      <Doodle {...place(58, 17.5, 9.8, 60, 14, 20)} vb="0 0 100 80" rotate={4}>
        <Stroke color={BLUE} delay={BASE + 0.3} width={5} d="M6 22 Q6 12 16 12 L38 12 L48 24 L84 24 Q94 24 94 34 L94 66 Q94 76 84 76 L16 76 Q6 76 6 66 Z" />
        <Stroke color={BLUE} delay={BASE + 0.6} width={5} d="M10 40 Q50 34 92 40" />
      </Doodle>

      {/* lightning bolt */}
      <Doodle {...place(88.5, 32, 4.2, 83, 31, 10)} vb="0 0 60 120" rotate={6}>
        <Stroke color={RED} delay={BASE + 0.45} width={5} d="M40 4 L8 62 L30 64 L14 116 L52 46 L30 44 L50 4 Z" />
      </Doodle>

      {/* "ME" tag */}
      <motion.div
        className="absolute"
        style={mobile ? { right: '5vw', top: '12vh' } : { left: '92.6vw', top: '20.5vh' }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: BASE + 0.75, duration: 0.45, ease: [0.34, 1.56, 0.64, 1] }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" className="absolute -bottom-[6px] -left-[10px] -rotate-[20deg]" fill="none" stroke={RED} strokeWidth="2" strokeLinejoin="round">
          <path d="M2 2 L2 11 L5 8.5 L7.5 12 L9.3 11 L7.2 7.6 L11 7.6 Z" />
        </svg>
        <span className="block rounded-[5px] border-2 px-[6px] py-[1px] text-[11px] font-bold tracking-[0.06em]" style={{ borderColor: RED, color: RED }}>
          {uiux.hero.meLabel}
        </span>
      </motion.div>

      {/* heart */}
      <Doodle {...place(72.5, 58, 6.4, 75, 70, 17)} vb="0 0 100 95" rotate={3}>
        <Stroke color={LAV} delay={BASE + 0.6} width={5} d="M50 90 C 8 60, 4 28, 28 17 C 41 11, 48 19, 50 28 C 52 19, 60 11, 72 17 C 96 28, 92 60, 50 90 Z" />
      </Doodle>

      {/* paper-plane badge */}
      <Doodle {...place(25, 70, 3.7, 32, 76, 13)} vb="0 0 100 100">
        <Stroke color={BLUE} delay={BASE + 0.8} width={5} d="M28 6 L72 6 Q94 6 94 28 L94 72 Q94 94 72 94 L28 94 Q6 94 6 72 L6 28 Q6 6 28 6 Z" />
        <Stroke color={BLUE} delay={BASE + 1.1} width={5} d="M26 54 L76 26 L60 76 L50 57 Z" />
        <Stroke color={BLUE} delay={BASE + 1.3} width={5} d="M50 57 L76 26" />
      </Doodle>
    </div>
  )
}
