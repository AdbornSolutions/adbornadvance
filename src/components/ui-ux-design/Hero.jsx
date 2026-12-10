
// import { useRef, useState } from 'react'
// import { motion } from 'framer-motion'
// import { EASE_OUT, isMobile, pageTitleMetrics, railSize } from '../../lib/layout'
// import { useViewport } from '../../hooks/useViewport'
// import { UIUX_HERO, UIUX_PAGE_LABELS, WEBSITES } from '../../data/uiuxContent'
// import { heroShots } from './content'
// import Doodle from './Doodle'
// import SmartImg from './SmartImg'

// const CREAM = '#f6f4f0'
// const BLUE = '#2f6bff'

// // Desktop layout: slightly balanced collage with the large title as the focus.

// const desk = {
//   // Small label — upper left
//   chip: [19, 19, 12, 6],

//   // Design illustration — upper middle/right
//   doodle: [49, 3, 25, 43],

//   // Main tall website preview — extreme right
//   page1: [76, 0, 23, 70],

//   // Second overlapping website preview — right lower area
//   page2: [78, 66, 21, 29],

//   // Large visual/chart card — middle lower area
//   chart: [47, 66, 31, 23],

//   // Main project image — lower left, partly cropped
//   photo: [24, 73, 33, 40],

//   // Small floating dashboard preview — above chart
//   badge: [64, 56, 11, 18],
// }


// const phone = {
//   chip: [14, 12, 40, 6],
//   doodle: [56, 14, 36, 36],
//   page2: [70, 26, 36, 36],
//   page1: [64, 8, 36, 40],
//   chart: [8, 70, 60, 16],
//   photo: [14, 62, 52, 28],
//   badge: [48, 58, 30, 9],
// }

// function Selection() {
//   const h = 'absolute h-[7px] w-[7px] border border-[#2f6bff] bg-white'

//   return (
//     <div className="pointer-events-none absolute -inset-px z-50 border" style={{ borderColor: BLUE }}>
//       {[
//         '-left-1 -top-1',
//         'left-1/2 -top-1 -translate-x-1/2',
//         '-right-1 -top-1',
//         '-left-1 top-1/2 -translate-y-1/2',
//         '-right-1 top-1/2 -translate-y-1/2',
//         '-left-1 -bottom-1',
//         'left-1/2 -bottom-1 -translate-x-1/2',
//         '-right-1 -bottom-1',
//       ].map((p) => (
//         <span key={p} className={`${h} ${p}`} />
//       ))}
//     </div>
//   )
// }

// function Piece({ box, z, bump, constraints, delay = 0, children, className = '' }) {
//   const [hover, setHover] = useState(false)
//   const [drag, setDrag] = useState(false)
//   const [zi, setZi] = useState(z)

//   return (
//     <motion.div
//       className={`absolute cursor-grab touch-none ${className}`}
//       style={{
//         left: `${box[0]}vw`,
//         top: `${box[1]}vh`,
//         width: `${box[2]}vw`,
//         height: `${box[3]}vh`,
//         zIndex: zi,
//       }}
//       drag
//       dragConstraints={constraints}
//       dragElastic={0.05}
//       dragMomentum={false}
//       whileDrag={{ cursor: 'grabbing' }}
//       onPointerEnter={() => setHover(true)}
//       onPointerLeave={() => setHover(false)}
//       onDragStart={() => {
//         setDrag(true)
//         setZi(bump())
//       }}
//       onDragEnd={() => setDrag(false)}
//       initial={{ opacity: 0, y: 40 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ delay: 0.5 + delay, duration: 0.9, ease: EASE_OUT }}
//     >
//       {children}
//       {(hover || drag) && <Selection />}
//     </motion.div>
//   )
// }

// function Paper({ shot, n, total }) {
//   return (
//     <div
//       className="flex h-full w-full flex-col overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
//       style={{ background: CREAM }}
//     >
//       <SmartImg
//         src={shot.src}
//         alt={shot.alt}
//         position="top"
//         className="min-h-0 w-full flex-1"
//       />
//       <div className="py-[0.5vw] text-center text-[clamp(8px,0.7vw,11px)] font-semibold text-[#8a857c]">
//         {n} {UIUX_PAGE_LABELS.paperFooter} {total}
//       </div>
//     </div>
//   )
// }

