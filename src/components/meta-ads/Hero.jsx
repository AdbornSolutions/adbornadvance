
import { motion } from 'framer-motion'
import { EASE_OUT, pageTitleMetrics } from '../../lib/layout'
import { useViewport } from '../../hooks/useViewport'
import { META_HERO } from '../../data/metaAdsContent'
import { GUIDE_DARK } from './Guides'
import { useRewrite } from './useRewrite'

const Quote = ({ className = '', flip = false }) => (
  <svg
    viewBox="0 0 40 32"
    className={className}
    style={flip ? { transform: 'rotate(180deg)' } : undefined}
    fill="currentColor"
    aria-hidden
  >
    <path d="M0 32V19C0 8 5 1.5 15 0l2 4.6C11.800 6 9.600 9.400 9.400 13H17v19zM23 32V19C23 8 28 1.500 38 0l2 4.600C34.800 6 32.600 9.400 32.400 13H40v19z" />
  </svg>
)

function Pill({ phase, label, className = '' }) {
  const dots = phase === 'dots'

  return (
    <motion.span
      layout
      className={`absolute z-10 inline-flex h-[clamp(20px,1.9vw,30px)] items-center justify-center rounded-full bg-white px-[0.9vw] text-[clamp(8px,0.72vw,12px)] font-semibold max-md:h-6 max-md:whitespace-nowrap max-md:px-2 max-md:text-[clamp(9px,2.5vw,12px)] ${className}`}
      style={{
        color: phase === 'press' ? '#2f6bff' : '#1b1819',
        minWidth: dots ? '3.6vw' : undefined,
      }}
      transition={{ duration: 0.3 }}
    >
      {dots ? (
        <span className="flex gap-[3px]">
          {[0, 1, 2].map((d) => (
            <motion.i
              key={d}
              className="block h-[5px] w-[5px] rounded-full bg-[#2f6bff]"
              animate={{ y: [0, -4, 0] }}
              transition={{
                duration: 0.7,
                repeat: Infinity,
                delay: d * 0.12,
              }}
            />
          ))}
        </span>
      ) : (
        <>
          <svg
            className="mr-1.5"
            width="9"
            height="9"
            viewBox="0 0 10 10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <path d="M5 0v3M5 7v3M0 5h3M7 5h3" />
          </svg>
          {label}
        </>
      )}
    </motion.span>
  )
}

function Card({ text, typing, bg, fg, className, style }) {
  return (
    <motion.div
      className={`absolute flex flex-col p-[1.3vw] max-md:p-3 max-md:[--quote-size:clamp(14px,4vw,20px)] ${className}`}
      style={{ background: bg, color: fg, ...style }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.5,
        duration: 0.9,
        ease: EASE_OUT,
      }}
    >
      <Quote className="h-[clamp(9px,0.85vw,14px)] w-auto shrink-0" />

      {bg === '#14573a' && (
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="pointer-events-none absolute right-[8%] top-[23%] h-[42%] w-[24%] max-md:top-auto max-md:bottom-2 max-md:left-3 max-md:h-[20%] text-[#b8ee22] opacity-75"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M15 78 C28 70 30 54 43 51 C54 48 58 63 69 55 C77 49 75 34 87 24" />
          <path d="M73 24 L87 24 L87 38" />
          <path d="M17 30 L20 38 L28 41 L20 44 L17 52 L14 44 L6 41 L14 38 Z" fill="currentColor" stroke="none" />
        </svg>
      )}

      <p
        className="relative z-[1] mt-[1.1vw] max-w-[95%] font-bold leading-[1.12] tracking-[-0.025em] max-md:mt-2 max-md:max-w-full"
        style={{ fontSize: 'var(--quote-size, clamp(14px,1.75vw,30px))' }}
      >
        {text}
        {typing && (
          <span className="ml-[2px] inline-block h-[0.9em] w-[2px] translate-y-[0.1em] animate-pulse bg-current" />
        )}
      </p>

      <Quote
        flip
        className="mt-auto h-[clamp(9px,0.85vw,14px)] w-auto self-end shrink-0"
      />
    </motion.div>
  )
}

