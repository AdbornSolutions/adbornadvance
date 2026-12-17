// import { useEffect, useRef, useState } from 'react'
// import { AnimatePresence, cubicBezier, motion, useScroll, useTransform } from 'framer-motion'
// import { uiux } from '../../data/graphic'
// import { EASE } from '../../lib/layout'
// import CollaboratorTag from '../cursor/CollaboratorTag'
// import GridLines from './GridLines'
// import SmartImg from './SmartImg'

// /*
//  * Pinned scroll scene (exact behaviour of the reference):
//  *   1. photos overlap the hero, then PIN to the viewport (sticky stage)
//  *   2. "How we all work today is messy" scrolls up *underneath* the photos
//  *   3. statement 2 scrolls in underneath them, then the photos shrink / rotate / glide
//  *      into the tidy 4×2 file grid and the file names fade in
//  *   4. the stage un-pins and scrolls away
//  *
//  * Tune the scroll lengths below (all in vh of scrolling after the pin starts).
//  */
// const SCROLL = 190 // total scroll distance while pinned
// const MORPH = [118, 168] // photos → grid (start, end)
// const S2 = [60, 150] // statement 2 travels from below to its resting place
// const REST_TOP = 6 // vw – statement 2 resting top
// const GRID = { left: 16.4, top: 24.5, cell: 17 } // vw
// const SHADOW = 'drop-shadow(0 14px 28px rgba(0,0,0,0.22))'
// const ease = cubicBezier(0.65, 0, 0.35, 1)

// const at = (s) => s / SCROLL
// const vw = (n) => `${n}vw`

// function Photo({ f, i, p, onOpen }) {
//   const c = f.collage
//   const col = i % 4
//   const row = Math.floor(i / 4)
//   const gw = f.thumb.w
//   const gh = f.thumb.h
//   const gl = GRID.left + GRID.cell * col + (GRID.cell - gw) / 2
//   const gt = GRID.top + GRID.cell * row + (GRID.cell - gh) / 2 - 1.2
//   const r = [at(MORPH[0]), at(MORPH[1])]
//   const o = { ease }
//   const left = useTransform(p, r, [c.left, gl], o)
//   const top = useTransform(p, r, [c.top, gt], o)
//   const w = useTransform(p, r, [c.w, gw], o)
//   const h = useTransform(p, r, [c.w / c.ratio, gh], o)
//   const rotate = useTransform(p, r, [c.rot, 0], o)
//   const shadow = useTransform(p, r, [1, f.kind === 'photo' ? 0 : 0.55], o)
//   return (
//     <motion.button
//       type="button"
//       aria-label={`Open ${f.name} image`}
//       onClick={() => onOpen(f)}
//       className="absolute cursor-zoom-in border-0 bg-transparent p-0"
//       style={{
//         left: useTransform(left, vw),
//         top: useTransform(top, vw),
//         width: useTransform(w, vw),
//         height: useTransform(h, vw),
//         rotate,
//         zIndex: c.z,
//         filter: useTransform(shadow, (v) => (f.kind === 'photo' ? 'none' : v > 0 ? SHADOW.replace('0.22', String(0.22 * v)) : 'none')),
//       }}
//     >
//       <SmartImg src={f.src} alt={f.name} className="block h-full w-full" fit={f.kind === 'photo' ? 'cover' : 'contain'} />
//     </motion.button>
//   )
// }

// function Caption({ f, i, p }) {
//   const col = i % 4
//   const row = Math.floor(i / 4)
//   const opacity = useTransform(p, [at(MORPH[1] - 14), at(MORPH[1])], [0, 1])
//   return (
//     <motion.span
//       className="absolute whitespace-nowrap text-[clamp(10px,1vw,16px)] font-medium text-[#4b8df0]"
//       style={{ opacity, left: vw(GRID.left + GRID.cell * col + 1.2), top: vw(GRID.top + GRID.cell * (row + 1) - 2.1), zIndex: 30 }}
//     >
//       {f.name}
//     </motion.span>
//   )
// }

