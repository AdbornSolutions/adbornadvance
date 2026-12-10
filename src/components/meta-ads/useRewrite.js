import { useEffect, useState } from 'react'

/*
 * Cycles through `texts` like the reference "Generate options" button:
 *   idle → press (button turns blue) → dots (loading bubble) → type (new text types in) → idle …
 * returns { text, phase }.  `offset` delays the first run so two cards don't change together.
 */
export function useRewrite(texts, { every = 5200, offset = 2600, speed = 28 } = {}) {
  const [i, setI] = useState(0)
  const [phase, setPhase] = useState('idle')
  const [n, setN] = useState(texts[0].length)

  useEffect(() => {
    let alive = true
    const timers = []
    const at = (ms, fn) => timers.push(setTimeout(() => alive && fn(), ms))
    let idx = 0
    const run = () => {
      idx = (idx + 1) % texts.length
      setPhase('press')
      at(450, () => {
        setPhase('dots')
        setN(0)
      })
      at(1700, () => {
        setI(idx)
        setPhase('type')
        const len = texts[idx].length
        for (let k = 1; k <= len; k++) at(k * speed, () => setN(k))
        at(len * speed + 80, () => setPhase('idle'))
      })
      at(every, run)
    }
    at(offset, run)
    return () => {
      alive = false
      timers.forEach(clearTimeout)
    }
  }, [texts, every, offset, speed])

  return { text: texts[i].slice(0, n), phase, typing: phase === 'dots' || phase === 'type' }
}
