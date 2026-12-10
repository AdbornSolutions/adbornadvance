
import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import LogoMark from '../LogoMark'
import { cards } from '../../data/cards'
import { siteConfig } from '../../data/siteConfig'
import { theme } from '../../data/theme'
import { useViewport } from '../../hooks/useViewport'
import { EASE, EASE_OUT, columnRect, isMobile, panelRect } from '../../lib/layout'

// Faint page hairlines
const LINES = [
  { v: true, x: 26.2, from: 0, len: 100, delay: 0.05, origin: 'top' },
  { v: true, x: 74.2, from: 0, len: 100, delay: 0.25, origin: 'bottom' },
  { v: true, x: 13, from: 0, len: 46, delay: 0.5, origin: 'top' },
  { v: true, x: 88, from: 54, len: 46, delay: 0.7, origin: 'bottom' },
  { v: false, y: 5, from: 30, len: 70, delay: 0.15, origin: 'left' },
  { v: false, y: 19, from: 0, len: 100, delay: 0.4, origin: 'right' },
  { v: false, y: 62, from: 0, len: 100, delay: 0.6, origin: 'left' },
  { v: false, y: 96, from: 0, len: 58, delay: 0.3, origin: 'left' },
  { v: false, y: 82, from: 40, len: 60, delay: 0.8, origin: 'right' },
]

function HairLine({ l, returning }) {
  const style = l.v
    ? {
        left: `${l.x}vw`,
        top: `${l.from}%`,
        height: `${l.len}%`,
        width: 1,
        transformOrigin: l.origin,
      }
    : {
        top: `${l.y}vh`,
        left: `${l.from}%`,
        width: `${l.len}%`,
        height: 1,
        transformOrigin: l.origin,
      }

  const scale = l.v ? 'scaleY' : 'scaleX'

  return (
    <motion.div
      className="absolute"
      style={style}
      initial={
        returning
          ? false
          : { [scale]: 0, backgroundColor: theme.brand }
      }
      animate={{
        [scale]: 1,
        backgroundColor: returning
          ? theme.line
          : [theme.brand, theme.brand, theme.line],
      }}
      transition={{
        [scale]: {
          delay: l.delay,
          duration: 1.5,
          ease: EASE,
        },
        backgroundColor: {
          delay: l.delay,
          duration: 2.6,
          times: [0, 0.45, 1],
        },
      }}
    />
  )
}

