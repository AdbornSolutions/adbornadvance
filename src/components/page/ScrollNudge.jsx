import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'

// A wheel step or swipe can produce many animation frames.
const SCROLL_DISTANCE = 360
const PAUSE_MS = 600
const HIDE_AFTER_MS = 2000

export default function ScrollNudge({ active }) {
  const { scrollY } = useScroll()
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const last = useRef({ y: 0, time: 0, distance: 0 })
  const visibleRef = useRef(false)
  const idleTimer = useRef(null)

  useEffect(() => {
    window.clearTimeout(idleTimer.current)
    visibleRef.current = false
    setVisible(false)
    last.current = { y: scrollY.get(), time: performance.now(), distance: 0 }
    return () => window.clearTimeout(idleTimer.current)
  }, [active, scrollY])

  useMotionValueEvent(scrollY, 'change', (y) => {
    if (!active || dismissed) return
    const now = performance.now()
    const delta = Math.abs(y - last.current.y)
    const distance = (now - last.current.time > PAUSE_MS ? 0 : last.current.distance) + delta
    last.current = { y, time: now, distance }

    if (!visibleRef.current && distance >= SCROLL_DISTANCE) {
      visibleRef.current = true
      setVisible(true)
    }

    if (visibleRef.current) {
      window.clearTimeout(idleTimer.current)
      idleTimer.current = window.setTimeout(() => {
        visibleRef.current = false
        setVisible(false)
      }, HIDE_AFTER_MS)
    }

  })

  const dismiss = () => {
    window.clearTimeout(idleTimer.current)
    visibleRef.current = false
    setDismissed(true)
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {active && visible && !dismissed && (
        <motion.aside
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-[70] w-[min(220px,calc(100vw-32px))] rounded-lg bg-white p-4 text-black shadow-[0_16px_48px_rgba(0,0,0,0.32)] max-sm:bottom-4 max-sm:right-4"
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <span aria-hidden="true" className="absolute inset-x-2 -top-2 -z-10 h-full rounded-lg bg-white/60" />
          <button
            type="button"
            aria-label="Dismiss scroll message"
            onClick={dismiss}
            className="absolute right-2 top-1.5 grid h-6 w-6 place-items-center text-sm text-black/45 transition-colors hover:text-black"
          >
            ×
          </button>
          <img src="/Scroll/scroll.png" alt="" className="mb-2 h-12 w-12 object-contain" />
          <p className="font-mono text-[13px] font-bold">Hey, slow down!</p>
          <p className="mt-1 font-mono text-[11px] leading-snug text-black/55">You scroll too fast — I spent 100+ hours writing this.</p>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
