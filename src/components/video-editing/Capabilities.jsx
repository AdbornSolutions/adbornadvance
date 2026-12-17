// import { useEffect, useState } from 'react'
// import { AnimatePresence, motion } from 'framer-motion'
// import { EASE_OUT } from '../../lib/layout'
// import { CAPABILITIES, CAPABILITIES_INTRO as I } from '../../data/videoEditingContent'
// import Guides from './Guides'
// import SmartImg from './SmartImg'

// /*
//  * Capabilities on a bezier wave. Node x / y / place come from src/data/videoEditingContent.js (1000 x 260 grid).
//  * The wave draws itself; the active node (hover / click, otherwise it cycles) shows its description.
//  */
// const W = 1000
// const H = 260

// function curve(pts) {
//   let d = `M${pts[0][0]} ${pts[0][1]}`
//   for (let i = 0; i < pts.length - 1; i++) {
//     const p0 = pts[i - 1] ?? pts[i]
//     const p1 = pts[i]
//     const p2 = pts[i + 1]
//     const p3 = pts[i + 2] ?? p2
//     d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`
//   }
//   return d
// }

// export default function Capabilities() {
//   const [a, setA] = useState(0)
//   const [hold, setHold] = useState(false)
//   useEffect(() => {
//     if (hold) return
//     const t = setInterval(() => setA((x) => (x + 1) % CAPABILITIES.length), 3200)
//     return () => clearInterval(t)
//   }, [hold])
//   const pts = [[0, 150], ...CAPABILITIES.map((c) => [c.x, c.y]), [W, 110]]

//   return (
//     <section className="relative z-10 overflow-hidden bg-white py-[12vh]">
//       <Guides panel={false} />
//       <div className="relative z-[1] mx-[9.2vw] max-md:ml-[calc(44px+5vw)] max-md:mr-[5vw]">
//         <div className="grid grid-cols-[1.4fr_1fr] items-end gap-x-[4vw] max-md:block">
//           <div>
//             <motion.span className="mb-4 block text-[clamp(10px,0.8vw,13px)] font-semibold text-brand" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
//               {I.eyebrow}
//             </motion.span>
//             <motion.h2 className="font-extrabold leading-[1] tracking-[-0.025em] text-ink" style={{ fontSize: 'clamp(32px,4.6vw,86px)' }} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-12%' }} transition={{ duration: 0.9, ease: EASE_OUT }}>
//               {I.title} <span className="text-brand">{I.highlight}</span>
//             </motion.h2>
//             <p className="mt-5 max-w-[30vw] text-[clamp(12px,1vw,16px)] leading-[1.5] text-[#6b6862] max-md:max-w-none">{I.text}</p>
//           </div>
//           <motion.div className="aspect-[9/7] w-[78%] justify-self-end overflow-hidden bg-[#f4f4f4] max-md:mt-8 max-md:w-full" initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE_OUT }}>
//             <SmartImg src={I.image.src} alt={I.image.alt} className="h-full w-full" position="center" />
//           </motion.div>
//         </div>

//         <div className="relative mt-[8vh] w-full" style={{ aspectRatio: `${W} / ${H}` }} onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
//           <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" fill="none" overflow="visible">
//             <motion.path d={curve(pts)} stroke="#1b1819" strokeWidth="1.4" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, margin: '-20%' }} transition={{ duration: 2.2, ease: 'easeInOut' }} />
//           </svg>
//           {CAPABILITIES.map((c, i) => (
//             <motion.button key={c.name} type="button" onClick={() => setA(i)} onPointerEnter={() => setA(i)} className="absolute" style={{ left: `${(c.x / W) * 100}%`, top: `${(c.y / H) * 100}%` }} initial={{ opacity: 0, scale: 0.4 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: '-20%' }} transition={{ delay: 0.5 + i * 0.28, duration: 0.6, ease: EASE_OUT }}>
//               <span className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-[3px] border-[1.5px] border-brand transition-all duration-300 ${a === i ? 'h-[clamp(12px,1.2vw,18px)] w-[clamp(12px,1.2vw,18px)] bg-brand' : 'h-[clamp(9px,0.9vw,14px)] w-[clamp(9px,0.9vw,14px)] bg-white'}`} />
//               <span className={`absolute left-0 -translate-x-1/2 whitespace-nowrap text-[clamp(9px,1vw,17px)] font-bold transition-colors ${a === i ? 'text-brand' : 'text-ink'} ${c.place === 'above' ? 'bottom-[clamp(14px,1.5vw,24px)]' : 'top-[clamp(14px,1.5vw,24px)]'}`}>{c.name}</span>
//             </motion.button>
//           ))}
//         </div>
//         <div className="mt-[4vh] min-h-[7vh]">
//           <AnimatePresence mode="wait">
//             <motion.p key={a} className="max-w-[44vw] text-[clamp(13px,1.2vw,20px)] leading-[1.45] text-[#4a4743] max-md:max-w-none" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: EASE_OUT }}>
//               {CAPABILITIES[a].text}
//             </motion.p>
//           </AnimatePresence>
//         </div>
//       </div>
//     </section>
//   )
// }
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { EASE_OUT } from '../../lib/layout'
import { CAPABILITIES, CAPABILITIES_INTRO as I, CAPABILITY_DETAILS as D } from '../../data/videoEditingContent'
import Guides from './Guides'
import SmartImg from './SmartImg'

