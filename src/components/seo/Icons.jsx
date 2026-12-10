/* Line icons for the four service steps. Keys match `icon` in src/data/seoContent.js */
const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }

const ICONS = {
  search: (
    <>
      <circle cx="26" cy="26" r="15" {...P} />
      <path d="M37 37l15 15" {...P} />
      <path d="M19 26h14M26 19v14" {...P} />
    </>
  ),
  doc: (
    <>
      <path d="M16 8h22l12 12v36H16z" {...P} />
      <path d="M38 8v12h12M23 30h20M23 38h20M23 46h12" {...P} />
    </>
  ),
  code: (
    <>
      <rect x="6" y="12" width="52" height="40" rx="3" {...P} />
      <path d="M26 24l-8 8 8 8M38 24l8 8-8 8M34 22l-4 20" {...P} />
    </>
  ),
  pin: (
    <>
      <path d="M32 58S14 40 14 26a18 18 0 0136 0c0 14-18 32-18 32z" {...P} />
      <circle cx="32" cy="26" r="6.5" {...P} />
    </>
  ),
}

export default function ServiceIcon({ name, className = '' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      {ICONS[name] ?? ICONS.search}
    </svg>
  )
}
