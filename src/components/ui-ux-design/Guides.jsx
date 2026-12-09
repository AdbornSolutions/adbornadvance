/* Thin vertical hairlines (rail / content column edges) that sit behind every section. */
export const GUIDE_LIGHT = '#dbe6fb'
export const GUIDE_DARK = 'rgba(86,118,255,0.38)'

export default function Guides({ dark = false }) {
  const c = dark ? GUIDE_DARK : GUIDE_LIGHT
  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
      <span className="absolute inset-y-0 left-[64px] w-px max-md:left-[48px]" style={{ background: c }} />
      <span className="absolute inset-y-0 left-[9vw] w-px max-md:hidden" style={{ background: c }} />
      <span className="absolute inset-y-0 left-[90.9vw] w-px max-md:hidden" style={{ background: c }} />
    </div>
  )
}