/*
 * Capabilities – "editor console".
 * Left: the 5 capabilities as numbered tracks (hover / click, otherwise it auto-plays with a progress bar).
 * Right: a monitor with a code-drawn live scene per capability + description, checklist, tools and a stat.
 * Bottom of the section is curved (CURVE below). Text: src/data/videoEditingContent.js
 */
const SLIDE_MS = 6000
const CURVE = '0 0 clamp(36px,4.5vw,84px) clamp(36px,4.5vw,84px)'
const B = '#0b62fe'
const P = '#8fb4ff'

/* ---------- scenes (all drawn in SVG, viewBox 400 x 250) ---------- */
function Scene0() {
  const clips = [[10, 120, B], [135, 90, '#5b8dff'], [230, 160, P], [30, 70, '#5b8dff'], [105, 150, B], [265, 120, '#5b8dff']]
  return (
    <g>
      {[0, 1, 2].map((r) => <rect key={r} x="10" y={56 + r * 48} width="380" height="40" rx="6" fill="#ffffff10" />)}
      {clips.map(([x, w, c], i) => {
        const r = i < 3 ? 0 : i < 5 ? 1 : 2
        return <motion.rect key={i} x={x} y={64 + (i < 3 ? 0 : i < 5 ? 48 : 96)} width={w} height="32" rx="5" fill={c} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} style={{ originX: 0 }} transition={{ delay: 0.1 * i, duration: 0.6, ease: EASE_OUT }} />
      })}
      {['V1', 'V2', 'A1'].map((t, r) => <text key={t} x="14" y={52 + r * 48} fill="#fff" fillOpacity=".45" fontSize="9" fontFamily="monospace">{t}</text>)}
      <motion.g initial={{ x: 0 }} animate={{ x: 360 }} transition={{ duration: 4.5, ease: 'linear', repeat: Infinity }}>
        <rect x="10" y="40" width="2" height="170" fill="#fff" />
        <path d="M5 34h12l-6 10z" fill="#fff" />
      </motion.g>
    </g>
  )
}
function Scene1() {
  return (
    <g>
      <defs>
        <linearGradient id="sc1" x1="0" x2="1"><stop offset="0" stopColor="#ff7a45" /><stop offset=".5" stopColor="#3b5bff" /><stop offset="1" stopColor="#12c2a5" /></linearGradient>
        <clipPath id="sc1c"><rect x="20" y="20" width="360" height="130" rx="10" /></clipPath>
      </defs>
      <rect x="20" y="20" width="360" height="130" rx="10" fill="url(#sc1)" />
      <motion.rect x="20" y="20" width="180" height="130" fill="#000" clipPath="url(#sc1c)" initial={{ x: 0 }} animate={{ x: [0, 180, 0], opacity: [0.55, 0, 0.55] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} style={{ mixBlendMode: 'saturation' }} />
      {[['#ff5470', 70], ['#ffd166', 200], ['#4cc9f0', 330]].map(([c, x], i) => (
        <g key={c}>
          <circle cx={x} cy="190" r="28" fill="none" stroke="#ffffff30" strokeWidth="3" />
          <text x={x} y="236" textAnchor="middle" fill="#fff" fillOpacity=".5" fontSize="10" fontFamily="monospace">{['SHADOWS', 'MIDS', 'HIGHLIGHTS'][i]}</text>
          <motion.circle cx={x} cy="190" r="7" fill={c} animate={{ cx: [x - 14, x + 14, x - 14], cy: [180, 200, 180] }} transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut' }} />
        </g>
      ))}
    </g>
  )
}
function Scene2() {
  return (
    <g>
      <motion.circle cx="320" cy="70" r="40" fill={B} animate={{ scale: [1, 1.25, 1], x: [0, -20, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.rect x="60" y="150" width="3" height="40" fill={P} animate={{ scaleY: [0, 1, 1, 0] }} transition={{ duration: 4, repeat: Infinity, times: [0, 0.2, 0.8, 1] }} style={{ originY: 1 }} />
      <motion.rect x="70" y="150" width="190" height="40" rx="4" fill="#fff" animate={{ x: [-260, 0, 0, -260] }} transition={{ duration: 4, repeat: Infinity, times: [0, 0.22, 0.8, 1], ease: EASE_OUT }} />
      <motion.text x="82" y="176" fontSize="20" fontWeight="800" fill="#111" animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 4, repeat: Infinity, times: [0.15, 0.3, 0.8, 0.9] }}>LOWER THIRD</motion.text>
      <motion.text x="40" y="100" fontSize="52" fontWeight="900" fill="#fff" animate={{ y: [140, 100, 100, 60], opacity: [0, 1, 1, 0] }} transition={{ duration: 4, repeat: Infinity, times: [0, 0.25, 0.75, 1], ease: EASE_OUT }}>MOTION</motion.text>
    </g>
  )
}
function Scene3() {
  return (
    <g transform="translate(200 125) scale(.82) translate(-200 -125)">
      <rect x="135" y="8" width="130" height="234" rx="18" fill="#0000" stroke="#ffffff55" strokeWidth="2" />
      <rect x="143" y="18" width="114" height="214" rx="12" fill="#13244d" />
      <motion.rect x="143" y="18" width="114" height="214" rx="12" fill={B} animate={{ opacity: [0.15, 0.55, 0.15] }} transition={{ duration: 3, repeat: Infinity }} />
      <rect x="150" y="24" width="100" height="3" rx="2" fill="#ffffff40" />
      <motion.rect x="150" y="24" width="100" height="3" rx="2" fill="#fff" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} style={{ originX: 0 }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }} />
      <text x="200" y="170" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">WATCH THIS 👀</text>
      <motion.text x="240" y="200" fontSize="22" animate={{ y: [200, 150], opacity: [1, 0], scale: [1, 1.5] }} transition={{ duration: 2, repeat: Infinity }}>❤</motion.text>
      {[['Reels', 40, 80], ['Shorts', 40, 130], ['TikTok', 305, 105]].map(([t, x, y], i) => (
        <motion.g key={t} animate={{ y: [0, -6, 0] }} transition={{ duration: 2.5 + i * 0.4, repeat: Infinity }}>
          <rect x={x - 10} y={y - 16} width="66" height="26" rx="13" fill="#fff" />
          <text x={x + 23} y={y + 2} textAnchor="middle" fontSize="12" fontWeight="700" fill="#111">{t}</text>
        </motion.g>
      ))}
    </g>
  )
}
function Scene4() {
  const dots = Array.from({ length: 26 }, (_, i) => i)
  return (
    <g>
      <motion.circle cx="200" cy="125" r="46" fill={B} animate={{ r: [40, 56, 40] }} transition={{ duration: 3, repeat: Infinity }} style={{ filter: 'blur(14px)' }} />
      <circle cx="200" cy="125" r="30" fill="#fff" />
      {dots.map((i) => {
        const a = (i / dots.length) * Math.PI * 2
        return <motion.circle key={i} cx="200" cy="125" r={i % 3 ? 2.5 : 4} fill={i % 2 ? P : '#fff'} animate={{ cx: [200, 200 + Math.cos(a) * 150], cy: [125, 125 + Math.sin(a) * 100], opacity: [1, 0] }} transition={{ duration: 2.4, repeat: Infinity, delay: (i % 6) * 0.2, ease: 'easeOut' }} />
      })}
    </g>
  )
}
const CAPTIONS = ['Playhead scrubs the timeline while clips are trimmed and synced.', 'Before / after: shadows, mids and highlights tuned for the mood.', 'Titles, lower thirds and shapes animate in and out on beat.', 'One edit, vertical-first, with hooks, captions and platform formats.', 'Glow, particles and transitions composited over the footage.']
const SCENES = [Scene0, Scene1, Scene2, Scene3, Scene4]

