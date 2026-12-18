
import { useRef } from 'react'
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from 'framer-motion'
import { useViewport } from '../../hooks/useViewport'
import { railSize } from '../../lib/layout'
import Guides from './Guides'
import SmartImg from './SmartImg'
import { UIUX_HERO } from '../../data/uiuxContent'

// Scroll distance and reveal timing.
const SCROLL = 170
const RANGE = [0.1, 0.62]

const TEXT = 'absolute inset-0 flex items-center'

const H =
  'max-w-[76vw] font-bold leading-[1.08] tracking-[-0.02em] max-md:max-w-[80vw]'

export default function Reveal() {
  const ref = useRef(null)

  const { w, h } = useViewport()
  const rail = railSize(w)
  const compact = w < 768 || w < h

  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: compact ? ['start end', 'end start'] : ['start start', 'end end'],
  })

  // Keep the entire landscape canvas visible while the wipe moves across it.
  const frameWidth = Math.min(w - rail, h * 0.85 * 1715 / 917)
  const frameHeight = frameWidth * 917 / 1715
  const frame = compact ? {
    width: frameWidth,
    height: frameHeight,
    left: rail + (w - rail - frameWidth) / 2,
  } : undefined
  const reveal = useTransform(p, RANGE, [1, 0])

 const clip = useMotionTemplate`
  inset(0px calc(100% * ${reveal}) 0px 0px)
`

  const size = compact ? {
    fontSize: Math.max(13, frameWidth * 0.044),
    paddingInline: '12%',
  } : {
    fontSize: 'clamp(24px, 3.4vw, 64px)',
    paddingLeft: '18vw',
  }
  const heading = compact ? UIUX_HERO.text : (
    <>Clean, conversion-focused websites<br />designed around your brand and<br />built to work on every screen.</>
  )

  return (
    <section
      ref={ref}
      className="relative z-10 bg-white max-md:box-content max-md:pt-10"
      style={{ height: compact ? frameHeight : `${100 + SCROLL}vh` }}
    >
      <div className="sticky top-0 overflow-hidden" style={{ height: compact ? '100%' : '100vh' }}>
        <Guides />
        <div className="absolute inset-0" style={frame}>

          <div className={TEXT} style={size}>
            <h2 className={`${H} text-ink`}>{heading}</h2>
          </div>
          <motion.div
            className="absolute inset-y-0 right-0 z-[2] overflow-hidden"
            style={{ left: compact ? 0 : rail, clipPath: clip, WebkitClipPath: clip }}
          >
            <SmartImg
              src="/uiux/backgrounds/uiux-reveal-bg.png"
              alt="Adborn UI UX design visual"
              fit={compact ? 'contain' : 'cover'}
              className="h-full w-full"
            />
            <div aria-hidden="true" className={TEXT} style={size}>
              <h2 className={`${H} text-white`}>{heading}</h2>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
