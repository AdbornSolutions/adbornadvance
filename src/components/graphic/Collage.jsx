import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { uiux } from '../../data/graphic'
import { EASE, EASE_OUT } from '../../lib/layout'
import CollaboratorTag from '../cursor/CollaboratorTag'
import GridLines from './GridLines'
import SmartImg from './SmartImg'

/*
 * Scattered photo collage that overlaps the bottom of the hero and drifts at different speeds
 * (parallax) while "How we all work today is messy" scrolls through the middle.
 */
const SHADOW = { filter: 'drop-shadow(0 14px 28px rgba(0,0,0,0.22))' }

function Photo({ f, progress, index }) {
  const c = f.collage
  const y = useTransform(progress, [0, 1], [c.speed * 90, -c.speed * 90])
  return (
    <motion.div className="absolute" style={{ left: `${c.left}vw`, top: `${c.top}vw`, width: `${c.w}vw`, y, rotate: c.rot, zIndex: c.z }}>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.94 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '0px 0px 20% 0px' }}
        transition={{ duration: 0.9, delay: 0.9 + index * 0.08, ease: EASE_OUT }}
      >
        <SmartImg src={f.src} alt={f.name} className="block w-full" style={{ aspectRatio: c.ratio, ...(f.kind === 'photo' ? {} : SHADOW) }} fit={f.kind === 'photo' ? 'cover' : 'contain'} />
      </motion.div>
    </motion.div>
  )
}

export default function Collage() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const { lines, circle } = uiux.statement1
  const last = lines.length - 1

  return (
    <section ref={ref} data-cursor-theme="light" className="relative z-10 bg-white" style={{ height: '72vw' }}>
      <GridLines theme="light" v={[64, '9.2vw', '16.4vw', '33.4vw', '50.4vw', '67.4vw', '84.4vw']} h={['11vw', '29vw', '47vw']} />

      {uiux.files.map((f, i) => (
        <Photo key={f.id} f={f} progress={scrollYProgress} index={i} />
      ))}

      <h2 className="absolute z-[5] font-bold leading-[1.08] tracking-[-0.02em] text-black" style={{ left: '33.1vw', top: '17.6vw', fontSize: 'clamp(26px, 3.15vw, 64px)' }}>
        {lines.map((l, i) => (
          <span key={l} className="relative block">
            <span className="relative inline-block">
              {l}
              {circle && i === last && (
                <svg viewBox="0 0 200 70" preserveAspectRatio="none" className="pointer-events-none absolute -left-[6%] -top-[8%] h-[118%] w-[112%] overflow-visible" fill="none">
                  <motion.path
                    d="M30 14 C 80 -2, 170 4, 190 30 C 204 54, 120 70, 60 64 C 8 58, -6 30, 26 16 C 44 8, 70 6, 96 6"
                    stroke="#1d4ed8"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, margin: '-15%' }}
                    transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
                  />
                </svg>
              )}
            </span>
          </span>
        ))}
      </h2>

      {uiux.collaborators.map((c) => (
        <CollaboratorTag key={c.name} {...c} />
      ))}
    </section>
  )
}
