import { useEffect, useRef } from 'react'

/* Responsive pixel-matrix city artwork that builds upward and reacts to cursor light. */
const CELL = 7
const ROW = 8
const BUILDINGS = [
  { left: 0.03, width: 0.14, height: 0.43, spire: false },
  { left: 0.15, width: 0.12, height: 0.58, spire: true },
  { left: 0.25, width: 0.17, height: 0.75, spire: false },
  { left: 0.43, width: 0.12, height: 0.52, spire: false },
  { left: 0.54, width: 0.18, height: 0.92, spire: true },
  { left: 0.73, width: 0.11, height: 0.63, spire: false },
  { left: 0.82, width: 0.14, height: 0.82, spire: true },
  { left: 0.94, width: 0.05, height: 0.56, spire: false },
]

export default function AsciiCity({ pointer }) {
  const cv = useRef(null)

  useEffect(() => {
    const canvas = cv.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true
    let startTime = null
    const torch = { x: -999, y: -999, s: 0 }

    const size = () => {
      const r = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    size()
    const ro = new ResizeObserver(size)
    ro.observe(canvas)

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting
        if (visible && !startTime) startTime = performance.now()
      },
      { threshold: 0.1 }
    )
    io.observe(canvas)

    const frame = (now) => {
      raf = requestAnimationFrame(frame)
      if (!visible) return
      if (!startTime) startTime = now

      const elapsed = (now - startTime) / 1000 // seconds since visible
      const r = canvas.getBoundingClientRect()
      const px = pointer?.current ? pointer.current.x - r.left : -999
      const py = pointer?.current ? pointer.current.y - r.top : -999
      const near = px > -120 && px < w + 120 && py > -120 && py < h + 120

      if (torch.x < -900) {
        torch.x = px
        torch.y = py
      }
      torch.x += (px - torch.x) * 0.18
      torch.y += (py - torch.y) * 0.18
      torch.s += ((near ? 1 : 0) - torch.s) * 0.12

      ctx.clearRect(0, 0, w, h)
      const cols = Math.ceil(w / CELL)
      const rows = Math.ceil(h / ROW)
      const baseline = h * 0.94
      const maxCityHeight = h * 0.84
      const baseDot = Math.max(2.5, Math.min(4.5, CELL * 0.55))
      const torchRadius = Math.max(80, Math.min(160, w * 0.14))

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = i * CELL
          const y = j * ROW
          const nx = (x + CELL / 2) / Math.max(w, 1)

          // Find matching building
          const bIndex = BUILDINGS.findIndex(
            (b) => nx >= b.left && nx <= b.left + b.width
          )
          if (bIndex === -1) continue
          const building = BUILDINGS[bIndex]

          // Staggered build animation (each building rises with a slight delay)
          const buildDelay = bIndex * 0.12
          const rawProgress = Math.max(0, Math.min(1, (elapsed - buildDelay) / 1.4))
          // Smooth easeOutCubic curve
          const buildProgress = 1 - Math.pow(1 - rawProgress, 3)

          const currentBuildingTop = baseline - maxCityHeight * building.height * buildProgress
          const centerX = building.left + building.width / 2
          const isSpire = building.spire && Math.abs(nx - centerX) < (CELL / Math.max(w, 1)) * 0.8
          const spireHeight = isSpire ? maxCityHeight * 0.08 * buildProgress : 0

          if (y < currentBuildingTop - spireHeight || y > baseline) continue

          // Pseudo-random hash per pixel for windows & formation timing
          const hash = (i * 17 + j * 29 + (i % 3) * j) % 13

          // Leave dark gaps for windows (keep outer edges solid for crisp building form)
          const distFromLeft = nx - building.left
          const distFromRight = building.left + building.width - nx
          const isEdge = distFromLeft < 0.008 || distFromRight < 0.008 || Math.abs(y - currentBuildingTop) < ROW
          if (!isEdge && hash >= 9) continue

          // Pixel formation animation (pixels pop in from small to full size near the growing top)
          const distFromTop = y - (currentBuildingTop - spireHeight)
          const pixelFormFactor = Math.max(0, Math.min(1, distFromTop / (ROW * 5) + (buildProgress === 1 ? 1 : 0)))
          if (pixelFormFactor <= 0.05) continue

          // Subtle window flicker
          const twinkle = hash === 2 ? Math.sin(now * 0.004 + i) * 0.15 : 0

          // Torch / Cursor illumination
          const dx = x + CELL / 2 - torch.x
          const dy = y + ROW / 2 - torch.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          const light = distance < torchRadius ? (1 - distance / torchRadius) * torch.s : 0

          // Active construction sparks at the top row while building
          const isConstructingRow = buildProgress < 0.99 && distFromTop < ROW * 1.5
          const dotSize = baseDot * pixelFormFactor
          const offset = (CELL - dotSize) / 2

          const alpha = Math.min(1, 0.28 + light * 0.72 + twinkle + (isConstructingRow ? 0.5 : 0))
          ctx.fillStyle = isConstructingRow
            ? `rgba(180, 230, 255, ${alpha})` // Cool highlight on forming pixels
            : `rgba(255, 255, 255, ${alpha})`

          ctx.fillRect(
            Math.round(x + offset),
            Math.round(y + offset),
            Math.round(dotSize),
            Math.round(dotSize)
          )
        }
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