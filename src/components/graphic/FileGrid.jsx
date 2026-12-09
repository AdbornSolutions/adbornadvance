import { motion } from 'framer-motion'
import { uiux } from '../../data/graphic'
import { EASE_OUT } from '../../lib/layout'
import GridLines from './GridLines'
import SmartImg from './SmartImg'

/* Statement 2 + the tidy 4×2 "files" grid (same pictures as the collage, now organised). */
const CELL = 17 // vw

export default function FileGrid() {
  return (
    <section data-cursor-theme="light" className="relative bg-white" style={{ height: '58vw' }}>
      <GridLines theme="light" v={[64, '9.2vw', '16.4vw', '33.4vw', '50.4vw', '67.4vw', '84.4vw', '90.8vw']} h={['3vw', '12vw', '24vw', `${24 + CELL}vw`, `${24 + CELL * 2}vw`]} />

      <motion.h3
        className="absolute font-bold leading-[1.1] tracking-[-0.015em] text-black"
        style={{ left: '16.4vw', top: '5vw', fontSize: 'clamp(22px, 2.55vw, 52px)' }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.9, ease: EASE_OUT }}
      >
        {uiux.statement2.lines.map((l) => (
          <span key={l} className="block">
            {l}
          </span>
        ))}
      </motion.h3>

      <div className="absolute grid grid-cols-4" style={{ left: '16.4vw', top: '24vw', width: `${CELL * 4}vw` }}>
        {uiux.files.map((f, i) => (
          <motion.figure
            key={f.id}
            className="relative m-0 flex flex-col items-center justify-center"
            style={{ height: `${CELL}vw` }}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8%' }}
            transition={{ duration: 0.8, delay: (i % 4) * 0.08 + Math.floor(i / 4) * 0.15, ease: EASE_OUT }}
          >
            <div className="flex items-center justify-center" style={{ width: `${f.thumb.w}vw`, height: `${f.thumb.h}vw` }}>
              <SmartImg src={f.src} alt={f.name} className="h-full w-full" fit={f.kind === 'photo' ? 'cover' : 'contain'} style={f.kind === 'photo' ? {} : { filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.15))' }} />
            </div>
            <figcaption className="absolute bottom-[1.3vw] left-[1.2vw] text-[clamp(9px,0.8vw,13px)] font-medium text-[#4b8df0]">{f.name}</figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  )
}