// export default function Hero({ title, handoff, total = 12 }) {
//   const { w, h } = useViewport()
//   const t = pageTitleMetrics(w, h)
//   const rail = railSize(w)
//   const L = isMobile(w) ? phone : desk

//   const ref = useRef(null)
//   const z = useRef(20)
//   const bump = () => ++z.current
//   const line = 'rgba(86,118,255,0.4)'

//   // CRL Transport landscape screenshot replaces the blue Adborn preview.
//   const replacementShot = WEBSITES[0]

//   return (
//     <section
//       ref={ref}
//       data-cursor-theme="dark"
//       className="relative overflow-hidden bg-ink"
//       style={{ height: '100vh' }}
//     >
//       {/* Blue editorial grid lines */}
//       <span
//         className="absolute inset-y-0 w-px"
//         style={{ left: rail, background: line }}
//       />
//       <span
//         className="absolute inset-y-0 left-[79.5vw] w-px max-md:hidden"
//         style={{ background: line }}
//       />

//       {['22vh', '56vh', '61vh'].map((y, i) => (
//         <motion.span
//           key={y}
//           className="absolute left-0 right-0 h-px origin-left"
//           style={{ top: y, background: line }}
//           initial={{ scaleX: 0 }}
//           animate={{ scaleX: 1 }}
//           transition={{
//             delay: 0.5 + i * 0.12,
//             duration: 1.2,
//             ease: EASE_OUT,
//           }}
//         />
//       ))}

//       {/* Main heading */}
//       <motion.h1
//         className="pointer-events-none absolute z-10 select-none whitespace-nowrap font-bold leading-none tracking-[-0.02em] text-white"
//         style={{
//           left: t.left,
//           top: t.centerY,
//           fontSize: t.fontSize,
//           y: '-50%',
//         }}
//         initial={handoff ? false : { opacity: 0, filter: 'blur(8px)' }}
//         animate={{ opacity: 1, filter: 'blur(0px)' }}
//         transition={{ delay: 0.15, duration: 0.8, ease: EASE_OUT }}
//       >
//         {title}
//       </motion.h1>

//       {/* UI/UX label */}
//       <Piece
//         box={L.chip}
//         z={6}
//         bump={bump}
//         constraints={ref}
//         delay={0.1}
//         className="max-md:hidden"
//       >
//         <div
//           className="flex h-full w-full items-center gap-[0.7vw] px-[0.9vw]"
//           style={{ background: CREAM }}
//         >
//           <svg
//             viewBox="0 0 24 24"
//             className="h-[1.6vw] w-[1.6vw] shrink-0"
//             fill="none"
//             stroke="#1b1819"
//             strokeWidth="1.6"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           >
//             <path d="M5 19c3 0 3-6 5-6s0 5 2 5 2-3 3-3M10 5l2 2M8 9l5-5 3 3-5 5H8z" />
//           </svg>
//           <span className="truncate text-[clamp(8px,0.68vw,12px)] font-semibold text-[#1b1819]">
//             {UIUX_HERO.eyebrow}
//           </span>
//         </div>
//       </Piece>

//       {/* Design illustrations */}
//       <Piece
//         box={L.doodle}
//         z={7}
//         bump={bump}
//         constraints={ref}
//         delay={0.2}
//         className="max-md:hidden"
//       >
//         <Doodle />
//       </Piece>

//       {/* Small responsive preview */}
//       <Piece box={L.chart} z={8} bump={bump} constraints={ref} delay={0.35}>
//         <div className="flex h-full w-full flex-col overflow-hidden bg-white p-[0.25vw] shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
//           <SmartImg
//             src={heroShots[3].src}
//             alt={heroShots[3].alt}
//             position="top"
//             className="min-h-0 w-full flex-1"
//           />
//           <div className="flex justify-between px-[0.25vw] py-[0.12vw] text-[clamp(6px,0.55vw,9px)] font-bold text-ink">
//             <span>{UIUX_PAGE_LABELS.heroBadge[0]}</span>
//             <span>{UIUX_PAGE_LABELS.heroBadge[1]}</span>
//           </div>
//         </div>
//       </Piece>

