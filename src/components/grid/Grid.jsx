import { forwardRef, useCallback, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import CardArt from './CardArt'
import { toPlainRect } from '../../lib/layout'

const hoverEase = [0.4, 0, 0.2, 1]

/**
 * The bento grid. Used twice:
 *  variant="main" → the home grid (intro zooms into it)
 *  variant="menu" → the overlay that opens from a page (tile stays empty; the RailTile flies onto it)
 * `motionProps` are spread on the root so Shell/Intro can drive the zoom.
 */
const Grid = forwardRef(function Grid(
  { cards, variant = 'main', activeSlug, leavingSlug, onSelect, motionProps, onTileGeometry },
  ref,
) {
  const tile = useRef(null)
  const onGeo = useRef(onTileGeometry)
  onGeo.current = onTileGeometry
  const [origin, setOrigin] = useState('50% 50%')
  const reduceMotion = useReducedMotion()
  const hoverTransition = { duration: reduceMotion ? 0 : 0.55, ease: hoverEase }

  // offset* ignores transforms → always the un-scaled rect, even in the middle of a zoom
  const measure = useCallback(() => {
    const t = tile.current
    return t ? { left: t.offsetLeft, top: t.offsetTop, width: t.offsetWidth, height: t.offsetHeight } : null
  }, [])

  useLayoutEffect(() => {
    const run = () => {
      const r = measure()
      if (!r) return
      setOrigin(`${r.left + r.width / 2}px ${r.top + r.height / 2}px`)
      onGeo.current?.(r)
    }
    run()
    // Locking page scroll can resize the grid without a window resize event.
    const observer = new ResizeObserver(run)
    observer.observe(tile.current.parentElement)
    observer.observe(tile.current)
    return () => observer.disconnect()
  }, [measure])

  useImperativeHandle(
    ref,
    () => ({
      getTileRect: measure,
      getTileClientRect: () => toPlainRect(tile.current.getBoundingClientRect()),
    }),
    [measure],
  )

  return (
    <motion.div className="portfolio-grid fixed inset-0 bg-white" style={{ transformOrigin: origin }} {...motionProps}>
      {cards.map((c) => (
        <motion.a
          key={c.slug}
          href={`/${c.slug}`}
          className="card group"
          data-dim={activeSlug === c.slug}
          data-leaving={!!leavingSlug && leavingSlug !== c.slug}
          style={{
            gridArea: c.area,
            backgroundColor: activeSlug === c.slug ? `color-mix(in srgb, ${c.bg} 58%, var(--color-ink))` : c.bg,
            '--bg': c.bg,
            '--fg': c.fg,
          }}
          initial={false}
          animate="rest"
          whileHover={leavingSlug ? undefined : 'highlight'}
          whileTap={leavingSlug ? undefined : 'highlight'}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey) return
            e.preventDefault()
            onSelect(c, e.currentTarget)
          }}
        >
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-ink"
            variants={{ rest: { opacity: 0 }, highlight: { opacity: 1 } }}
            transition={hoverTransition}
          />
          <CardArt name={c.icon} colors={c.art} reduceMotion={reduceMotion} transition={hoverTransition} />
          <span className="card-title">
            <motion.span
              className="inline-block"
              variants={{ rest: { color: c.fg, y: 0 }, highlight: { color: '#fff', y: reduceMotion ? 0 : -1 } }}
              transition={hoverTransition}
            >
              {c.title}
            </motion.span>
          </span>
        </motion.a>
      ))}

      <div
        ref={tile}
className={`relative flex items-center justify-center bg-white ${variant === 'menu' ? 'invisible' : ''}`}        style={{ gridArea: 'tile' }}
      >
        {variant === 'main' && (
          <motion.div className="absolute inset-0 grid place-items-center" initial={false} animate="rest" whileHover="hover">
            <motion.img
              src="/images/adborn-logo.png"
              alt="Adborn Solutions"
              width={1117}
              height={318}
              className="box-border h-auto max-h-[82%] w-[88%] max-w-56 rounded-[4px] bg-white object-contain px-1 py-0.5 min-[768px]:w-[94%] min-[768px]:max-w-none min-[768px]:px-0.5"
              variants={{
                rest: { scale: 1, filter: 'drop-shadow(0 1px 2px rgba(0, 0, 0, 0.12))' },
                hover: { scale: 1.025, filter: 'drop-shadow(0 2px 5px rgba(0, 0, 0, 0.18))' },
              }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            />
          </motion.div>
        )}
      </div>
    </motion.div>
  )
})

export default Grid
