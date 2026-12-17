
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

// Scroll distance and reveal timing.
const SCROLL = 170
const RANGE = [0.1, 0.62]

const TEXT = 'absolute inset-0 flex items-center'

const H =
  'max-w-[76vw] font-bold leading-[1.08] tracking-[-0.02em] max-md:max-w-[80vw]'

export default function Reveal() {
  const ref = useRef(null)

  const { w } = useViewport()
  const rail = railSize(w)

  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })

  // Image reveals from left to right as the user scrolls.
  const reveal = useTransform(p, RANGE, [1, 0])

 const clip = useMotionTemplate`
  inset(0px calc(100% * ${reveal}) 0px 0px)
`

  const size = {
    fontSize: 'clamp(24px, 3.4vw, 64px)',
    paddingLeft: w < 768 ? rail + 36 : '18vw',
  }

  return (
    <section
      ref={ref}
      className="relative z-10 bg-white"
      style={{ height: `${100 + SCROLL}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <Guides />

        {/* Original dark text */}
        <div className={TEXT} style={size}>
          <h2 className={`${H} text-ink`}>
            <>Clean, conversion-focused websites<br />designed around your brand and<br />built to work on every screen.</>
          </h2>
        </div>

        {/* Clean photography reveal */}
        <motion.div
  className="absolute inset-y-0 right-0 z-[2] overflow-hidden"
  style={{
    left: rail,
    width: `calc(100% - ${rail}px)`,
    clipPath: clip,
    WebkitClipPath: clip,
  }}
>
  <SmartImg
    src="/uiux/backgrounds/uiux-reveal-bg.png"
    alt="Adborn UI UX design visual"
    fit="cover"
    position="center"
    className="h-full w-full"
  />

  <div className={TEXT} style={size}>
    <h2 className={`${H} text-white`}>
      <>Clean, conversion-focused websites<br />designed around your brand and<br />built to work on every screen.</>
    </h2>
  </div>
</motion.div>
      </div>
    </section>
  )
}
