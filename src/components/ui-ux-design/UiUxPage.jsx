import { useLayoutEffect } from 'react'
import RailLabels from '../page/RailLabels'
import ScrollProgress from '../page/ScrollProgress'
import Explore from './Explore'
import FeatureTiles from './FeatureTiles'
import Hero from './Hero'
import Reveal from './Reveal'
import ToolTiles from './ToolTiles'
import WebsiteTiles from './WebsiteTiles'
import WorkStrip from './WorkStrip'

/*
 * UI/UX Design page.
 *   Hero (draggable cards) → Reveal (pinned statement + photo wipe) → Websites (tiles swap) → Core Features
 *   → Tools → Work in detail → Explore (dark tabs).
 * All text / images: src/data/uiuxContent.js · section wiring: ./content.js
 */
export default function UiUxPage({ card, handoff }) {
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [card.slug])

  return (
    <main className="relative bg-white text-ink" style={{ overflowX: 'clip' }}>
      <ScrollProgress />
      <RailLabels title={card.title} />
      <Hero title={card.title} handoff={handoff} />
      <Reveal />
      <WebsiteTiles />
      <FeatureTiles />
      <ToolTiles />
      <WorkStrip />
      <Explore />
    </main>
  )
}
