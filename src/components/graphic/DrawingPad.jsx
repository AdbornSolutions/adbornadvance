import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { uiux } from '../../data/graphic'

/*
 * Pen + eraser. Drag with the mouse anywhere on the hero to doodle; each stroke gets the next
 * colour from uiux.cursor.penColors. Eraser removes strokes (double-click the eraser = clear all).
 * Touch is left alone so the page still scrolls on phones.
 */
const PEN_W = 5
const ERASER_W = 30

function drawStroke(ctx, s) {
  if (!s.pts.length) return
  ctx.save()
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.globalCompositeOperation = s.tool === 'eraser' ? 'destination-out' : 'source-over'
  ctx.strokeStyle = s.color
  ctx.fillStyle = s.color
  ctx.lineWidth = s.tool === 'eraser' ? ERASER_W : PEN_W
  const p = s.pts
  if (p.length === 1) {
    ctx.beginPath()
    ctx.arc(p[0].x, p[0].y, ctx.lineWidth / 2, 0, Math.PI * 2)
    ctx.fill()
  } else {
    ctx.beginPath()
    ctx.moveTo(p[0].x, p[0].y)
    for (let i = 1; i < p.length - 1; i++) {
      const mx = (p[i].x + p[i + 1].x) / 2
      const my = (p[i].y + p[i + 1].y) / 2
      ctx.quadraticCurveTo(p[i].x, p[i].y, mx, my)
    }
    ctx.lineTo(p[p.length - 1].x, p[p.length - 1].y)
    ctx.stroke()
  }
  ctx.restore()
}

const PenIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 5.5l4 4L8 20H4v-4L14.5 5.5z" />
    <path d="M12.5 7.5l4 4" />
    <path d="M17 3.5l3.5 3.5" />
  </svg>
)
const EraserIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19l-5-5a1.5 1.5 0 010-2.1l8-8a1.5 1.5 0 012.1 0l5.5 5.5a1.5 1.5 0 010 2.1L13 19" />
    <path d="M7 11l6 6M9 19h11" />
  </svg>
)

export default function DrawingPad() {
  const canvas = useRef(null)
  const strokes = useRef([])
  const current = useRef(null)
  const colorIdx = useRef(0)
  const [tool, setTool] = useState('pen')
  const toolRef = useRef(tool)
  toolRef.current = tool

  const redraw = useCallback(() => {
    const c = canvas.current
    if (!c) return
    const ctx = c.getContext('2d')
    ctx.clearRect(0, 0, c.width, c.height)
    strokes.current.forEach((s) => drawStroke(ctx, s))
  }, [])

  // keep the canvas sharp + same size as the hero
  useEffect(() => {
    const c = canvas.current
    const fit = () => {
      const dpr = window.devicePixelRatio || 1
      const r = c.parentElement.getBoundingClientRect()
      c.width = r.width * dpr
      c.height = r.height * dpr
      c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0)
      redraw()
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(c.parentElement)
    return () => ro.disconnect()
  }, [redraw])

  const pos = (e) => {
    const r = canvas.current.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  const down = (e) => {
    if (e.pointerType === 'touch' || e.button !== 0) return
    canvas.current.setPointerCapture(e.pointerId)
    const colors = uiux.cursor.penColors
    const color = colors[colorIdx.current % colors.length]
    if (toolRef.current === 'pen') colorIdx.current += 1
    current.current = { tool: toolRef.current, color: toolRef.current === 'pen' ? color : '#000', pts: [pos(e)] }
    strokes.current.push(current.current)
    redraw()
  }
  const move = (e) => {
    if (!current.current) return
    current.current.pts.push(pos(e))
    redraw()
  }
  const up = () => (current.current = null)

  return (
    <>
      <canvas ref={canvas} className="absolute inset-0 z-20 h-full w-full touch-pan-y select-none" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />

      {/* tool palette */}
      <motion.div
        data-cursor-hide
        className="absolute z-30 flex flex-col gap-1 rounded-[12px] bg-white p-[7px] shadow-[0_6px_24px_rgba(0,0,0,0.35)] max-md:hidden"
        style={{ left: '94.2vw', top: '45.6vh', width: '4vw', minWidth: 50 }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.8, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
      >
        {[
          ['pen', 'Pen', <PenIcon key="p" />],
          ['eraser', 'Eraser (double-click to clear all)', <EraserIcon key="e" />],
        ].map(([id, label, icon]) => (
          <button
            key={id}
            aria-label={label}
            title={label}
            onClick={() => setTool(id)}
            onDoubleClick={() => {
              if (id === 'eraser') {
                strokes.current = []
                redraw()
              }
            }}
            className={`flex aspect-square w-full items-center justify-center rounded-[8px] border transition-colors duration-200 ${tool === id ? 'border-[#0b62fe] bg-[#0b62fe] text-white' : 'border-transparent bg-transparent text-[#1b1819] hover:border-[#0b62fe]/30 hover:bg-[#0b62fe]/10'}`}
          >
            {icon}
          </button>
        ))}
      </motion.div>
    </>
  )
}
