import { useLayoutEffect } from 'react'
import RailLabels from '../page/RailLabels'
import ScrollProgress from '../page/ScrollProgress'
import Clients from './Clients'
import Hero from './Hero'
import Pillars from './Pillars'
import Statement from './Statement'

/*
 * Meta Ads page (reference: the brand-site "Voice & Tone" page).
 *   Hero (self-rewriting cards) → Statement (scroll words + icons) → Pillars (pinned highlight) → Clients (dark tabs + annotated dashboards)
 * All text / numbers / screenshot paths: src/data/metaAdsContent.js
 */
export default function MetaAdsPage({ card, handoff }) {
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [card.slug])

  return (
    <main className="relative bg-white text-ink" style={{ overflowX: 'clip' }}>
      <ScrollProgress />
      <RailLabels title={card.title} />
      <Hero title={card.title} handoff={handoff} />
      <Statement />
      <Pillars />
      <Clients />
    </main>
  )
}
