/* Thin vertical hairlines (rail + content column edges) behind every section. */
export const GUIDE_LIGHT = '#d6e4fb'
export const GUIDE_DARK = 'rgba(86,118,255,0.38)'

export default function Guides({ dark = false, panel = true }) {
  const c = dark ? GUIDE_DARK : GUIDE_LIGHT
  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
      <span className="absolute inset-y-0 left-[50px] w-px max-md:left-[44px]" style={{ background: c }} />
      <span className="absolute inset-y-0 left-[9.2vw] w-px max-md:hidden" style={{ background: c }} />
      {panel && <span className="absolute inset-y-0 left-[37.3vw] w-px max-md:hidden" style={{ background: c }} />}
      <span className="absolute inset-y-0 left-[91vw] w-px max-md:hidden" style={{ background: c }} />
    </div>
  )
}
