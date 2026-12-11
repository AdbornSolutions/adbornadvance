import { useCallback, useEffect, useRef, useState } from 'react'

/*
 * Tiny letter physics (no library).
 *  explode(): every [data-letter] flies from its place to a random spot, spins, bounces off the walls and the green sticker,
 *             slows down by air drag and floats there. Letters of "dim" lines (data-layer="back") are bigger and blurred = depth.
 *  bringBack(): every letter springs home (staggered) and the layout is clean again.
 *  The mouse pushes loose letters away.
 */
const TAU = Math.PI * 2
const DRAG = 0.955

export default function useLetterPhysics(rootRef, stickerRef) {
  const sim = useRef({ bodies: [], raf: 0, last: 0, ptr: null, broken: false })
  const [broken, setBroken] = useState(false)

  const measure = useCallback(() => {
    const root = rootRef.current
    const s = sim.current
    if (!root) return null
    if (!s.bodies.length) {
      s.bodies = [...root.querySelectorAll('[data-letter]')].map((el) => ({ el, back: el.dataset.layer === 'back', mode: 'home', x: 0, y: 0, vx: 0, vy: 0, a: 0, va: 0, sc: 1, hx: 0, hy: 0, r: 10, t0: 0 }))
    }
    s.bodies.forEach((b) => (b.el.style.transform = ''))
    const rr = root.getBoundingClientRect()
    s.bodies.forEach((b) => {
      const r = b.el.getBoundingClientRect()
      b.hx = r.left - rr.left + r.width / 2
      b.hy = r.top - rr.top + r.height / 2
      b.r = Math.max(6, r.height * 0.34)
    })
    return rr
  }, [rootRef])

  const frame = useCallback(
    (now) => {
      const s = sim.current
      const root = rootRef.current
      if (!root) return
      const dt = Math.min(2.2, (now - s.last) / 16.667 || 1)
      s.last = now
      const rr = root.getBoundingClientRect()
      const W = rr.width
      const H = rr.height
      let sx = -1e5
      let sy = -1e5
      let sr = 0
      const st = stickerRef.current
      if (st) {
        const r = st.getBoundingClientRect()
        sx = r.left - rr.left + r.width / 2
        sy = r.top - rr.top + r.height / 2
        sr = r.width * 0.46
      }
      const B = s.bodies
      let alive = false

      for (const b of B) {
        if (b.mode === 'home') continue
        alive = true
        const moving = b.mode === 'return' && now >= b.t0
        if (moving) {
          b.vx = b.vx * 0.82 + (b.hx - b.x) * 0.07
          b.vy = b.vy * 0.82 + (b.hy - b.y) * 0.07
          const ta = Math.round(b.a / TAU) * TAU
          b.va = b.va * 0.82 + (ta - b.a) * 0.07
          b.sc += (1 - b.sc) * 0.12
          b.x += b.vx * dt
          b.y += b.vy * dt
          b.a += b.va * dt
          if (Math.hypot(b.hx - b.x, b.hy - b.y) < 0.5 && Math.hypot(b.vx, b.vy) < 0.08 && Math.abs(ta - b.a) < 0.01) {
            b.mode = 'home'
            b.x = b.hx
            b.y = b.hy
            b.a = 0
            b.sc = 1
            b.el.style.transform = ''
            b.el.style.zIndex = ''
            continue
          }
        } else {
          const drag = Math.pow(DRAG, dt)
          b.vx *= drag
          b.vy *= drag
          b.va *= Math.pow(0.97, dt)
          if (s.ptr) {
            const dx = b.x - s.ptr.x
            const dy = b.y - s.ptr.y
            const d = Math.hypot(dx, dy)
            const reach = b.r + 80
            if (d < reach && d > 0.1) {
              const k = (1 - d / reach) * 1.7 * dt
              b.vx += (dx / d) * k
              b.vy += (dy / d) * k
              b.va += ((dx > 0 ? 1 : -1) * k) * 0.02
            }
          }
          b.x += b.vx * dt
          b.y += b.vy * dt
          b.a += b.va * dt
          const rad = b.r * b.sc
          if (b.x < rad) ((b.x = rad), (b.vx = Math.abs(b.vx) * 0.55))
          else if (b.x > W - rad) ((b.x = W - rad), (b.vx = -Math.abs(b.vx) * 0.55))
          if (b.y < rad) ((b.y = rad), (b.vy = Math.abs(b.vy) * 0.55))
          else if (b.y > H - rad) ((b.y = H - rad), (b.vy = -Math.abs(b.vy) * 0.55))
          // the sticker is a soft obstacle for the sharp (front) letters
          if (!b.back && s.broken) {
            const dx = b.x - sx
            const dy = b.y - sy
            const d = Math.hypot(dx, dy)
            const min = sr + b.r
            if (d < min && d > 0.1) {
              b.x = sx + (dx / d) * min
              b.y = sy + (dy / d) * min
              b.vx += (dx / d) * 0.9
              b.vy += (dy / d) * 0.9
            }
          }
        }
      }

      // letter ↔ letter collisions (same depth layer only)
      for (let i = 0; i < B.length; i++) {
        const p = B[i]
        if (p.mode !== 'free') continue
        for (let j = i + 1; j < B.length; j++) {
          const q = B[j]
          if (q.mode !== 'free' || q.back !== p.back) continue
          const dx = q.x - p.x
          const dy = q.y - p.y
          const min = (p.r + q.r) * 0.9
          const d2 = dx * dx + dy * dy
          if (d2 >= min * min || d2 < 0.01) continue
          const d = Math.sqrt(d2)
          const nx = dx / d
          const ny = dy / d
          const o = (min - d) / 2
          p.x -= nx * o
          p.y -= ny * o
          q.x += nx * o
          q.y += ny * o
          const rv = (p.vx - q.vx) * nx + (p.vy - q.vy) * ny
          if (rv > 0) {
            const imp = rv * 0.8
            p.vx -= nx * imp
            p.vy -= ny * imp
            q.vx += nx * imp
            q.vy += ny * imp
            p.va += (Math.random() - 0.5) * 0.06
            q.va += (Math.random() - 0.5) * 0.06
          }
        }
      }

      for (const b of B) {
        if (b.mode === 'home') continue
        b.el.style.transform = `translate3d(${(b.x - b.hx).toFixed(2)}px,${(b.y - b.hy).toFixed(2)}px,0) rotate(${b.a.toFixed(3)}rad) scale(${b.sc.toFixed(3)})`
      }
      s.raf = alive ? requestAnimationFrame(frame) : 0
    },
    [rootRef, stickerRef],
  )

  const start = useCallback(() => {
    const s = sim.current
    if (s.raf) return
    s.last = performance.now()
    s.raf = requestAnimationFrame(frame)
  }, [frame])

  const explode = useCallback(() => {
    const s = sim.current
    const rr = measure()
    if (!rr) return
    const W = rr.width
    const H = rr.height
    s.broken = true
    s.bodies.forEach((b) => {
      if (b.mode === 'home') {
        b.x = b.hx
        b.y = b.hy
      }
      const m = b.r * 1.3
      const tx = m + Math.random() * (W - m * 2)
      const ty = m + Math.random() * (H - m * 2)
      b.vx = (tx - b.x) / 22 + (Math.random() - 0.5) * 2
      b.vy = (ty - b.y) / 22 + (Math.random() - 0.5) * 2
      b.va = (Math.random() - 0.5) * 0.34
      b.mode = 'free'
      b.el.style.zIndex = b.back ? '1' : '2'
      b.el.style.willChange = 'transform'
      b.sc = b.back ? 1.3 : 1
    })
    start()
  }, [measure, start])

  const bringBack = useCallback(() => {
    const s = sim.current
    measure()
    s.broken = false
    const now = performance.now()
    s.bodies.forEach((b) => {
      if (b.mode === 'home') return
      b.mode = 'return'
      b.t0 = now + Math.random() * 380
    })
    start()
  }, [measure, start])

  const toggle = useCallback(() => {
    if (sim.current.broken) bringBack()
    else explode()
    setBroken((v) => !v)
  }, [explode, bringBack])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const s = sim.current
    const move = (e) => {
      const r = root.getBoundingClientRect()
      s.ptr = { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    const leave = () => (s.ptr = null)
    root.addEventListener('pointermove', move)
    root.addEventListener('pointerleave', leave)
    return () => {
      root.removeEventListener('pointermove', move)
      root.removeEventListener('pointerleave', leave)
      cancelAnimationFrame(s.raf)
      s.raf = 0
    }
  }, [rootRef])

  return { broken, toggle }
}
