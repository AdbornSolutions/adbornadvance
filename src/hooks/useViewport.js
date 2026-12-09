import { useEffect, useState } from 'react'

const read = () => ({ w: window.innerWidth, h: window.innerHeight })

export function useViewport() {
  const [v, setV] = useState(read)
  useEffect(() => {
    const on = () => setV(read())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return v
}