//       {/* CRL Transport preview — replaces blue Adborn image */}
//       <Piece box={L.photo} z={9} bump={bump} constraints={ref} delay={0.45}>
//         <div className="h-full w-full overflow-hidden bg-white shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
//           <SmartImg
//             src={replacementShot.src}
//             alt={replacementShot.alt}
//             fit="cover"
//             position="top"
//             className="h-full w-full"
//           />
//         </div>
//       </Piece>

//       {/* HealthFit and ABCO previews */}
//       <Piece box={L.page2} z={10} bump={bump} constraints={ref} delay={0.3}>
//         <Paper shot={heroShots[1]} n={2} total={total} />
//       </Piece>

//       <Piece box={L.page1} z={11} bump={bump} constraints={ref} delay={0.25}>
//         <Paper shot={heroShots[0]} n={1} total={total} />
//       </Piece>

//       {/* IT dashboard preview */}
//       <Piece box={L.badge} z={12} bump={bump} constraints={ref} delay={0.55}>
//         <div className="h-full w-full overflow-hidden rounded-[1vw] border-[0.65vw] border-white bg-white shadow-[0_8px_24px_rgba(0,0,0,0.4)]">
//           <SmartImg
//             src={heroShots[4].src}
//             alt={heroShots[4].alt}
//             position="top"
//             className="h-full w-full rounded-[0.45vw]"
//           />
//         </div>
//       </Piece>
//     </section>
//   )
// }


import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { EASE_OUT, isMobile, railSize } from '../../lib/layout'
import { useViewport } from '../../hooks/useViewport'
import { UIUX_HERO } from '../../data/uiuxContent'
import { heroShots } from './content'
import Doodle from './Doodle'
import SmartImg from './SmartImg'

const BLUE = '#547cff'

// Exactly 3 image positions + label + doodles
const desktopPieces = [
  { id: 'label', x: 19, y: 20, w: 15, h: 7, z: 5 },
  { id: 'doodle', x: 48, y: 8, w: 21, h: 30, z: 4 },
  { id: 'main', x: 59, y: 17, w: 34, h: 54, z: 8 },
  { id: 'secondary', x: 72, y: 66, w: 22, h: 26, z: 7 },
  { id: 'mobile', x: 46, y: 58, w: 12, h: 25, z: 10 },
]

const mobilePieces = [
  { id: 'label', x: 8, y: 15, w: 40, h: 7, z: 5 },
  { id: 'doodle', x: 58, y: 14, w: 34, h: 19, z: 4 },
  { id: 'main', x: 38, y: 40, w: 53, h: 29, z: 8 },
  { id: 'secondary', x: 48, y: 72, w: 43, h: 17, z: 7 },
  { id: 'mobile', x: 8, y: 61, w: 23, h: 23, z: 10 },
]

function Selection() {
  const handle =
    'absolute h-[7px] w-[7px] border border-[#547cff] bg-white'

  const positions = [
    '-left-1 -top-1',
    'left-1/2 -top-1 -translate-x-1/2',
    '-right-1 -top-1',
    '-left-1 top-1/2 -translate-y-1/2',
    '-right-1 top-1/2 -translate-y-1/2',
    '-left-1 -bottom-1',
    'left-1/2 -bottom-1 -translate-x-1/2',
    '-right-1 -bottom-1',
  ]

  return (
    <div
      className="pointer-events-none absolute -inset-px z-50 border"
      style={{ borderColor: BLUE }}
    >
      {positions.map((position) => (
        <span
          key={position}
          className={`${handle} ${position}`}
        />
      ))}
    </div>
  )
}

function Piece({
  box,
  z,
  bump,
  constraints,
  delay = 0,
  children,
  className = '',
  handoff,
}) {
  const [hover, setHover] = useState(false)
  const [drag, setDrag] = useState(false)
  const [zi, setZi] = useState(z)

  return (
    <motion.div
      drag
      dragConstraints={constraints}
      dragElastic={0.04}
      dragMomentum={false}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onDragStart={() => {
        setDrag(true)
        setZi(bump())
      }}
      onDragEnd={() => setDrag(false)}
      whileDrag={{
        scale: 1.025,
        cursor: 'grabbing',
      }}
      className={`absolute cursor-grab touch-none ${className}`}
      style={{
        left: `${box.x}vw`,
        top: `${box.y}vh`,
        width: `${box.w}vw`,
        height: `${box.h}vh`,
        zIndex: zi,
      }}
      initial={
        handoff
          ? false
          : { opacity: 0, y: 35, scale: 0.96 }
      }
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      transition={{
        delay: handoff ? 0 : 0.3 + delay,
        duration: 0.85,
        ease: EASE_OUT,
      }}
    >
      {children}
      {(hover || drag) && <Selection />}
    </motion.div>
  )
}