function Sketch() {
  const pts = [
    [6, 92],
    [24, 78],
    [38, 84],
    [56, 52],
    [72, 58],
    [92, 14],
  ]

  const d = pts
    .map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`)
    .join(' ')

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full"
      fill="none"
    >
      {[20, 40, 60, 80].map((y) => (
        <line
          key={y}
          x1="0"
          x2="100"
          y1={y}
          y2={y}
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      ))}

      <motion.path
        d={d}
        stroke="#fff"
        strokeWidth="1.4"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{
          delay: 0.9,
          duration: 2,
          ease: 'easeInOut',
        }}
      />

      {pts.map((p, i) => (
        <motion.rect
          key={i}
          x={p[0] - 1.2}
          y={p[1] - 2.2}
          width="2.4"
          height="4.4"
          fill="#0b0a0a"
          stroke="#fff"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 + i * 0.3 }}
        />
      ))}
    </svg>
  )
}

export default function Hero({ title, handoff }) {
  const { w, h } = useViewport()
  const t = pageTitleMetrics(w, h)

  const top = useRewrite(META_HERO.topCards, { offset: 2800 })
  const bot = useRewrite(META_HERO.bottomCards, { offset: 5200 })

  return (
    <section
      data-cursor-theme="dark"
      className="relative h-screen overflow-hidden bg-ink max-md:h-[clamp(540px,150vw,700px)]"
    >
      {/* Original guide lines */}
      <span
        className="absolute inset-y-0 left-[50px] w-px max-md:left-[44px]"
        style={{ background: GUIDE_DARK }}
      />

      {['30%', '70%'].map((y, i) => (
        <motion.span
          key={y}
          className="absolute left-[50px] right-0 h-px origin-left max-md:left-[44px]"
          style={{ top: y, background: GUIDE_DARK }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            delay: 0.4 + i * 0.2,
            duration: 1.3,
            ease: EASE_OUT,
          }}
        />
      ))}

      <span
        className="absolute inset-y-0 left-[77%] w-px max-md:left-[52%]"
        style={{ background: GUIDE_DARK }}
      />

      <span
        className="absolute inset-y-0 left-[47%] w-px max-md:hidden"
        style={{ background: GUIDE_DARK }}
      />

      {/* Top left quotation */}
      <motion.div
        className="absolute left-[3.8vw] top-[5vh] text-white max-md:left-[60px] max-md:top-[6%]"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          delay: 0.6,
          duration: 0.8,
          ease: EASE_OUT,
        }}
      >
        <Quote className="h-[clamp(18px,2.2vw,34px)] w-auto" />
      </motion.div>

      {/* Top right yellow quote card */}
      <Pill
        phase={top.phase}
        label={META_HERO.pill}
        className="left-[56%] top-[7%] max-md:left-[calc(26%+22px)] max-md:top-[20%] max-md:-translate-x-1/2"
      />

      <Card
        text={top.text}
        typing={top.typing}
        bg="#f2d04b"
        fg="#1b1819"
        className="left-[77%] right-0 top-0 h-[30%] max-md:left-[52%]"
      />

      {/* Main heading */}
      <motion.h1
        className="pointer-events-none absolute z-10 select-none whitespace-nowrap font-bold leading-none tracking-[-0.02em] text-white"
        style={{
          left: w < 768 ? 44 + w * 0.045 : t.left,
          top: w < 768 ? '46%' : t.centerY,
          fontSize: w < 768 ? 'min(12vw, 66px)' : t.fontSize,
          y: '-50%',
        }}
        initial={handoff ? false : { opacity: 0, filter: 'blur(8px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{
          delay: 0.15,
          duration: 0.8,
          ease: EASE_OUT,
        }}
      >
        {title}
      </motion.h1>

      {/* Bottom rewrite pill */}
      <Pill
        phase={bot.phase}
        label={META_HERO.pill}
        className="left-[54%] top-[63%] -translate-x-1/2 max-md:left-[52%] max-md:top-[60%]"
      />

      {/* Bottom left hand-drawn chart */}
      <div className="absolute left-[16%] top-[70%] h-[30%] w-[38%] max-md:left-auto max-md:right-[48%] max-md:top-auto max-md:bottom-0 max-md:w-[min(210px,calc(52%-52px))] max-md:h-[min(30%,calc(52vw-52px))]">
        <Sketch />

        <span className="absolute bottom-0 left-[58%] h-[48%] w-[26%] bg-[#b8ee22]" />
      </div>

      {/* Bottom green quote card */}
      <Card
        text={bot.text}
        typing={bot.typing}
        bg="#14573a"
        fg="#fff"
        className="left-[54%] top-[70%] h-[30%] w-[23%] max-md:left-[52%] max-md:w-[48%]"
      />

      {/* Bottom right quotation */}
      <motion.div
        className="absolute bottom-[3%] right-[6%] text-white max-md:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <Quote
          flip
          className="h-[clamp(22px,3vw,48px)] w-auto"
        />
      </motion.div>
    </section>
  )
}
