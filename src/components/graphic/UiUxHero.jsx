import { motion, useReducedMotion } from 'framer-motion'

const gridLine = '#27344f'

export default function UiUxHero({ handoff }) {
  const reduceMotion = useReducedMotion()
  const settle = { duration: reduceMotion ? 0 : 0.7, ease: [0.76, 0, 0.24, 1] }
  const lineTransition = (delay) => ({ duration: reduceMotion ? 0 : 1.1, delay: reduceMotion ? 0 : delay, ease: [0.76, 0, 0.24, 1] })

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#1b1819]" aria-label="UI/UX Work">
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" initial="hidden" animate={handoff ? 'hidden' : 'shown'}>
        <motion.div className="absolute inset-y-0 left-[4.5%] border-l" style={{ borderColor: gridLine, transformOrigin: 'top' }} variants={{ hidden: { scaleY: 0 }, shown: { scaleY: 1 } }} transition={lineTransition(0.05)} />
        <motion.div className="absolute inset-y-0 left-[16.2%] border-l" style={{ borderColor: gridLine, transformOrigin: 'bottom' }} variants={{ hidden: { scaleY: 0 }, shown: { scaleY: 1 } }} transition={lineTransition(0.12)} />
        <motion.div className="absolute inset-y-0 left-[63%] border-l" style={{ borderColor: gridLine, transformOrigin: 'top' }} variants={{ hidden: { scaleY: 0 }, shown: { scaleY: 1 } }} transition={lineTransition(0.2)} />
        <motion.div className="absolute inset-y-0 right-[16.2%] border-l" style={{ borderColor: gridLine, transformOrigin: 'bottom' }} variants={{ hidden: { scaleY: 0 }, shown: { scaleY: 1 } }} transition={lineTransition(0.28)} />
        <motion.div className="absolute inset-x-0 top-[43%] border-t" style={{ borderColor: gridLine, transformOrigin: 'left' }} variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }} transition={lineTransition(0.32)} />
        <motion.div className="absolute inset-x-0 top-[56%] border-t" style={{ borderColor: gridLine, transformOrigin: 'right' }} variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }} transition={lineTransition(0.4)} />
        <motion.div className="absolute inset-x-0 bottom-[20%] border-t" style={{ borderColor: gridLine, transformOrigin: 'left' }} variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }} transition={lineTransition(0.48)} />
      </motion.div>

      <motion.div className="absolute inset-0" initial={false} animate={{ opacity: handoff ? 1 : 0 }} transition={{ duration: 0.01 }}>
        <h1 className="absolute left-[16.5%] top-1/2 max-w-[72%] -translate-y-1/2 text-[clamp(3.5rem,11vw,10rem)] font-bold leading-[0.9] tracking-[-0.065em] text-white">
          UI/UX DESIGN
        </h1>
      </motion.div>

      <motion.div className="absolute inset-0" initial={false} animate={{ opacity: handoff ? 0 : 1 }} transition={{ duration: 0.5, delay: handoff ? 0 : 0.12 }}>
        <span className="absolute left-[2%] top-5 text-[10px] tracking-wide text-white/70 [writing-mode:vertical-rl] sm:left-[1.8%] sm:top-8">UI/UX Design</span>

        <motion.svg aria-hidden="true" viewBox="0 0 100 80" className="absolute left-[19%] top-[26%] h-[clamp(48px,8vw,112px)] w-[clamp(64px,11vw,150px)] text-[#b8ee22]" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={reduceMotion ? false : { opacity: 0, pathLength: 0 }} animate={{ opacity: 1, pathLength: 1 }} transition={{ ...settle, delay: 0.2 }}>
          <path d="M10 24 28 39 43 9 55 38 77 19 81 64 17 68Z" />
        </motion.svg>
        <motion.h1 className="absolute left-[19%] top-[47%] text-[clamp(3rem,8vw,7.5rem)] font-bold leading-[0.95] tracking-[-0.06em] text-white" initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ ...settle, delay: 0.38 }}>
          UIUX WORK
        </motion.h1>
        <motion.svg aria-hidden="true" viewBox="0 0 80 60" className="absolute left-[35%] top-[30%] h-[clamp(28px,4vw,54px)] w-[clamp(38px,5vw,68px)] text-[#4de0ee]" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" initial={reduceMotion ? false : { opacity: 0, pathLength: 0 }} animate={{ opacity: 1, pathLength: 1 }} transition={{ ...settle, delay: 0.52 }}>
          <path d="M15 8v24m25-32-5 30m32-20L49 31" />
        </motion.svg>
        <motion.svg aria-hidden="true" viewBox="0 0 80 80" className="absolute right-[11%] top-[28%] h-[clamp(42px,6vw,78px)] w-[clamp(42px,6vw,78px)] text-[#ee4a24]" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={reduceMotion ? false : { opacity: 0, pathLength: 0 }} animate={{ opacity: 1, pathLength: 1 }} transition={{ ...settle, delay: 0.62 }}>
          <path d="m20 8 26 11-15 10 20 12-18 5 9 24-22-30 14-4-17-10z" />
        </motion.svg>
        <motion.svg aria-hidden="true" viewBox="0 0 64 64" className="absolute left-[24%] top-[69%] h-[clamp(34px,4.5vw,58px)] w-[clamp(34px,4.5vw,58px)] text-[#0b62fe]" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={reduceMotion ? false : { opacity: 0, scale: 0.75, rotate: -10 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ ...settle, delay: 0.72 }}>
          <path d="M12 9h31l9 9v29H12z M21 24l-5 6 5 6m14-12 5 6-5 6m-4-15-5 20" />
        </motion.svg>
        <motion.svg aria-hidden="true" viewBox="0 0 100 80" className="absolute right-[18%] top-[12%] h-[clamp(54px,9vw,126px)] w-[clamp(72px,12vw,168px)] text-[#0b62fe]" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={reduceMotion ? false : { opacity: 0, pathLength: 0 }} animate={{ opacity: 1, pathLength: 1 }} transition={{ ...settle, delay: 0.35 }}>
          <path d="M8 18h23l8 8h51L80 68H17Z M17 68 8 18 M31 26l-3 20h51" />
        </motion.svg>
        <motion.svg aria-hidden="true" viewBox="0 0 100 100" className="absolute right-[24%] top-[50%] h-[clamp(46px,8vw,112px)] w-[clamp(46px,8vw,112px)] text-[#c7a8ec]" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={reduceMotion ? false : { opacity: 0, scale: 0.8, rotate: -12 }} animate={{ opacity: 1, scale: 1, rotate: -12 }} transition={{ ...settle, delay: 0.45 }}>
          <path d="M50 87 15 51C-1 31 24 11 41 31l9 12 9-12c17-20 42 0 26 20Z" />
        </motion.svg>

       
        <p className="absolute bottom-7 right-7 text-[10px] uppercase tracking-[0.2em] text-white/40">Scroll to explore</p>
      </motion.div>
    </section>
  )
}