function Paper({ shot, number, total }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-[#f6f4f0] shadow-[0_15px_45px_rgba(0,0,0,0.35)]">
      <SmartImg
        src={shot.src}
        alt={shot.alt}
        position="top"
        className="min-h-0 w-full flex-1"
      />

      <div className="flex shrink-0 justify-between px-2 py-1.5 text-[9px] font-semibold text-[#77736d]">
        <span>{shot.alt}</span>
        <span>
          {number} / {total}
        </span>
      </div>
    </div>
  )
}

function DoodleNotes() {
  return (
    <div className="relative h-full w-full">
      <svg
        viewBox="0 0 320 230"
        className="h-full w-full overflow-visible"
        fill="none"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Browser wireframe */}
        <rect x="115" y="25" width="150" height="115" rx="8" />
        <path d="M115 48h150" />

        <circle cx="128" cy="36" r="2.5" />
        <circle cx="139" cy="36" r="2.5" />
        <circle cx="150" cy="36" r="2.5" />

        <rect x="130" y="61" width="118" height="54" rx="3" />
        <path d="M136 104l25-22 20 16 21-29 39 35" />
        <path d="M130 126h60" />

        {/* Pen tool */}
        <path d="M34 46l12-12 38 38-12 12z" />
        <path d="M34 46l-7 22 19-10" />
        <path d="M53 65l-15 15" />

        {/* Curved annotation */}
        <path
          d="M27 152c28-32 59-30 80-9"
          stroke="#6f91ff"
        />
        <path
          d="M96 132l12 11-15 2"
          stroke="#6f91ff"
        />

        {/* Selection circle */}
        <circle
          cx="234"
          cy="178"
          r="20"
          stroke="#ff9d78"
          strokeDasharray="4 5"
        />

        <path
          d="M234 150v-9m0 74v-9m-28-28h-9m74 0h-9"
          stroke="#ff9d78"
        />
      </svg>
    </div>
  )
}

