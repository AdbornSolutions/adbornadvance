import { useEffect, useState } from 'react'
import { useInView } from 'framer-motion'

/** index that advances every `ms` while `ref` is on screen (and `play` is true). */
export function useCycle(ref, length, ms = 3200, play = true, startAt = 0) {
  const [i, setI] = useState(startAt)
  const inView = useInView(ref, { margin: '-10% 0px -10% 0px' })
  useEffect(() => {
    if (!inView || !play || length < 2) return
    const t = setInterval(() => setI((v) => (v + 1) % length), ms)
    return () => clearInterval(t)
  }, [inView, play, length, ms])
  return [i, setI]
}
