// ─────────────────────────────────────────────────────────────────────────────
// LOGO  →  yahan apne Adborn logo ka SVG path paste karo.
// Intro mein logo "line se draw" hota hai, isliye image (png/jpg) nahi, SVG path chahiye.
//   viewBox : logo SVG ka viewBox
//   paths   : har path ka `d` (closed shapes; holes ke liye ek hi d mein evenodd use hota hai)
// Abhi ek PLACEHOLDER mark laga hai.
// ─────────────────────────────────────────────────────────────────────────────
export const logo = {
  viewBox: '0 0 100 100',
  paths: ['M50 8 L94 90 H6 Z M50 50 L66 78 H34 Z'],
}
