import { Link } from 'react-router-dom'

const SOCIAL_LINKS = [
  { name: 'LinkedIn', href: 'https://in.linkedin.com/company/adbornsolutions' },
  { name: 'Instagram', href: 'https://www.instagram.com/adbornsolutions/?hl=en' },
  { name: 'Facebook', href: 'https://www.facebook.com/AdBornSolutions' },
  { name: 'X', href: 'https://x.com/AdbornSolutions' },
]

export default function SiteFooter({ pages = [] }) {
  return (
    <footer data-collab-zone className="relative overflow-hidden bg-[#111111] text-[#f0eee9]">
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <span className="absolute inset-y-0 left-[64px] w-px bg-[#5676ff]/25 max-md:left-[44px]" />
        <span className="absolute inset-y-0 left-[16.4vw] w-px bg-[#5676ff]/20 max-md:left-[50vw]" />
        <span className="absolute inset-y-0 left-[84.4vw] w-px bg-[#5676ff]/20 max-md:left-[92vw]" />
        <span className="absolute left-[64px] right-0 top-0 h-px bg-[#5676ff]/25 max-md:left-[44px]" />
        <span className="absolute bottom-0 left-[64px] right-0 h-px bg-[#5676ff]/20 max-md:left-[44px]" />
      </div>
      <div className="relative z-10 mx-auto max-w-[1700px] pb-5 pl-[calc(64px+3vw)] pr-[3vw] pt-8 max-md:pl-[calc(44px+4vw)] max-md:pr-[5vw] md:pt-10">
        <div className="grid grid-cols-1 gap-9 border-t border-white/20 pt-7 sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_0.8fr] lg:gap-10">
          <nav aria-label="Site navigation">
            <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-white/50">Site</h2>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <Link className="footer-link" to="/">Home</Link>
              {pages.map((page) => (
                <Link className="footer-link" key={page.slug} to={`/${page.slug}`}>{page.title}</Link>
              ))}
            </div>
          </nav>

          <nav aria-label="Social links">
            <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-white/50">Social</h2>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {SOCIAL_LINKS.map((item) => (
                <a className="footer-link" key={item.name} href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.name}<span className="ml-1 text-white/45" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </nav>

          <div className="sm:col-span-2 lg:col-span-1 lg:text-right">
            <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-white/50">Copyright</h2>
            <p className="max-w-sm font-mono text-xs leading-relaxed text-white/60 lg:ml-auto">
              Copyright © 2026 AdBorn Solutions. All Rights Reserved.
            </p>
          </div>
        </div>

        <div className="footer-wordmark mt-12 select-none overflow-hidden" aria-label="AdBorn Solutions">
          <p
            aria-hidden="true"
            className="footer-wordmark-text whitespace-nowrap text-[27vw] font-bold leading-[0.72] tracking-[-0.09em] text-transparent sm:text-[24vw]"
            style={{
              backgroundImage: 'linear-gradient(105deg, #5b2cff 0%, #fa4b43 32%, transparent 47%, transparent 53%, #c7a8ec 68%, #4de0ee 84%, #0b62fe 100%)',
              backgroundSize: '200% 100%',
              backgroundPosition: '0% 50%',
              WebkitBackgroundClip: 'text',
              WebkitTextStroke: '1px rgba(240,238,233,0.62)',
            }}
          >
            AdBorn
          </p>
        </div>
      </div>
      <style>{`.footer-link{font-size:clamp(13px,1vw,16px);font-weight:600;line-height:1.4;color:#f0eee9;text-decoration:none;transition:color .2s ease}.footer-link:hover,.footer-link:focus-visible{color:#b8ee22}.footer-wordmark-text{transition:background-position 900ms cubic-bezier(.22,1,.36,1),-webkit-text-stroke-color 500ms ease}.footer-wordmark:hover .footer-wordmark-text,.footer-wordmark:focus-within .footer-wordmark-text{background-position:100% 50%!important;-webkit-text-stroke-color:rgba(255,255,255,.9)!important}`}</style>
    </footer>
  )
}
