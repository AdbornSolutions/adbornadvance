import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { uiux } from '../../data/graphic'
import GridLines from './GridLines'
import PillarArt from './PillarArt'

/*
 * Pinned section (400vh tall, content sticks). Scrolling steps through the four pillars:
 * headline word turns black, number pill lights up, paragraph + illustration swap.
 */
export default function Pillars() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const { eyebrow, lead, items } = uiux.pillars
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.min(items.length - 1, Math.max(0, Math.floor(v * items.length)))))

  const jump = (i) => {
    const top = ref.current.offsetTop
    const room = ref.current.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + (room * (i + 0.5)) / items.length, behavior: 'smooth' })
  }

  return (
    <section ref={ref} data-cursor-theme="light" className="relative bg-white max-md:min-h-screen" style={{ height: '400vh' }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <GridLines theme="light" v={[64, '9.2vw', '16.4vw', '33.4vw', '50.4vw', '63.8vw', '83.8vw', '90.8vw']} h={['12vh', '37vh', '47vh', '88vh']} />

        <span className="absolute text-[clamp(10px,0.85vw,14px)] font-medium text-[#4b8df0] max-md:left-[calc(44px+5vw)] max-md:top-[7vh]" style={{ left: '10.2vw', top: 'calc(12vh + 0.5vw)' }}>
          {eyebrow}
        </span>

        <h2 className="absolute font-bold leading-[1.06] tracking-[-0.025em] max-md:left-[calc(44px+5vw)] max-md:top-[12vh] max-md:w-[calc(100vw-64px)] max-md:text-[clamp(30px,8vw,44px)]" style={{ left: '16.4vw', top: '12vh', width: '60vw', fontSize: 'clamp(34px, 4.1vw, 72px)' }}>
          {lead}{' '}
          {items.map((it, i) => (
            <span key={it.word}>
              {i === items.length - 1 && '& '}
              <span className="transition-colors duration-300" style={{ color: i === active ? '#111' : '#a6a6a6' }}>
                {it.word}
                <sup className="ml-[1px] align-top text-[0.32em] font-medium text-black">{i + 1}</sup>
                {i < items.length - 1 ? ',' : ''}
              </span>{' '}
            </span>
          ))}
        </h2>

        <div className="absolute flex gap-1.5 max-md:left-[calc(44px+5vw)] max-md:top-[42vh]" style={{ left: '16.4vw', top: '50vh' }}>
          {items.map((it, i) => (
            <button
              key={it.word}
              onClick={() => jump(i)}
              aria-label={`${i + 1}: ${it.word}`}
              aria-current={i === active ? 'step' : undefined}
              className="flex h-7 min-w-7 items-center justify-center rounded-full border text-[clamp(11px,0.9vw,14px)] font-semibold transition-colors duration-300"
              style={{
                background: i === active ? '#111' : '#fff',
                borderColor: i === active ? '#111' : '#777',
                color: i === active ? '#fff' : '#222',
              }}
            >
              {i + 1}
            </button>
          ))}
        </div>

        <div className="absolute max-md:left-[calc(44px+5vw)] max-md:top-[51vh] max-md:w-[calc(100vw-72px)]" style={{ left: '16.4vw', top: '68vh', width: '19vw', minWidth: 220 }}>
          <AnimatePresence mode="wait">
            <motion.p
              key={active}
              className="text-[clamp(15px,1.35vw,22px)] leading-[1.5] text-[#8a8a8a]"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {items[active].text}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="absolute flex items-center justify-center bg-[#f3f1ee] max-md:left-[calc(44px+5vw)] max-md:top-[68vh] max-md:h-[24vh] max-md:w-[min(68vw,280px)]" style={{ left: '63.8vw', top: '47vh', width: '20vw', height: '20vw' }}>
          <AnimatePresence mode="wait">
            <PillarArt key={active} index={active} />
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
