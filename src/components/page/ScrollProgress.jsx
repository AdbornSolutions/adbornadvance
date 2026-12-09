import { motion, useScroll } from 'framer-motion'

/** Thin blue progress line on the very left edge of the screen. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return <motion.div className="fixed left-0 top-0 z-[45] h-screen w-[3px] origin-top bg-brand" style={{ scaleY: scrollYProgress }} />
}
