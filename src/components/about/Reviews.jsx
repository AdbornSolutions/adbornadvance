import { useMemo, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ABOUT_REVIEWS as R } from '../../data/aboutContent'

/*
 * About – client reviews (reference: orange page, stack of cream cards that shuffle).
 * NOT scroll-driven: cards change only on click (card / arrow / tick / ← →). The front card tilts and slips to the back while the
 * next card rises from below (time-based, smooth). Round black cursor with ↓ follows the mouse over the stack.
 * Text + avatars: src/data/aboutContent.js → ABOUT_REVIEWS (lead = card headline, text = review).
 * Colours: C below. */
const C = { bg: '#ee4503', card: '#faf6f1', ink: '#ee4503', soft: 'rgba(238,69,3,0.35)' }
const N = R.items.length
const initials = (n) => n.split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
const EASE = [0.22, 1, 0.36, 1]

/* where each card rests, by its place in the stack (0 = front) */
const SLOTS = [
  { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, z: 50 },
  { x: 36, y: -22, rotate: 5.5, scale: 0.9, opacity: 1, z: 40 },
  { x: -40, y: 16, rotate: -6.5, scale: 0.88, opacity: 1, z: 30 },
  { x: 26, y: 30, rotate: 3.5, scale: 0.86, opacity: 1, z: 20 },
  { x: -18, y: -8, rotate: -3, scale: 0.84, opacity: 0, z: 10 },
]

function Avatar({ it, size }) {
  const [failed, setFailed] = useState(!it.img)
  return (
    <span className="grid shrink-0 place-items-center overflow-hidden rounded-full font-bold" style={{ width: size, height: size, background: C.ink, color: C.card, fontSize: `calc(${size} * 0.32)` }}>
      {!failed ? <img src={it.img} alt={it.name} loading="lazy" draggable={false} onError={() => setFailed(true)} className="h-full w-full object-cover" /> : initials(it.name)}
    </span>
  )
}

function Card({ it, i, active, prev, count }) {
  const rel = (i - active + N) % N
  const slot = SLOTS[Math.min(rel, SLOTS.length - 1)]
  const changed = prev !== active

  const { target, transition } = useMemo(() => {
    const rest = { x: slot.x, y: slot.y, rotate: slot.rotate, scale: slot.scale, opacity: slot.opacity }
    if (changed && i === active) {
      // incoming: rises from below, over the old front card
      return {
        target: { x: [34, 0], y: ['72%', 0], rotate: [7, 0], scale: [0.97, 1], opacity: 1, zIndex: 100 + count },
        transition: { duration: 1.05, ease: EASE, zIndex: { duration: 0 } },
      }
    }
    if (changed && i === prev) {
      // outgoing: tilts, lifts, then slips to the back
      return {
        target: { x: [null, -26, slot.x], y: [null, -46, slot.y], rotate: [null, -6, slot.rotate], scale: [null, 1.01, slot.scale], opacity: slot.opacity, zIndex: slot.z },
        transition: { duration: 1.05, ease: 'easeInOut', times: [0, 0.38, 1], zIndex: { duration: 0, delay: 0.42 }, opacity: { duration: 0.5, delay: 0.3 } },
      }
    }
    return { target: { ...rest, zIndex: slot.z }, transition: { duration: 0.95, ease: EASE, zIndex: { duration: 0, delay: 0.2 } } }
  }, [rel, changed, i, active, prev, count]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <motion.article
      className="absolute inset-0 flex flex-col overflow-hidden rounded-[14px] border p-[clamp(28px,3.4vw,56px)] max-md:p-6"
      style={{ background: C.card, borderColor: C.soft, color: C.ink, boxShadow: '0 1px 0 rgba(0,0,0,0.04)', pointerEvents: 'none' }}
      initial={false}
      animate={target}
      transition={transition}
      aria-hidden={i !== active}
    >
      <h3 className="max-w-[96%] text-[clamp(22px,2.7vw,44px)] font-semibold leading-[0.98] tracking-[-0.035em] max-md:text-[26px]">{it.lead}</h3>
      <div className="mt-auto flex items-start gap-[clamp(22px,3vw,48px)] pt-[clamp(14px,2vw,30px)] max-md:flex-col max-md:gap-4">
        <div className="flex w-[clamp(120px,12vw,180px)] shrink-0 flex-col items-center text-center max-md:w-auto max-md:flex-row max-md:gap-3 max-md:text-left">
          <Avatar it={it} size="clamp(76px,8.6vw,132px)" />
          <div className="mt-[clamp(6px,0.8vw,12px)] max-md:mt-0">
            <p className="text-[clamp(13px,1.3vw,20px)] font-semibold leading-tight">{it.name}</p>
            {it.role && <p className="mt-[2px] text-[clamp(11px,0.95vw,15px)] leading-tight opacity-80">{it.role}</p>}
          </div>
        </div>
        <p className="flex-1 text-[clamp(14px,1.55vw,25px)] leading-[1.22] max-md:text-[14px]">{it.text}</p>
      </div>
    </motion.article>
  )
}

