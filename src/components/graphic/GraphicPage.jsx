import { useLayoutEffect } from 'react'
import { uiux } from '../../data/graphic'
import CollabCursor from '../cursor/CollabCursor'
import RailLabels from '../page/RailLabels'
import ScrollProgress from '../page/ScrollProgress'
import Hero from './Hero'
import Morph from './Morph'
import Pillars from './Pillars'
import StrategyTabs from './StrategyTabs'

/*
 * Graphic Design page. Keep the whole page in the collaborator cursor zone so it
 * stays active while scrolling through the collage, pillars and tabs as well.
 * All text / images / cursor settings: src/data/graphic.js
 */
export default function UiUxPage({ card, handoff }) {
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [card.slug])

  return (
    <main className="relative bg-white text-black" style={{ overflowX: 'clip' }}>
      <ScrollProgress />
      <RailLabels title={card.title} />

      <div data-collab-zone>
        <Hero title={card.title} handoff={handoff} />
        <Morph />
        <Pillars />
        <StrategyTabs />
      </div>

      <CollabCursor {...uiux.cursor} labelDark={uiux.cursor.labelDark} labelLight={uiux.cursor.labelLight} />
    </main>
  )
}
