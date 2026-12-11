import { useLayoutEffect } from 'react'
import RailLabels from '../page/RailLabels'
import ScrollProgress from '../page/ScrollProgress'
import Hero from './Hero'
import Faq from './Faq'
import Process from './Process'
import Reviews from './Reviews'
import Services from './Services'

/*
 * About page (reference: the black "play with the headline" page).
 *   Hero (letters break loose when you click the sticker) → Services (giant headline + 6 service cards) → … next sections will be added one by one.
 * Text: src/data/aboutContent.js
 */
export default function AboutPage({ card, handoff }) {
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [card.slug])

  return (
    <main className="relative bg-black text-white" style={{ overflowX: 'clip' }}>
      <ScrollProgress />
      <RailLabels title={card.title} />
      <Hero handoff={handoff} />
      <Services />
      <Process />
      <Faq />
      <Reviews />
    </main>
  )
}
