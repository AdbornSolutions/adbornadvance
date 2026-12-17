import { motion } from 'framer-motion'
import { EASE_OUT } from '../../lib/layout'
import { TOOLS } from '../../data/seoContent'
import Guides from './Guides'
import { LABELS } from './content'

/*
 * Tools on a wave. Positions come from src/data/seoContent.js (x, y in a 1000 x 260 grid, label above / below).
 * The wave is a smooth curve through every node; it draws itself when the section scrolls into view.
 * Redesign: gradient wave, flowing dashes, pulsing nodes, numbered glass labels, vertical timeline on mobile.
 */
const W = 1000
const H = 260

function curve(pts) {
  // Catmull-Rom → cubic bezier
  let d = `M${pts[0][0]} ${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] ?? p2
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${p2[0]} ${p2[1]}`
  }
  return d
}

const inView = { once: true, margin: '-20%' }

export default function Tools() {
  const mid = H / 2
  const pts = [[0, mid + 40], ...TOOLS.map((t) => [t.x, t.y]), [W, mid - 10]]
  const d = curve(pts)

  return (
    <section className="relative z-10 overflow-hidden bg-[#f5f8ff] py-[11vh] max-md:py-16">
      {/* soft background glow + dot grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-[10%] top-[-20%] h-[55vw] w-[55vw] rounded-full bg-[#0b62fe]/10 blur-[120px]" />
        <div className="absolute -right-[10%] bottom-[-25%] h-[45vw] w-[45vw] rounded-full bg-[#7c5cff]/10 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.55]"
          style={{
            backgroundImage: 'radial-gradient(rgba(11,98,254,0.14) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          }}
        />
      </div>

      <Guides panel={false} />

      <div className="relative z-[1] mx-[9.2vw] max-md:ml-[calc(44px+5vw)] max-md:mr-[5vw]">
        {/* header */}
        <motion.span
          className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#cfdcff] bg-white/80 px-4 py-1.5 text-[clamp(10px,0.8vw,13px)] font-bold uppercase tracking-[0.16em] text-brand shadow-[0_6px_18px_rgba(11,98,254,0.08)] backdrop-blur"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
          </span>
          {LABELS.toolsEyebrow}
        </motion.span>

        <motion.h2
          className="block font-extrabold leading-[0.95] tracking-[-0.04em] text-ink"
          style={{ fontSize: 'clamp(34px,5.2vw,96px)' }}
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-12%' }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
        >
          {LABELS.toolsTitle}
        </motion.h2>

        <motion.p
          className="mt-6 max-w-[30vw] border-l-2 border-brand/40 pl-4 text-[clamp(12px,1vw,16px)] leading-[1.6] text-[#6b6862] max-md:max-w-none"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.7, ease: EASE_OUT }}
        >
          {LABELS.toolsText}
        </motion.p>

        {/* desktop wave */}
        <div
          className="relative mt-[7vh] w-full max-md:hidden"
          style={{ aspectRatio: `${W} / ${H}` }}
        >
          {/* faint horizontal guide lines */}
          <div aria-hidden className="absolute inset-x-8 inset-y-0 flex flex-col justify-evenly">
            {[0, 1, 2, 3].map((n) => (
              <span key={n} className="h-px w-full bg-gradient-to-r from-transparent via-[#0b62fe]/10 to-transparent" />
            ))}
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" fill="none" overflow="visible">
            <defs>
              <linearGradient id="toolsWave" x1="0" y1="0" x2={W} y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#0b62fe" stopOpacity="0.3" />
                <stop offset="0.5" stopColor="#0b62fe" />
                <stop offset="1" stopColor="#7c5cff" />
              </linearGradient>
            </defs>
            {/* glow */}
            <motion.path d={d} stroke="url(#toolsWave)" strokeOpacity="0.16" strokeWidth="18" strokeLinecap="round" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={inView} transition={{ duration: 2.2, ease: 'easeInOut' }} />
            {/* main line */}
            <motion.path d={d} stroke="url(#toolsWave)" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={inView} transition={{ duration: 2.2, ease: 'easeInOut' }} />
            {/* flowing dashes */}
            <motion.path
              d={d}
              stroke="#ffffff"
              strokeOpacity="0.9"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="2 22"
              vectorEffect="non-scaling-stroke"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1, strokeDashoffset: [0, -96] }}
              viewport={inView}
              transition={{ opacity: { delay: 2.2, duration: 0.6 }, strokeDashoffset: { delay: 2.2, duration: 3.2, repeat: Infinity, ease: 'linear' } }}
            />
          </svg>

          {TOOLS.map((t, i) => {
            const above = t.place === 'above'
            return (
              <motion.div
                key={t.name}
                className="group absolute"
                style={{ left: `${(t.x / W) * 100}%`, top: `${(t.y / H) * 100}%` }}
                initial={{ opacity: 0, scale: 0.4 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={inView}
                transition={{ delay: 0.5 + i * 0.28, duration: 0.6, ease: EASE_OUT }}
              >
                {/* pulse ring */}
                <motion.span
                  className="absolute h-[clamp(13px,1.1vw,18px)] w-[clamp(13px,1.1vw,18px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand"
                  animate={{ scale: [1, 2.8], opacity: [0.35, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut', delay: i * 0.3 }}
                />
                {/* node */}
                <span className="absolute h-[clamp(13px,1.1vw,18px)] w-[clamp(13px,1.1vw,18px)] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-gradient-to-br from-[#3b82ff] to-brand shadow-[0_0_0_4px_rgba(11,98,254,0.16),0_6px_16px_rgba(11,98,254,0.4)] transition-transform duration-300 group-hover:scale-125" />
                {/* stem */}
                <span
                  className={`absolute left-0 w-px -translate-x-1/2 bg-gradient-to-b from-brand/50 to-transparent ${above ? 'bottom-[clamp(8px,0.8vw,12px)] h-[clamp(10px,1.2vw,18px)] rotate-180' : 'top-[clamp(8px,0.8vw,12px)] h-[clamp(10px,1.2vw,18px)]'}`}
                />
                {/* label */}
                <span
                  className={`absolute left-0 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-[#dbe6ff] bg-white/95 py-1.5 pl-1.5 pr-4 text-[clamp(10px,1vw,16px)] font-bold text-ink shadow-[0_10px_26px_rgba(20,35,70,0.12)] backdrop-blur transition-all duration-300 group-hover:-translate-y-1 group-hover:border-brand/40 group-hover:shadow-[0_14px_34px_rgba(11,98,254,0.22)] ${above ? 'bottom-[clamp(17px,2vw,30px)]' : 'top-[clamp(17px,2vw,30px)]'}`}
                >
                  <span className="grid h-[1.7em] min-w-[1.7em] place-items-center rounded-full bg-gradient-to-br from-brand to-[#5b8cff] font-mono text-[0.7em] font-bold text-white">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {t.name}
                </span>
              </motion.div>
            )
          })}
        </div>

        {/* mobile: vertical timeline */}
        <div className="relative mt-10 hidden max-md:block">
          <motion.span
            aria-hidden
            className="absolute bottom-6 left-[19px] top-6 w-0.5 origin-top rounded-full bg-gradient-to-b from-brand via-[#5b8cff] to-[#7c5cff]"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
          />
          <div className="flex flex-col gap-3.5">
            {TOOLS.map((tool, i) => (
              <motion.div
                key={tool.name}
                className="relative flex items-center gap-4"
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.5, ease: EASE_OUT }}
              >
                <span className="relative z-[1] grid h-10 w-10 shrink-0 place-items-center rounded-full border-[3px] border-white bg-gradient-to-br from-brand to-[#5b8cff] font-mono text-xs font-bold text-white shadow-[0_0_0_4px_rgba(11,98,254,0.14),0_6px_14px_rgba(11,98,254,0.3)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 rounded-2xl border border-[#dce7ff] bg-white/90 px-4 py-3.5 text-sm font-bold leading-tight text-ink shadow-[0_8px_24px_rgba(29,78,216,0.08)] backdrop-blur">
                  {tool.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
