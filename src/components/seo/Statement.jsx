
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { SEO_HERO } from '../../data/seoContent'
import LogoMark from '../LogoMark'
import Guides from './Guides'

const SCROLL = 10
const DESC = [0.34, 0.48]
const LOGO = [0.48, 0.65]

const HEADING = `${SEO_HERO.title} ${SEO_HERO.highlight}`.split(/\s+/)

function Handles() {
  const positions = [
    '-left-[6px] -top-[6px]',
    '-right-[6px] -top-[6px]',
    '-left-[6px] -bottom-[6px]',
    '-right-[6px] -bottom-[6px]',
    'left-1/2 -top-[6px] -translate-x-1/2',
    'left-1/2 -bottom-[6px] -translate-x-1/2',
    '-left-[6px] top-1/2 -translate-y-1/2',
    '-right-[6px] top-1/2 -translate-y-1/2',
  ]

  return (
    <>
      <span className="absolute inset-0 border border-[#2f6bff]" />
      {positions.map((p) => (
        <span
          key={p}
          className={`absolute h-[10px] w-[10px] rounded-[2px] border border-[#2f6bff] bg-cream ${p}`}
        />
      ))}
    </>
  )
}

function Word({ children }) {
  return (
    <span className="mr-[0.26em] inline-block text-[#171717]">{children}</span>
  )
}

export default function Statement() {
  const ref = useRef(null)

  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })

  const panelReveal = useTransform(
    p,
    [0, 0.18],
    ['inset(18% 0 0 0)', 'inset(0% 0 0 0)']
  )

  const descO = useTransform(p, DESC, [0, 1])
  const descY = useTransform(p, DESC, [24, 0])

  const logoO = useTransform(p, LOGO, [0, 1])
  const logoS = useTransform(p, LOGO, [0.6, 1])
  const logoR = useTransform(p, LOGO, [-12, 0])

  return (
    <section
      ref={ref}
      className="relative z-10 bg-[#f1f1f1]"
      style={{ height: `${100 + SCROLL}vh` }}
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden bg-[#f1f1f1]">

        {/* Original white panel reveal on grey background */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-0 bg-white"
          style={{ clipPath: panelReveal }}
        />

        <Guides panel={false} />

        <div className="relative z-[1] mx-[9.2vw] grid w-full grid-cols-[1fr_auto] items-center gap-x-[6vw] max-md:ml-[calc(44px+6vw)] max-md:mr-[6vw] max-md:block">

          <div>
            <p className="mb-6 text-[clamp(11px,0.85vw,14px)] font-semibold tracking-wide text-brand">
              {SEO_HERO.eyebrow}
            </p>

            <h2
              className="max-w-[62vw] font-bold leading-[1.06] tracking-[-0.035em] text-[#171717] max-md:max-w-none"
              style={{ fontSize: 'clamp(28px, 4.3vw, 80px)' }}
            >
              {HEADING.map((w, i) => (
                <Word key={i}>
                  {w}
                </Word>
              ))}
            </h2>

            <motion.p
              className="mt-8 max-w-[34vw] text-[clamp(14px,1.15vw,19px)] leading-[1.65] text-[#6b6862] max-md:max-w-none"
              style={{ opacity: descO, y: descY }}
            >
              {SEO_HERO.text}
            </motion.p>
          </div>

          {/* Larger rectangular Adborn logo frame */}
          <motion.div
            className="relative flex h-[clamp(110px,11vw,175px)] w-[clamp(155px,17vw,230px)] items-center justify-center p-[clamp(20px,2vw,32px)] text-brand max-md:mt-10"
            style={{
              opacity: logoO,
              scale: logoS,
              rotate: logoR,
            }}
          >
            <Handles />
            <LogoMark className="h-full w-full" />
          </motion.div>

        </div>
      </div>
    </section>
  )
}
