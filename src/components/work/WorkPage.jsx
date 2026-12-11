import { useLayoutEffect } from 'react'
import RailLabels from '../page/RailLabels'
import ScrollProgress from '../page/ScrollProgress'
import OurWork from './OurWork'
import Hero from './Hero'
import Showcase from './Showcase'
import Statement from './Statement'

/*
 * Work page (reference: the brand-site "Color" page).
 *   Hero (colour chips re-colour the page) → Statement (outline text fills, background changes colour)
 *   → Our Work (pinned wheel of website links + doodle) → Showcase (3 coloured, clickable cells)
 * All websites / links / text: src/data/workContent.js
 */
export default function WorkPage({ card, handoff }) {
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [card.slug])

  return (
    <main className="relative bg-white text-ink" style={{ overflowX: 'clip' }}>
      <ScrollProgress />
      <RailLabels title={card.title} />
      <Hero title={card.title} handoff={handoff} />
      <Statement />
      <OurWork />
      <Showcase />
    </main>
  )
}
