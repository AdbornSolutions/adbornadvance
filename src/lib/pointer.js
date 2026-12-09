// Remembers the last pointer position globally, so the custom cursor can appear exactly where the
// mouse was when a page opens (e.g. right after clicking a card).
export const pointer = { x: -100, y: -100, seen: false }

if (typeof window !== 'undefined') {
  window.addEventListener(
    'pointermove',
    (e) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.seen = true
    },
    { passive: true },
  )
}
