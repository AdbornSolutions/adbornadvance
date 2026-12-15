import { useEffect, useRef } from 'react'

/*
 * Footer artwork: pixel city skyline (window-grid buildings that dissolve into loose pixels towards the bottom).
 * – buildings rise up when the footer is revealed
 * – windows twinkle softly
 * – the cursor lights up the pixels near it (orange → white) and they pop a little
 * Look: CELL (pixel size), GAP, LIT (building colour), HOT (cursor colour), SEED (change = different skyline).
 */
const CELL = 11
const GAP = 2
const LIT = [244, 244, 244]
const HOT = [255, 92, 48]
const SEED = 7
const RADIUS = 120

function rng(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export default function PixelCity({ pointer, active }) {
  const cv = useRef(null)
  const run = useRef(active)
  run.current = active

  useEffect(() => {
    const canvas = cv.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    let w = 0, h = 0, cols = 0, rows = 0, cells = [], raf = 0, visible = true, started = 0
    const torch = { x: -999, y: -999, s: 0 }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    /* build the skyline: layers of buildings (back = dim, front = bright) */
    const build = () => {
      const r = rng(SEED)
      cells = []
      const layers = [
        { alpha: 0.22, hMin: 0.22, hMax: 0.62, wMin: 5, wMax: 9, keep: 0.8 },
        { alpha: 0.5, hMin: 0.3, hMax: 0.78, wMin: 4, wMax: 8, keep: 0.9 },
        { alpha: 1, hMin: 0.4, hMax: 0.95, wMin: 4, wMax: 7, keep: 1 },
      ]
      layers.forEach((L, li) => {
        let x = Math.floor(r() * 3) - 2
        while (x < cols) {
          const bw = L.wMin + Math.floor(r() * (L.wMax - L.wMin + 1))
          const top = Math.floor(rows * (1 - (L.hMin + r() * (L.hMax - L.hMin))))
          const gapAfter = Math.floor(r() * 2) + (li === 2 ? 0 : 1)
          for (let cx = x; cx < x + bw; cx++) {
            if (cx < 0 || cx >= cols) continue
            const edge = cx === x || cx === x + bw - 1
            for (let cy = top; cy < rows; cy++) {
              const depth = (cy - top) / Math.max(1, rows - top)
              // windows thin out and scatter towards the bottom (the "dissolve")
              const p = Math.max(0, 1 - depth * 1.05) ** 1.25 * L.keep + (cy === top ? 0.4 : 0)
              if (r() < p * (edge ? 0.9 : 1) && (li === 2 || r() < 0.85)) {
                cells.push({ x: cx, y: cy, a: L.alpha * (0.55 + 0.45 * (1 - depth)), top, bx: x, ph: r() * 6.28, sp: 0.4 + r() * 1.4, tw: r() < 0.18 })
              }
            }
          }
          x += bw + gapAfter
        }
      })
    }

    const size = () => {
      const rc = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rc.width
      h = rc.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.ceil(w / CELL)
      rows = Math.max(6, Math.floor(h / CELL))
      build()
    }
    size()
    const ro = new ResizeObserver(size)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0 })
    io.observe(canvas)

    const ease = (t) => 1 - (1 - t) ** 3
    const frame = (now) => {
      raf = requestAnimationFrame(frame)
      if (!visible) return
      if (run.current && !started) started = now
      const time = now / 1000
      const rp = started ? Math.min(1, (now - started) / 2200) : 0

      const rc = canvas.getBoundingClientRect()
      const px = pointer.current.x - rc.left
      const py = pointer.current.y - rc.top
      const near = px > -RADIUS && px < w + RADIUS && py > -RADIUS && py < h + RADIUS
      if (torch.x < -900) { torch.x = px; torch.y = py }
      torch.x += (px - torch.x) * 0.2
      torch.y += (py - torch.y) * 0.2
      torch.s += ((near ? 1 : 0) - torch.s) * 0.12

      ctx.clearRect(0, 0, w, h)
      const s = CELL - GAP
      for (let i = 0; i < cells.length; i++) {
        const c = cells[i]
        // rise-up reveal: each building column grows from the bottom with a small stagger
        const stag = (c.bx % 17) / 17
        const g = reduce ? 1 : ease(Math.max(0, Math.min(1, (rp - stag * 0.45) / 0.55)))
        const reveal = rows - (rows - c.top) * g
        if (c.y < reveal - 0.01) continue
        const x = c.x * CELL, y = c.y * CELL
        let a = c.a
        if (c.tw && !reduce) a *= 0.55 + 0.45 * Math.sin(time * c.sp + c.ph)
        const dx = x + CELL / 2 - torch.x, dy = y + CELL / 2 - torch.y
        const d = Math.hypot(dx, dy)
        const lit = d < RADIUS ? (1 - d / RADIUS) * torch.s : 0
        let col = LIT
        let sz = s
        if (lit > 0.02) {
          const k = Math.min(1, lit * 1.6)
          col = [LIT[0] + (HOT[0] - LIT[0]) * k, LIT[1] + (HOT[1] - LIT[1]) * k, LIT[2] + (HOT[2] - LIT[2]) * k]
          a = Math.min(1, a + lit * 0.9)
          sz = s + lit * 3.5
        }
        ctx.fillStyle = `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},${a.toFixed(3)})`
        ctx.fillRect(x - (sz - s) / 2, y - (sz - s) / 2, sz, sz)
      }
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [pointer])

  return <canvas ref={cv} className="block h-full w-full" aria-hidden="true" />
}
