
import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useReducedMotion,
} from 'framer-motion'

import { EASE_OUT } from '../../lib/layout'
import LogoMark from '../LogoMark'
import Guides, { GUIDE_LIGHT } from './Guides'
import ServiceIcon from './Icons'
import { LABELS, SERVICE_LIST } from './content'

const STEP = 85
const BLUE = '#0b62fe'

function Corner({ pos }) {
  const size = 'clamp(22px, 2.6vw, 38px)'

  return (
    <span
      className={`absolute box-border block bg-[#dbe6fb] ${pos}`}
      style={{
        width: size,
        height: size,
        padding: 'clamp(5px, 0.6vw, 9px)',
        color: BLUE,
      }}
    >
      <LogoMark className="block h-full w-full opacity-70" />
    </span>
  )
}

function Bracket({ className = '' }) {
  return (
    <span
      className={`absolute h-3 border-x border-b ${className}`}
      style={{ borderColor: '#b9ccf5' }}
    />
  )
}

function Visual({ step, reduceMotion }) {
  if (step === 0) {
    return (
      <div className="flex items-center gap-[2.4vw] text-brand max-md:gap-4">
        {SERVICE_LIST.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 24,
              scale: reduceMotion ? 1 : 0.8,
            }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              delay: reduceMotion ? 0 : 0.12 + i * 0.1,
              duration: 0.65,
              ease: EASE_OUT,
            }}
          >
            <ServiceIcon
              name={s.icon}
              className="h-[clamp(36px,5vw,84px)] w-[clamp(36px,5vw,84px)]"
            />
          </motion.div>
        ))}
      </div>
    )
  }

  const s = SERVICE_LIST[step - 1]

  return (
    <div className="relative grid place-items-center text-brand">

      {/* Decorative outer ring */}
      <motion.div
        className="absolute rounded-full border border-brand/25"
        style={{
          width: 'clamp(155px, 20vw, 320px)',
          aspectRatio: '1',
        }}
        initial={{ opacity: 0, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: EASE_OUT }}
      />

      {/* Inner ring */}
      <motion.div
        className="absolute rounded-full border border-dashed border-brand/30"
        style={{
          width: 'clamp(135px, 17vw, 270px)',
          aspectRatio: '1',
        }}
        initial={{ opacity: 0, rotate: -35, scale: 0.85 }}
        animate={{ opacity: 1, rotate: 0, scale: 1 }}
        transition={{ duration: 1, ease: EASE_OUT }}
      />

      {/* Main icon block */}
      <motion.div
        className="relative z-[1] grid place-items-center bg-brand text-white shadow-[0_20px_55px_rgba(11,98,254,0.2)]"
        style={{
          width: 'clamp(110px,14vw,230px)',
          height: 'clamp(110px,14vw,230px)',
        }}
        initial={{
          opacity: 0,
          scale: reduceMotion ? 1 : 0.75,
          rotate: reduceMotion ? 0 : -8,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          rotate: 0,
        }}
        transition={{
          duration: 0.75,
          ease: EASE_OUT,
        }}
      >
        <ServiceIcon
          name={s.icon}
          className="h-[58%] w-[58%]"
        />
      </motion.div>

      {/* Annotation */}
      <motion.span
        className="absolute left-full top-1/2 ml-3 flex items-center gap-2 whitespace-nowrap text-[clamp(9px,0.75vw,12px)] font-semibold"
        initial={{ opacity: 0, x: reduceMotion ? 0 : -14 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.6,
          ease: EASE_OUT,
        }}
      >
        <span className="block h-px w-[3vw] bg-brand" />
        {s.title}
      </motion.span>

      <Bracket className="-bottom-8 left-0 right-0" />
    </div>
  )
}

