import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { pointer } from '../../lib/pointer'

/*
 * Custom "YOU" cursor (multiplayer-style tag).
 *  - shows only inside elements marked  data-collab-zone
 *  - theme comes from the nearest      data-cursor-theme="dark|light"   (outline vs filled)
 *  - hides over                        data-cursor-hide                 (tool palette etc.)
 *  - follows the mouse with a little spring lag, like a remote cursor
 * Native cursor is hidden by CSS in index.css for [data-collab-zone].
 */
const Arrow = ({ fill, stroke }) => (
  <svg width="16" height="20" viewBox="0 0 16 20" className="absolute left-0 top-0 overflow-visible">
    <path d="M1.5 1.5 L1.5 16 L5.4 12.4 L8.2 18.6 L10.8 17.4 L8 11.4 L13.6 11.4 Z" fill={fill} stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
)

export default function CollabCursor({ labelDark, labelLight, dark, light }) {
  const x = useMotionValue(pointer.seen ? pointer.x : window.innerWidth * 0.3)
  const y = useMotionValue(pointer.seen ? pointer.y : window.innerHeight * 0.5)
  const sx = useSpring(x, { stiffness: 420, damping: 34, mass: 0.7 })
  const sy = useSpring(y, { stiffness: 420, damping: 34, mass: 0.7 })
  const [state, setState] = useState({ visible: pointer.seen, theme: 'dark' })
  const last = useRef({ x: pointer.x, y: pointer.y })
  const fine = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

  useEffect(() => {
    if (!fine) return
    let raf = 0
    const evaluate = () => {
      raf = 0
      const { x: px, y: py } = last.current
      const el = document.elementFromPoint(px, py)
      const inZone = !!el?.closest('[data-collab-zone]') && !el.closest('[data-cursor-hide]')
      const theme = el?.closest('[data-cursor-theme]')?.dataset.cursorTheme ?? 'light'
      setState((s) => (s.visible === inZone && s.theme === theme ? s : { visible: inZone, theme }))
    }
    const queue = () => !raf && (raf = requestAnimationFrame(evaluate))
    const onMove = (e) => {
      last.current = { x: e.clientX, y: e.clientY }
      x.set(e.clientX)
      y.set(e.clientY)
      queue()
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', queue, { passive: true })
    if (pointer.seen) queue()
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', queue)
      cancelAnimationFrame(raf)
    }
  }, [fine, x, y])

  if (!fine) return null
  const isDark = state.theme === 'dark'

  return (
    <motion.div className="pointer-events-none fixed left-0 top-0 z-[55]" style={{ x: sx, y: sy, opacity: state.visible ? 1 : 0, transition: 'opacity .2s' }}>
      {/* dark: outline, light: filled */}
      <div style={{ opacity: isDark ? 1 : 0, transition: 'opacity .25s' }} className="absolute left-0 top-0">
        <Arrow fill="none" stroke={dark} />
        <span className="absolute left-[13px] top-[15px] whitespace-nowrap rounded-[5px] border-2 px-[7px] py-[1px] text-[11px] font-bold leading-[1.3] tracking-[0.08em]" style={{ borderColor: dark, color: dark }}>
          {labelDark}
        </span>
      </div>
      <div style={{ opacity: isDark ? 0 : 1, transition: 'opacity .25s' }} className="absolute left-0 top-0">
        <Arrow fill={light} stroke={light} />
        <span className="absolute left-[13px] top-[15px] flex items-center gap-1.5 whitespace-nowrap rounded-full py-[3px] pl-[4px] pr-[9px] text-[11px] font-semibold leading-none text-white" style={{ background: light }}>
          <span className="flex h-[16px] w-[16px] items-center justify-center rounded-full bg-white/90">
            <svg width="10" height="10" viewBox="0 0 24 24" fill={light}>
              <circle cx="12" cy="8" r="4.5" />
              <path d="M3.5 21c.8-4.6 4.2-7 8.5-7s7.7 2.4 8.5 7z" />
            </svg>
          </span>
          {labelLight}
        </span>
      </div>
    </motion.div>
  )
}