// export default function Morph() {
//   const ref = useRef(null)
//   const [selectedImage, setSelectedImage] = useState(null)
//   const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
//   const { lines, circle } = uiux.statement1
//   const last = lines.length - 1
//   const s2y = useTransform(p, [at(S2[0]), at(S2[1])], ['92vh', '0vh'])
//   const tagsOpacity = useTransform(p, [at(MORPH[0] - 6), at(MORPH[0] + 14)], [1, 0])

//   useEffect(() => {
//     if (!selectedImage) return undefined
//     const onKeyDown = (event) => event.key === 'Escape' && setSelectedImage(null)
//     window.addEventListener('keydown', onKeyDown)
//     return () => window.removeEventListener('keydown', onKeyDown)
//   }, [selectedImage])

//   return (
//     <section ref={ref} data-cursor-theme="light" className="relative z-10" style={{ height: `${100 + SCROLL}vh` }}>
//       <div className="absolute inset-0 bg-white" />

//       {/* statement 1 – plain flow, so it scrolls up underneath the pinned photos */}
//       <h2 className="absolute z-[1] font-bold leading-[1.08] tracking-[-0.02em] text-black" style={{ left: '33.1vw', top: '52vh', fontSize: 'clamp(30px, 4vw, 78px)' }}>
//         {lines.map((l, i) => (
//           <span key={l} className="relative block">
//             <span className="relative inline-block">
//               {l}
//               {circle && i === last && (
//                 <svg viewBox="0 0 200 70" preserveAspectRatio="none" className="pointer-events-none absolute -left-[6%] -top-[8%] h-[118%] w-[112%] overflow-visible" fill="none">
//                   <motion.path
//                     d="M30 14 C 80 -2, 170 4, 190 30 C 204 54, 120 70, 60 64 C 8 58, -6 30, 26 16 C 44 8, 70 6, 96 6"
//                     stroke="#1d4ed8"
//                     strokeWidth="3.2"
//                     strokeLinecap="round"
//                     vectorEffect="non-scaling-stroke"
//                     initial={{ pathLength: 0 }}
//                     whileInView={{ pathLength: 1 }}
//                     viewport={{ once: true, margin: '-25%' }}
//                     transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
//                   />
//                 </svg>
//               )}
//             </span>
//           </span>
//         ))}
//       </h2>

//       {/* pinned stage */}
//       <div className="sticky top-0 z-[2] h-screen">
//         <GridLines theme="light" v={[64, '9.2vw', '16.4vw', '33.4vw', '50.4vw', '67.4vw', '84.4vw', '90.8vw']} h={[`${GRID.top}vw`, `${GRID.top + GRID.cell}vw`, `${GRID.top + GRID.cell * 2}vw`]} />

//         <motion.h3
//           className="absolute font-bold leading-[1.1] tracking-[-0.015em] text-black"
//           style={{ left: vw(GRID.left), top: vw(REST_TOP), y: s2y, fontSize: 'clamp(26px, 3.2vw, 62px)' }}
//         >
//           {uiux.statement2.lines.map((l) => (
//             <span key={l} className="block">
//               {l}
//             </span>
//           ))}
//         </motion.h3>

//         {uiux.files.map((f, i) => (
//           <Photo key={f.id} f={f} i={i} p={p} onOpen={setSelectedImage} />
//         ))}
//         {uiux.files.map((f, i) => (
//           <Caption key={f.id} f={f} i={i} p={p} />
//         ))}

//         <motion.div className="absolute inset-0 z-[40]" style={{ opacity: tagsOpacity }}>
//           {uiux.collaborators.map((c) => (
//             <CollaboratorTag key={c.name} {...c} />
//           ))}
//         </motion.div>
//       </div>