export default function Hero({
  title,
  handoff,
  total = 12,
}) {
  const { w } = useViewport()
  const mobile = isMobile(w)
  const rail = railSize(w)

  const container = useRef(null)
  const zIndex = useRef(20)

  const pieces = mobile ? mobilePieces : desktopPieces
  const bump = () => ++zIndex.current

  // Exactly three images
  const mainShot = heroShots[0]
  const secondShot = heroShots[1]
  const dashboardShot = heroShots[4]

  const heading = title || 'UI/UX DESIGN'

  return (
    <section
      ref={container}
      data-cursor-theme="dark"
      className="relative h-[100svh] min-h-[650px] overflow-hidden bg-[#19191b] text-white"
    >
      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(103,126,255,.22) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(103,126,255,.16) 1px, transparent 1px)
          `,
          backgroundSize: mobile
            ? '25vw 25vw'
            : '12.5vw 12.5vw',
        }}
      />

      {/* Background glow */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[420px] w-[420px] rounded-full bg-[#244baf] opacity-[0.12] blur-[130px]" />

      {/* Animated guide lines */}
      {[22, 56, 61].map((y, i) => (
        <motion.span
          key={y}
          className="pointer-events-none absolute left-0 right-0 h-px"
          style={{
            top: `${y}vh`,
            background: 'rgba(86,118,255,0.4)',
            transformOrigin: 'left',
          }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            delay: handoff ? 0 : 0.35 + i * 0.15,
            duration: 1.1,
            ease: EASE_OUT,
          }}
        />
      ))}

      {/* Vertical guide */}
      <span
        className="pointer-events-none absolute inset-y-0 w-px"
        style={{
          left: rail,
          background: 'rgba(86,118,255,0.45)',
        }}
      />

      {/* One-line heading */}
      <motion.h1
        className="pointer-events-none absolute z-[3] whitespace-nowrap font-bold leading-none tracking-[-0.065em] text-white"
        style={{
          left: mobile ? '7%' : rail + 45,
          top: mobile ? '27%' : '39%',
          fontSize: mobile
            ? 'clamp(31px, 8.4vw, 58px)'
            : 'clamp(48px, 7.2vw, 112px)',
        }}
        initial={
          handoff
            ? false
            : {
                opacity: 0,
                y: 22,
                filter: 'blur(8px)',
              }
        }
        animate={{
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
        }}
        transition={{
          delay: handoff ? 0 : 0.15,
          duration: 0.9,
          ease: EASE_OUT,
        }}
      >
        {heading}
      </motion.h1>

      {/* Label */}
      <Piece
        box={pieces[0]}
        z={pieces[0].z}
        bump={bump}
        constraints={container}
        delay={0.1}
        handoff={handoff}
        className="max-md:hidden"
      >
        <div className="flex h-full w-full items-center gap-2 bg-[#f6f4f0] px-3 text-[#19191b]">
          <span className="text-lg">✳</span>
          <span className="truncate text-[clamp(8px,0.68vw,12px)] font-semibold">
            {UIUX_HERO.eyebrow}
          </span>
        </div>
      </Piece>

      {/* Doodle illustrations */}
      <Piece
        box={pieces[1]}
        z={pieces[1].z}
        bump={bump}
        constraints={container}
        delay={0.15}
        handoff={handoff}
        className="max-md:hidden"
      >
        <DoodleNotes />
      </Piece>

      {/* Image 1: Main website */}
      <Piece
        box={pieces[2]}
        z={pieces[2].z}
        bump={bump}
        constraints={container}
        delay={0.25}
        handoff={handoff}
      >
        <div className="flex h-full w-full flex-col overflow-hidden border border-white/15 bg-[#f6f4f0] shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
          <div className="flex h-6 shrink-0 items-center justify-between bg-[#252529] px-2">
            <div className="flex gap-1">
              <i className="h-1.5 w-1.5 rounded-full bg-[#ff7777]" />
              <i className="h-1.5 w-1.5 rounded-full bg-[#f4cb65]" />
              <i className="h-1.5 w-1.5 rounded-full bg-[#75c98f]" />
            </div>

            <span className="text-[8px] tracking-widest text-white/50">
              WEBSITE / 01
            </span>
          </div>

          <SmartImg
            src={mainShot.src}
            alt={mainShot.alt}
            position="top"
            className="min-h-0 w-full flex-1"
          />
        </div>
      </Piece>

      {/* Image 2: Secondary website */}
      <Piece
        box={pieces[3]}
        z={pieces[3].z}
        bump={bump}
        constraints={container}
        delay={0.4}
        handoff={handoff}
      >
        <Paper
          shot={secondShot}
          number={2}
          total={total}
        />
      </Piece>

      {/* Image 3: Dashboard / mobile preview */}
      <Piece
        box={pieces[4]}
        z={pieces[4].z}
        bump={bump}
        constraints={container}
        delay={0.5}
        handoff={handoff}
      >
        <div className="h-full w-full overflow-hidden rounded-[10px] border-[5px] border-[#e9e9e9] bg-white shadow-[0_15px_40px_rgba(0,0,0,0.5)]">
          <SmartImg
            src={dashboardShot.src}
            alt={dashboardShot.alt}
            position="top"
            className="h-full w-full"
          />
        </div>
      </Piece>

      {/* Small annotation */}
      <motion.div
        className="pointer-events-none absolute bottom-[9%] right-[5%] z-[2] hidden text-[10px] uppercase tracking-[0.2em] text-white/45 md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: handoff ? 0 : 1.1 }}
      >
        <span className="text-[#ff9d78]">✳</span>
        {' '}Drag elements to explore
      </motion.div>

      {/* Bottom information */}
      <div
        className="pointer-events-none absolute bottom-[3%] z-20 flex items-center justify-between border-t border-white/15 pt-2"
        style={{
          left: mobile ? '7%' : rail + 45,
          right: '5%',
        }}
      >
        <span className="text-[9px] uppercase tracking-[0.16em] text-white/40">
          Digital experiences / Selected work
        </span>

        <span className="text-[10px] text-white/40">
          01 / {String(total).padStart(2, '0')}
        </span>
      </div>
    </section>
  )
}
