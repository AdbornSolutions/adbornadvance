import { Link } from 'react-router-dom'
import { siteConfig } from '../../data/siteConfig'

/** Vertical labels on the left rail (page title on top, Home route at the bottom). */
export default function RailLabels({ title }) {
  return (
    <>
      <span className="fixed left-[18px] top-4 z-20 text-[12px] font-medium tracking-wide text-white mix-blend-difference [writing-mode:vertical-rl]">{title}</span>
      <Link
        to="/"
        aria-label="Go to home page"
        className="fixed bottom-7 left-[13px] z-20 flex items-center gap-2 text-[14px] font-semibold tracking-wide text-brand [writing-mode:vertical-rl] [transform:rotate(180deg)]"
      >
        <span>{siteConfig.railInfoLabel}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="rotate-90">
          <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </>
  )
}