//       <AnimatePresence>
//         {selectedImage && (
//           <motion.div
//             role="dialog"
//             aria-modal="true"
//             aria-label={`Image preview: ${selectedImage.name}`}
//             className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/90 p-5 md:p-10"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={() => setSelectedImage(null)}
//           >
//             <button
//               type="button"
//               aria-label="Close image preview"
//               className="absolute right-5 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-3xl leading-none text-white hover:bg-white/25"
//               onClick={() => setSelectedImage(null)}
//             >
//               ×
//             </button>
//             <motion.img
//               src={selectedImage.src}
//               alt={selectedImage.name}
//               className="max-h-[90vh] max-w-[92vw] cursor-default object-contain"
//               initial={{ scale: 0.94 }}
//               animate={{ scale: 1 }}
//               exit={{ scale: 0.96 }}
//               transition={{ duration: 0.22 }}
//               onClick={(event) => event.stopPropagation()}
//             />
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//   )
// }
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, cubicBezier, motion, useScroll, useTransform } from 'framer-motion'
import { uiux } from '../../data/graphic'
import { EASE } from '../../lib/layout'
import CollaboratorTag from '../cursor/CollaboratorTag'
import GridLines from './GridLines'
import SmartImg from './SmartImg'

/*
 * Pinned scroll scene (exact behaviour of the reference):
 *   1. photos overlap the hero, then PIN to the viewport (sticky stage)
 *   2. "How we all work today is messy" scrolls up *underneath* the photos
 *   3. statement 2 scrolls in underneath them, then the photos ZOOM OUT (shrink / straighten / glide)
 *      into the tidy 4×2 file grid – the grid section is revealed from inside the collage – and the file names fade in
 *   4. the stage un-pins and scrolls away
 *
 * Tune the scroll lengths below (all in vh of scrolling after the pin starts).
 */
const SCROLL = 210 // total scroll distance while pinned
const MORPH = [104, 172] // photos → grid (start, end)
const S2 = [40, 104] // statement 2 travels from below to its resting place
const REST_TOP = 6 // vw – statement 2 resting top
const GRID = { left: 16.4, top: 24.5, cell: 17 } // vw
const SHADOW = 'drop-shadow(0 14px 28px rgba(0,0,0,0.22))'
const ease = cubicBezier(0.65, 0, 0.35, 1)

const at = (s) => s / SCROLL
const vw = (n) => `${n}vw`

function Photo({ f, i, p, onOpen }) {
  const c = f.collage
  const col = i % 4
  const row = Math.floor(i / 4)
  const gw = f.thumb.w
  const gh = f.thumb.h
  const gl = GRID.left + GRID.cell * col + (GRID.cell - gw) / 2
  const gt = GRID.top + GRID.cell * row + (GRID.cell - gh) / 2 - 1.2
  const r = [at(MORPH[0]), at(MORPH[1])]
  const o = { ease }
  const left = useTransform(p, r, [c.left, gl], o)
  const top = useTransform(p, r, [c.top, gt], o)
  const w = useTransform(p, r, [c.w, gw], o)
  const h = useTransform(p, r, [c.w / c.ratio, gh], o)
  const rotate = useTransform(p, r, [c.rot, 0], o)
  const shadow = useTransform(p, r, [1, f.kind === 'photo' ? 0 : 0.55], o)
  return (
    <motion.button
      type="button"
      aria-label={`Open ${f.name} image`}
      onClick={() => onOpen(f)}
      className="absolute cursor-zoom-in border-0 bg-transparent p-0"
      style={{
        left: useTransform(left, vw),
        top: useTransform(top, vw),
        width: useTransform(w, vw),
        height: useTransform(h, vw),
        rotate,
        zIndex: c.z,
        filter: useTransform(shadow, (v) => (f.kind === 'photo' ? 'none' : v > 0 ? SHADOW.replace('0.22', String(0.22 * v)) : 'none')),
      }}
    >
      <SmartImg src={f.src} alt={f.name} className="block h-full w-full" fit={f.kind === 'photo' ? 'cover' : 'contain'} loading="eager" />
    </motion.button>
  )
}

