import { motion } from 'framer-motion'

const PILLAR_IMAGES = [
  { src: '/images/graphic-design/collage/dog.jpg', alt: 'Graphic design product artwork' },
  { src: '/images/graphic-design/collage/bts-film.jpg', alt: 'Creative production artwork' },
  { src: '/images/graphic-design/collage/finance-sheet.png', alt: 'Graphic design campaign artwork' },
  { src: '/images/graphic-design/collage/interior.jpg', alt: 'Visual design project artwork' },
]

export default function PillarArt({ index }) {
  const image = PILLAR_IMAGES[index] || PILLAR_IMAGES[0]

  return (
    <motion.img
      key={image.src}
      src={image.src}
      alt={image.alt}
      loading="lazy"
      draggable={false}
      className="h-[88%] w-[88%] object-contain"
      initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.55, ease: [0.34, 1.4, 0.64, 1] }}
    />
  )
}