function ServiceText({ step, reduceMotion }) {
  const s = step === 0 ? null : SERVICE_LIST[step - 1]

  const variants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 22,
      filter: reduceMotion ? 'none' : 'blur(5px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.65,
        ease: EASE_OUT,
      },
    },
    exit: {
      opacity: 0,
      y: reduceMotion ? 0 : -16,
      transition: {
        duration: 0.25,
        ease: EASE_OUT,
      },
    },
  }

  return (
    <motion.div
      key={step}
      variants={variants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {s ? (
        <>
          <span className="mb-3 inline-block rounded-full bg-brand px-[0.9vw] py-[0.35vw] text-[clamp(10px,0.8vw,13px)] font-semibold text-white max-md:px-3 max-md:py-1">
            Service {String(step).padStart(2, '0')}
          </span>

          <h3
            className="font-extrabold leading-[1.05] tracking-[-0.02em] text-ink"
            style={{ fontSize: 'clamp(22px,2.4vw,40px)' }}
          >
            {s.title}
          </h3>

          <p className="mt-3 text-[clamp(12px,1.05vw,17px)] leading-[1.6] text-[#6b6862]">
            {s.text}
          </p>
        </>
      ) : (
        <>
          <span className="mb-4 block text-[clamp(9px,0.7vw,11px)] font-semibold uppercase tracking-[0.16em] text-brand">
            {LABELS.servicesEyebrow}
          </span>

          <h3
            className="font-extrabold leading-[1.05] tracking-[-0.02em] text-ink"
            style={{ fontSize: 'clamp(26px,3.1vw,52px)' }}
          >
            {LABELS.servicesTitle}
          </h3>

          <p className="mt-4 text-[clamp(12px,1.05vw,17px)] leading-[1.6] text-[#6b6862]">
            {LABELS.servicesText}
          </p>
        </>
      )}
    </motion.div>
  )
}

export default function Services() {
  const ref = useRef(null)
  const total = SERVICE_LIST.length + 1

  const [step, setStep] = useState(0)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(p, 'change', (v) => {
    const nextStep = Math.min(
      total - 1,
      Math.max(0, Math.floor(v * total * 0.999))
    )

    setStep((current) => (
      current === nextStep ? current : nextStep
    ))
  })

  const progress = ((step + 1) / total) * 100

  return (
    <section
      ref={ref}
      className="relative z-10 bg-white"
      style={{ height: `${total * STEP + 20}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">

        <Guides />

        {/* Horizontal frame lines */}
        <span
          className="absolute left-[50px] right-0 top-[10vh] h-px max-md:hidden"
          style={{ background: GUIDE_LIGHT }}
        />

        <span
          className="absolute bottom-[10vh] left-[50px] right-0 h-px max-md:hidden"
          style={{ background: GUIDE_LIGHT }}
        />

        <div className="relative z-[1] h-full">

          {/* Grey visual panel */}
          <div className="absolute bottom-[10vh] left-[37.3vw] right-[9vw] top-[10vh] overflow-hidden bg-[#f4f4f4] max-md:bottom-[8vh] max-md:top-[44vh] max-md:left-[calc(44px+4vw)] max-md:right-[4vw]">

            <Corner pos="left-0 top-0" />
            <Corner pos="right-0 top-0" />
            <Corner pos="bottom-0 left-0" />
            <Corner pos="bottom-0 right-0" />

            {/* Panel background detail */}
            <motion.span
              className="pointer-events-none absolute -right-[12%] -top-[20%] h-[50%] aspect-square rounded-full border border-brand/10"
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={{
                duration: 45,
                repeat: Infinity,
                ease: 'linear',
              }}
            />

            <div className="absolute inset-0 grid place-items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 22,
                    scale: reduceMotion ? 1 : 0.96,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    y: reduceMotion ? 0 : -18,
                    scale: reduceMotion ? 1 : 0.98,
                  }}
                  transition={{
                    duration: 0.55,
                    ease: EASE_OUT,
                  }}
                >
                  <Visual
                    step={step}
                    reduceMotion={reduceMotion}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Panel step indicator */}
            <div className="absolute bottom-5 right-6 flex items-center gap-2 font-mono text-[10px] text-[#7b8290]">
              <span className="text-brand">
                {String(step + 1).padStart(2, '0')}
              </span>
              <span>/</span>
              <span>{String(total).padStart(2, '0')}</span>
            </div>
          </div>

          {/* Left text */}
          <div className="absolute left-[9.2vw] top-1/2 w-[25.5vw] -translate-y-1/2 max-md:left-[calc(44px+4vw)] max-md:top-[8vh] max-md:w-[76vw] max-md:translate-y-0">

            <AnimatePresence mode="wait">
              <ServiceText
                key={step}
                step={step}
                reduceMotion={reduceMotion}
              />
            </AnimatePresence>

            {/* Progress indicator */}
            <div className="mt-9 max-w-[230px]">
              <div className="mb-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-[#8a8a8a]">
                <span>Our expertise</span>
                <span>{String(step + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
              </div>

              <div className="h-[2px] w-full overflow-hidden bg-[#e6e6e6]">
                <motion.div
                  className="h-full origin-left bg-brand"
                  animate={{ scaleX: progress / 100 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.55,
                    ease: EASE_OUT,
                  }}
                  style={{ width: '100%' }}
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