export default function Intro({ returning, onZoom, onDone }) {
  const { w, h } = useViewport()
  const mobile = isMobile(w)

  const [phase, setPhase] = useState(
    returning ? 'reverseZoom' : 'draw'
  )

  const showPanel = phase === 'panel' || phase === 'zoom'
  const reversing =
    phase === 'reverseZoom' || phase === 'reversePanel'
  const hideHeadline = showPanel || phase === 'reverseZoom'

  const {
    headline,
    statement,
    readyAfterMs,
    autoAdvanceMs,
  } = siteConfig.intro

  const orange = cards.find((c) => c.area === 'color')?.bg
 const cyan = '#ffffff'

  // Opening animation: draw → ready
  // This animation starts automatically on page load.
  useEffect(() => {
    if (returning) return

    const timer = setTimeout(() => {
      setPhase((current) =>
        current === 'draw' ? 'ready' : current
      )
    }, readyAfterMs)

    return () => clearTimeout(timer)
  }, [readyAfterMs, returning])

  // Reverse zoom
  useEffect(() => {
    if (phase !== 'reverseZoom') return

    let cancelled = false

    const frame = requestAnimationFrame(async () => {
      await onZoom(
        panelRect(window.innerWidth, window.innerHeight),
        true
      )

      if (!cancelled) {
        setPhase('reversePanel')
      }
    })

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
    }
  }, [phase, onZoom])

  // Reverse panel → ready
  useEffect(() => {
    if (phase !== 'reversePanel') return

    const timer = setTimeout(() => {
      setPhase('ready')
    }, 1000)

    return () => clearTimeout(timer)
  }, [phase])

  // Move from opening screen to statement panel
  const advance = useCallback(() => {
    setPhase((current) =>
      current === 'ready' ? 'panel' : current
    )
  }, [])

  // Ready → panel: only user interaction.
  // No automatic idle transition.
  useEffect(() => {
    if (phase !== 'ready') return

    let startY = null

    const onWheel = (event) => {
      if (event.deltaY > 8) {
        advance()
      }
    }

    const onKey = (event) => {
      if (
        ['ArrowDown', 'PageDown', ' ', 'Enter'].includes(event.key)
      ) {
        advance()
      }
    }

    const onTouchStart = (event) => {
      startY = event.touches[0].clientY
    }

    const onTouchMove = (event) => {
      if (
        startY !== null &&
        startY - event.touches[0].clientY > 24
      ) {
        advance()
      }
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('touchstart', onTouchStart, {
      passive: true,
    })
    window.addEventListener('touchmove', onTouchMove, {
      passive: true,
    })

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
    }
  }, [phase, advance])

  // Panel → grid zoom: wait for the user's next scroll.
  // No panelHoldMs timer.
  useEffect(() => {
    if (phase !== 'panel') return

    let started = false
    let startY = null

    const zoom = async () => {
      if (started) return
      started = true

      setPhase('zoom')

      await onZoom(
        panelRect(window.innerWidth, window.innerHeight)
      )

      onDone()
    }

    const onWheel = (event) => {
      if (event.deltaY > 8) {
        zoom()
      }
    }

    const onKey = (event) => {
      if (['ArrowDown', 'PageDown', ' '].includes(event.key)) {
        zoom()
      }
    }

    const onTouchStart = (event) => {
      startY = event.touches[0].clientY
    }

    const onTouchMove = (event) => {
      if (
        startY !== null &&
        startY - event.touches[0].clientY > 24
      ) {
        zoom()
      }
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('touchstart', onTouchStart, {
      passive: true,
    })
    window.addEventListener('touchmove', onTouchMove, {
      passive: true,
    })

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
    }
  }, [phase, onZoom, onDone])

  // Geometry
  const big = mobile
    ? Math.min(w * 0.46, 190)
    : Math.min(w * 0.2, 300)

  const dock = 52
  const colLeft = mobile ? w * 0.08 : w * 0.281
  const col = columnRect(w, h)
  const panel = panelRect(w, h)

  const headSize = mobile
    ? Math.min(Math.max(w * 0.08, 26), 38)
    : Math.min(Math.max(w * 0.0305, 28), 56)

  const stateSize = mobile
    ? Math.min(Math.max(w * 0.052, 17), 26)
    : Math.min(Math.max(w * 0.022, 18), 40)

  return (
    <motion.div
      className="fixed inset-0 z-30 overflow-hidden bg-white"
      initial={returning ? { opacity: 0 } : false}
      animate={{
        opacity: phase === 'zoom' ? 0 : 1,
      }}
      transition={{
        duration: 0.4,
        ease: 'easeOut',
        delay:
          phase === 'reverseZoom'
            ? 0.9
            : phase === 'zoom'
              ? 0.08
              : 0,
      }}
    >
      {LINES.map((line, index) => (
        <HairLine
          key={index}
          l={line}
          returning={returning}
        />
      ))}

      {/* Headline */}
      <motion.h1
        className="absolute font-bold leading-[1.08] tracking-[-0.02em] text-brand"
        style={{
          left: colLeft,
          top: h * 0.09,
          width: mobile ? w * 0.84 : w * 0.32,
          fontSize: headSize,
        }}
        initial={
          returning ? false : { opacity: 0, y: 14 }
        }
        animate={
          hideHeadline
            ? {
                opacity: 0,
                y: 0,
                transition: { duration: 0.35 },
              }
            : {
                opacity: 1,
                y: 0,
                transition: {
                  delay: returning ? 0.4 : 2.5,
                  duration: returning ? 0.55 : 1,
                  ease: EASE_OUT,
                },
              }
        }
      >
        {headline}
      </motion.h1>

      {/* Logo: draws in centre, then docks bottom-left */}
      <motion.div
        className="absolute text-brand"
        initial={
          returning
            ? false
            : {
                left: w / 2 - big / 2,
                top: h * 0.52 - big / 2,
                width: big,
                height: big,
                opacity: 1,
              }
        }
        animate={{
          left: colLeft,
          top: h * 0.88 - dock / 2,
          width: dock,
          height: dock,
          opacity: hideHeadline ? 0 : 1,
        }}
        transition={{
          default: {
            delay: 2.9,
            duration: 1,
            ease: EASE,
          },
          opacity: {
            duration: 0.3,
            delay: 0,
          },
        }}
      >
        <LogoMark
          mode={returning ? 'solid' : 'draw'}
          className="h-full w-full"
        />
      </motion.div>

      {/* Continue chevron */}
      <motion.button
        aria-label="Continue"
        onClick={advance}
        className="absolute text-brand"
        style={{
          left: mobile ? w * 0.84 : w * 0.7,
          top: h * 0.86,
        }}
        initial={{ opacity: 0 }}
        animate={{
          opacity: phase === 'ready' ? 1 : 0,
        }}
        disabled={phase !== 'ready'}
        transition={{
          duration: 0.4,
          delay: phase === 'draw' ? 0 : 0.1,
        }}
      >
        <motion.svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ y: [0, 5, 0] }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <path d="M6 5l6 6 6-6" />
          <path d="M6 12l6 6 6-6" />
        </motion.svg>
      </motion.button>

      {/* Statement panel stage */}
      {(showPanel || reversing) && (
        <>
          <motion.div
            className="absolute bottom-0 left-0"
            style={{
              top: h * 0.37,
              background: orange,
            }}
            initial={
              reversing ? false : { width: 0 }
            }
            animate={{
              width:
                phase === 'reversePanel'
                  ? 0
                  : w * 0.2,
            }}
            transition={
              reversing
                ? { duration: 1, ease: EASE }
                : {
                    duration: 2.6,
                    ease: EASE_OUT,
                    delay: 0.15,
                  }
            }
          />

          <motion.div
            className="absolute right-0 top-0"
            style={{
              height: h * 0.6,
              background: cyan,
            }}
            initial={
              reversing ? false : { width: 0 }
            }
            animate={{
              width:
                phase === 'reversePanel'
                  ? 0
                  : w * 0.2,
            }}
            transition={
              reversing
                ? { duration: 1, ease: EASE }
                : {
                    duration: 2.6,
                    ease: EASE_OUT,
                    delay: 0.3,
                  }
            }
          />

          <motion.div
            className="absolute overflow-hidden"
            initial={
              reversing
                ? false
                : {
                    ...col,
                    backgroundColor: theme.brandSoft,
                  }
            }
            animate={
              phase === 'reversePanel'
                ? {
                    ...col,
                    backgroundColor: theme.brandSoft,
                    opacity: 0,
                  }
                : {
                    ...panel,
                    backgroundColor: theme.brand,
                    opacity: 1,
                  }
            }
            transition={{
              duration: 1,
              ease: EASE,
              opacity: {
                delay: 0.5,
                duration: 0.5,
              },
            }}
          >
            <motion.p
              className="absolute font-bold leading-[1.1] tracking-[-0.015em] text-white"
              style={{
                left: '5%',
                top: '4.5%',
                right: '8%',
                fontSize: stateSize,
              }}
              initial={
                reversing ? false : { opacity: 0 }
              }
              animate={{
                opacity:
                  phase === 'reversePanel' ? 0 : 1,
              }}
              transition={
                reversing
                  ? { duration: 0.35 }
                  : {
                      delay: 0.45,
                      duration: 0.6,
                    }
              }
            >
              {statement}
            </motion.p>

            <LogoMark className="absolute bottom-[5%] left-[5%] w-[9%] min-w-8 text-white" />
          </motion.div>
        </>
      )}
    </motion.div>
  )
}