export default function Capabilities() {
  const [a, setA] = useState(0)
  const [hold, setHold] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.25 })
  useEffect(() => {
    if (hold || !inView) return
    const t = setTimeout(() => setA((x) => (x + 1) % CAPABILITIES.length), SLIDE_MS)
    return () => clearTimeout(t)
  }, [a, hold, inView])

  const Scene = SCENES[a]
  const d = D[a]

  return (
    <div className="relative z-10 bg-[#0b0c10]">
    <section ref={ref} className="relative overflow-hidden bg-[#0b0c10] pb-[8vh] pt-[8vh] text-white" style={{ borderRadius: CURVE }}>
      <Guides dark panel={false} />
      <div className="relative z-[1] mx-[9.2vw] max-md:ml-[calc(44px+5vw)] max-md:mr-[5vw]">
        <div className="grid grid-cols-[1.4fr_1fr] items-end gap-x-[4vw] max-md:block">
          <div>
            <motion.span className="mb-4 block text-[clamp(10px,0.8vw,13px)] font-semibold text-[#6fa0ff]" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>{I.eyebrow}</motion.span>
            <motion.h2 className="font-extrabold leading-[1] tracking-[-0.025em]" style={{ fontSize: 'clamp(28px,3.6vw,64px)' }} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-12%' }} transition={{ duration: 0.9, ease: EASE_OUT }}>
              {I.title} <span className="text-[#4c8dff]">{I.highlight}</span>
            </motion.h2>
            <p className="mt-4 max-w-[30vw] text-[clamp(12px,1vw,16px)] leading-[1.5] text-white/55 max-md:max-w-none">{I.text}</p>
          </div>
          <motion.div className="aspect-[16/9] w-[46%] justify-self-end overflow-hidden rounded-[18px] bg-white/5 max-md:mt-8 max-md:w-full" initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE_OUT }}>
            <SmartImg src={I.image.src} alt={I.image.alt} className="h-full w-full" position="center" />
          </motion.div>
        </div>

        {/* console */}
        <motion.div
          className="mt-[5vh] grid overflow-hidden rounded-[22px] border border-white/10 bg-[#12141b] lg:grid-cols-[0.8fr_1.4fr]"
          initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 'some' }} transition={{ duration: 1, ease: EASE_OUT }}
          onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}
        >
          <ul className="flex flex-col divide-y divide-white/10 border-b border-white/10 lg:border-b-0 lg:border-r">
            {CAPABILITIES.map((c, i) => (
              <li key={c.name} className="flex-1">
                <button type="button" onClick={() => setA(i)} onPointerEnter={() => setA(i)} className="group relative flex h-full w-full items-center gap-4 overflow-hidden px-5 py-[clamp(10px,1.3vw,18px)] text-left">
                  {a === i && <motion.span layoutId="capBg" className="absolute inset-0 bg-[#0b62fe]/15" transition={{ duration: 0.4, ease: EASE_OUT }} />}
                  <span className={`relative font-mono text-[12px] ${a === i ? 'text-[#6fa0ff]' : 'text-white/35'}`}>0{i + 1}</span>
                  <span className="relative flex-1">
                    <span className={`block text-[clamp(14px,1.1vw,18px)] font-bold transition-colors ${a === i ? 'text-white' : 'text-white/60 group-hover:text-white'}`}>{c.name}</span>
                    <span className="mt-0.5 block text-[11px] uppercase tracking-[0.14em] text-white/35">{D[i].tag}</span>
                  </span>
                  <span className={`relative text-lg transition-transform ${a === i ? 'translate-x-0 text-[#6fa0ff]' : '-translate-x-2 text-transparent'}`}>→</span>
                  {a === i && !hold && inView && (
                    <motion.span key={`p${a}`} className="absolute bottom-0 left-0 h-[2px] bg-[#4c8dff]" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: SLIDE_MS / 1000, ease: 'linear' }} />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="p-4 md:p-6">
            <div className="relative aspect-[16/8.5] overflow-hidden max-md:aspect-[8/5] rounded-[14px] border border-white/10 bg-[#0a0b10]">
              <span className="absolute left-3 top-3 z-10 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-white/60">
                <motion.span className="h-2 w-2 rounded-full bg-red-500" animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 1.2, repeat: Infinity }} /> REC · {d.tag}
              </span>
              <AnimatePresence mode="wait">
                <motion.svg key={a} viewBox="0 0 400 250" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                  <Scene />
                </motion.svg>
              </AnimatePresence>
            </div>

            <p className="mt-2 flex items-center gap-2 text-[12px] text-[#6fa0ff]"><span className="font-mono">▶</span><AnimatePresence mode="wait"><motion.span key={a} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>{CAPTIONS[a]}</motion.span></AnimatePresence></p>
            <AnimatePresence mode="wait">
              <motion.div key={a} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: EASE_OUT }} className="mt-3 grid gap-5 md:grid-cols-[1.3fr_0.7fr]">
                <div>
                  <p className="text-[clamp(13px,1vw,16px)] leading-[1.45] text-white/80">{CAPABILITIES[a].text}</p>
                  <ul className="mt-3 space-y-1.5">
                    {d.points.map((p, i) => (
                      <motion.li key={p} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.08 }} className="flex items-center gap-2.5 text-[14px] text-white/65">
                        <span className="grid h-5 w-5 place-items-center rounded-full bg-[#0b62fe] text-[11px] text-white">✓</span>{p}
                      </motion.li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col justify-between gap-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">Tools</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">{d.tools.map((t) => <span key={t} className="rounded-full border border-white/15 px-3 py-1 text-[12px] text-white/75">{t}</span>)}</div>
                  </div>
                  <div className="rounded-xl bg-[#0b62fe]/15 px-4 py-2.5">
                    <p className="text-[clamp(24px,2vw,34px)] font-extrabold leading-none text-[#6fa0ff]">{d.stat.n}</p>
                    <p className="mt-1 text-[12px] text-white/55">{d.stat.l}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
    </div>
  )
}