function Caption({ f, i, p }) {
  const col = i % 4
  const row = Math.floor(i / 4)
  const opacity = useTransform(p, [at(MORPH[1] - 14), at(MORPH[1] - 5), at(MORPH[1] + 5)], [0, 1, 0])
  return (
    <motion.span
      className="absolute whitespace-nowrap text-[clamp(10px,1vw,16px)] font-medium text-[#4b8df0] max-md:w-[15vw] max-md:whitespace-normal max-md:break-words max-md:text-[clamp(6px,1.7vw,10px)] max-md:leading-tight"
      style={{ opacity, left: vw(GRID.left + GRID.cell * col + 1.2), top: vw(GRID.top + GRID.cell * (row + 1) - 2.1), zIndex: 30 }}
    >
      {f.name}
    </motion.span>
  )
}

export default function Morph() {
  const ref = useRef(null)
  const [selectedImage, setSelectedImage] = useState(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const { lines, circle } = uiux.statement1
  const last = lines.length - 1
  const s2y = useTransform(p, [at(S2[0]), at(S2[1])], ['92vh', '0vh'])
  const tagsOpacity = useTransform(p, [at(MORPH[0] - 6), at(MORPH[0] + 14)], [1, 0])

  useEffect(() => {
    if (!selectedImage) return undefined
    const onKeyDown = (event) => event.key === 'Escape' && setSelectedImage(null)
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedImage])

  return (
    <section ref={ref} data-cursor-theme="light" className="relative z-10" style={{ height: `${100 + SCROLL}vh` }}>
      <div className="absolute inset-0 bg-white" />

      {/* statement 1 – plain flow, so it scrolls up underneath the pinned photos */}
      <h2 className="absolute z-[1] font-bold leading-[1.08] tracking-[-0.02em] text-black" style={{ left: '33.1vw', top: '52vh', fontSize: 'clamp(30px, 4vw, 78px)' }}>
        {lines.map((l, i) => (
          <span key={l} className="relative block">
            <span className="relative inline-block">
              {l}
              {circle && i === last && (
                <svg viewBox="0 0 200 70" preserveAspectRatio="none" className="pointer-events-none absolute -left-[6%] -top-[8%] h-[118%] w-[112%] overflow-visible" fill="none">
                  <motion.path
                    d="M30 14 C 80 -2, 170 4, 190 30 C 204 54, 120 70, 60 64 C 8 58, -6 30, 26 16 C 44 8, 70 6, 96 6"
                    stroke="#1d4ed8"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, margin: '-25%' }}
                    transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
                  />
                </svg>
              )}
            </span>
          </span>
        ))}
      </h2>

      {/* pinned stage */}
      <div className="sticky top-0 z-[2] h-screen">
        <GridLines theme="light" v={[64, '9.2vw', '16.4vw', '33.4vw', '50.4vw', '67.4vw', '84.4vw', '90.8vw']} h={[`${GRID.top}vw`, `${GRID.top + GRID.cell}vw`, `${GRID.top + GRID.cell * 2}vw`]} />

        <motion.h3
          className="absolute font-bold leading-[1.1] tracking-[-0.015em] text-black"
          style={{ left: vw(GRID.left), top: vw(REST_TOP), y: s2y, fontSize: 'clamp(26px, 3.2vw, 62px)' }}
        >
          {uiux.statement2.lines.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </motion.h3>

        {uiux.files.map((f, i) => (
          <Photo key={f.id} f={f} i={i} p={p} onOpen={setSelectedImage} />
        ))}
        {uiux.files.map((f, i) => (
          <Caption key={f.id} f={f} i={i} p={p} />
        ))}

        <motion.div className="absolute inset-0 z-[40]" style={{ opacity: tagsOpacity }}>
          {uiux.collaborators.map((c) => (
            <CollaboratorTag key={c.name} {...c} />
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Image preview: ${selectedImage.name}`}
            className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/90 p-5 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <button
              type="button"
              aria-label="Close image preview"
              className="absolute right-5 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-3xl leading-none text-white hover:bg-white/25"
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>
            <motion.img
              src={selectedImage.src}
              alt={selectedImage.name}
              className="max-h-[90vh] max-w-[92vw] cursor-default object-contain"
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.96 }}
              transition={{ duration: 0.22 }}
              onClick={(event) => event.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}


