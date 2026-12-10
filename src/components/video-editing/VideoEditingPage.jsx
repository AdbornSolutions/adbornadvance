import { useLayoutEffect } from 'react'
import RailLabels from '../page/RailLabels'
import ScrollProgress from '../page/ScrollProgress'
import Capabilities from './Capabilities'
import Hero from './Hero'
import Showreel from './Showreel'
import Timeline from './Timeline'
// import Work from './Work'

/*
 * Video Editing page (reference: the brand-site "Motion" page).
 *   Hero (bezier curve, plane, reel card) → Timeline (typing + clips) → Work grid → Capabilities (wave) → Showreel (fan of clips)
 * All text / videos: src/data/videoEditingContent.js · how many videos: ./content.js
 */
export default function VideoEditingPage({ card, handoff }) {
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [card.slug])

  return (
    <main className="relative bg-white text-ink" style={{ overflowX: 'clip' }}>
      <ScrollProgress />
      <RailLabels title={card.title} />
      <Hero title={card.title} handoff={handoff} />
      <Timeline />
       <Showreel />
      {/* <Work /> */}
      <Capabilities />
     
    </main>
  )
}
