// Single source of truth for the colours used by the animation (intro, panel, tiles).
// main.jsx pushes these into CSS variables, so Tailwind classes (bg-brand, bg-ink ...) follow automatically.
export const theme = {
  brand: '#0b62fe',      // intro headline, blue panel, menu tile
  brandSoft: '#e3ecff',  // pale blue the panel starts from
  ink: '#1b1819',        // hover black + service-page background
  line: '#e9ecf4',       // faint hairlines on the white intro page
}
