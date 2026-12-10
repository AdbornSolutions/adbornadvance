import { useLayoutEffect } from 'react'
import RailLabels from '../page/RailLabels'
import ScrollProgress from '../page/ScrollProgress'
import Cta from './Cta'
import Hero from './Hero'
import Projects from './Projects'
import Services from './Services'
import Statement from './Statement'
import Tools from './Tools'

/*
 * SEO page (reference: the brand-site "Logo" page).
 *   Hero (diamond network) → Statement → Services (pinned, swaps per service) → Projects (dark, pager) → Tools (wave) → CTA
 * All text / images: src/data/seoContent.js · small labels: ./content.js
 */
export default function SeoPage({ card, handoff }) {
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [card.slug])

  return (
    <main className="relative bg-white text-ink" style={{ overflowX: 'clip' }}>
      <ScrollProgress />
      <RailLabels title={card.title} />
      <Hero title={card.title} handoff={handoff} />
      <Statement />
      <Services />
      <Projects />
      <Tools />
      <Cta />
    </main>
  )
}