export default function Reviews() {
  const [st, setSt] = useState({ active: 0, prev: 0, count: 0 })
  const { active, prev, count } = st
  const goTo = (i) => {
    const n = (i + N) % N
    setSt((s) => (s.active === n ? s : { active: n, prev: s.active, count: s.count + 1 }))
  }

  /* round cursor */
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const cx = useSpring(mx, { stiffness: 260, damping: 26, mass: 0.5 })
  const cy = useSpring(my, { stiffness: 260, damping: 26, mass: 0.5 })
  const [hover, setHover] = useState(false)
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(e.clientX - r.left)
    my.set(e.clientY - r.top)
  }
  const onKey = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') (e.preventDefault(), goTo(active + 1))
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') (e.preventDefault(), goTo(active - 1))
  }

  return (
    <section data-cursor-theme="dark" className="relative z-10 bg-black py-[clamp(12px,1.6vw,24px)] pl-[calc(64px+0.2vw)] pr-[clamp(12px,1.6vw,24px)] max-md:py-3 max-md:pl-[52px] max-md:pr-3">
      <h2 className="m-0 mb-[clamp(14px,2vw,28px)] text-left text-[clamp(40px,7vw,112px)] font-extrabold uppercase leading-[0.88] tracking-[-0.03em] text-white max-md:text-[44px]">
        Testimonials
      </h2>
      <div
        className="relative flex min-h-[max(76vh,620px)] items-center justify-center overflow-hidden rounded-[20px] px-[clamp(24px,5vw,90px)] pb-[clamp(24px,4vh,48px)] pt-[clamp(24px,4vh,48px)] outline-none max-md:min-h-[780px] max-md:px-4 [@media(hover:hover)]:cursor-none"
        style={{ background: C.bg }}
        tabIndex={0}
        onKeyDown={onKey}
        aria-label="Client reviews"
        onPointerMove={onMove}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
      >
        {/* card stack – click = next */}
        <div
          className="relative h-[min(62vh,540px)] min-h-[470px] w-[min(52vw,800px)] max-md:h-[580px] max-md:w-[calc(100%-40px)]"
          onClick={() => goTo(active + 1)}
          style={{ cursor: 'pointer' }}
        >
          {R.items.map((it, i) => (
            <Card key={it.name} it={it} i={i} active={active} prev={prev} count={count} />
          ))}
        </div>

        {/* progress ticks */}
        <div className="absolute right-[2.4vw] top-1/2 z-[200] flex -translate-y-1/2 flex-col items-end gap-[7px] max-md:right-2">
          {R.items.map((it, i) => (
            <button key={it.name} type="button" aria-label={`Review ${i + 1}`} onClick={() => goTo(i)} className="flex h-4 w-10 items-center justify-end outline-none">
              <motion.span className="block h-[2px] rounded-full" style={{ background: C.card }} animate={{ width: i === active ? 34 : 14, opacity: i === active ? 1 : 0.5 }} transition={{ duration: 0.4, ease: EASE }} />
            </button>
          ))}
        </div>

        {/* prev / next buttons (touch + keyboard friendly) */}
        <div className="absolute inset-x-0 bottom-[3.5vh] z-[200] flex justify-center gap-3 [@media(hover:hover)_and_(min-width:1024px)]:hidden">
          {[-1, 1].map((d) => (
            <button key={d} type="button" aria-label={d < 0 ? 'Previous review' : 'Next review'} onClick={() => goTo(active + d)} className="grid h-11 w-11 place-items-center rounded-full bg-black text-[16px] text-white">
              {d < 0 ? '↑' : '↓'}
            </button>
          ))}
        </div>

        {/* round cursor with arrow */}
        <motion.span
          className="pointer-events-none absolute left-0 top-0 z-[300] grid h-11 min-w-28 place-items-center rounded-full bg-black px-4 font-mono text-[11px] font-bold uppercase tracking-wide text-white max-[1023px]:hidden [@media(hover:none)]:hidden"
          style={{ x: cx, y: cy, translateX: '-50%', translateY: '-50%' }}
          animate={{ scale: hover ? 1 : 0 }}
          transition={{ type: 'spring', stiffness: 380, damping: 24 }}
          aria-hidden
        >
          Click to view
        </motion.span>
      </div>
    </section>
  )
}
