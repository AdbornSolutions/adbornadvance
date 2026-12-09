import { motion } from 'framer-motion'

/* Hand-drawn white line art for the dark hero: a browser window on a wall, tote bag, sticky notes, pencil + palette.
   (Original drawing – replace or edit the paths freely.) Strokes draw themselves in on load. */
const INK = '#f6f2ea'
const draw = (i, d = 0.9) => ({
  initial: { pathLength: 0 },
  animate: { pathLength: 1 },
  transition: { delay: 0.9 + i * 0.07, duration: d, ease: [0.65, 0, 0.35, 1] },
})
const fade = (i) => ({ initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 1.6 + i * 0.12, duration: 0.7 } })

export default function Doodle() {
  return (
    <svg viewBox="0 0 230 290" className="h-full w-full overflow-visible" fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {/* hanging rail + tote bag */}
      <motion.path d="M6 52 H78" {...draw(0)} />
      <motion.path d="M14 52 v9 M26 52 v9 M38 52 v9 M50 52 v9 M62 52 v9" {...draw(1, 0.5)} />
      <motion.path d="M30 61 C 24 84, 22 108, 28 132 L 52 132 C 54 108, 52 84, 46 61" {...draw(2)} />
      <motion.path d="M32 61 C 34 44, 44 44, 44 61" {...draw(3, 0.5)} />
      <motion.path d="M10 61 C 6 88, 8 118, 16 150 C 24 156, 30 150, 28 140" {...draw(4)} />

      {/* browser window */}
      <motion.rect x="92" y="14" width="124" height="150" rx="7" {...draw(1, 1.1)} />
      <motion.path d="M92 36 H216" {...draw(3, 0.6)} />
      <motion.circle cx="104" cy="25" r="2.6" {...draw(4, 0.4)} />
      <motion.circle cx="115" cy="25" r="2.6" {...draw(5, 0.4)} />
      <motion.circle cx="126" cy="25" r="2.6" {...draw(6, 0.4)} />
      <motion.rect x="104" y="46" width="100" height="46" rx="3" {...draw(5, 0.8)} />
      <motion.path d="M104 82 L124 66 L140 78 L158 60 L204 90" {...draw(7, 0.8)} />
      <motion.path d="M104 104 H178 M104 114 H196 M104 124 H160" {...draw(8, 0.7)} />
      <motion.rect x="104" y="136" width="42" height="15" rx="7.5" {...draw(9, 0.6)} />
      <motion.rect x="154" y="136" width="50" height="15" rx="3" {...draw(10, 0.6)} />

      {/* tan palette blob + brush */}
      <motion.path d="M84 214 C 66 196, 94 178, 122 190 C 150 200, 158 232, 132 252 C 112 266, 84 262, 78 244 C 74 230, 90 226, 84 214 Z" fill="#c9a56b" stroke="none" {...fade(0)} />
      <motion.path d="M84 214 C 66 196, 94 178, 122 190 C 150 200, 158 232, 132 252 C 112 266, 84 262, 78 244 C 74 230, 90 226, 84 214 Z" {...draw(8, 1.2)} />
      <motion.circle cx="104" cy="214" r="4" {...draw(11, 0.4)} />
      <motion.circle cx="124" cy="226" r="4" {...draw(12, 0.4)} />
      <motion.path d="M170 176 L 206 236" {...draw(10, 0.7)} />
      <motion.path d="M166 170 L 176 182 L 172 190 L 162 178 Z" {...draw(11, 0.5)} />

      {/* pink sticky notes */}
      <motion.g {...fade(1)}>
        <rect x="8" y="196" width="26" height="22" fill="#f4849c" stroke="none" transform="rotate(-14 21 207)" />
        <rect x="44" y="236" width="24" height="20" fill="#f4849c" stroke="none" transform="rotate(18 56 246)" />
        <rect x="176" y="248" width="26" height="22" fill="#f4849c" stroke="none" transform="rotate(-8 189 259)" />
      </motion.g>
      <motion.path d="M10 212 L 30 200 M 48 244 L 64 250 M 180 262 L 198 256" {...draw(13, 0.5)} />
    </svg>
  )
}
