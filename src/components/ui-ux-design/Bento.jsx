import Guides, { GUIDE_LIGHT } from './Guides'
import SectionHead from './SectionHead'
import Slot from './Slot'

/* Header + one big tile on the left (2 columns) and two stacked tiles on the right. Used twice on the page. */
export default function Bento({ title, text, minH, padTop, big, bigInset = 'fill', right }) {
  return (
    <section className="relative z-10 bg-white">
      <Guides />
      <SectionHead title={title} text={text} minH={minH} padTop={padTop} />
      <div className="relative border-b" style={{ borderColor: GUIDE_LIGHT }}>
        <div className="mx-[9vw] grid grid-cols-3 gap-x-[1.8vw] max-md:mx-[calc(48px+5vw)] max-md:block max-md:space-y-4 max-md:py-4">
          <div className="col-span-2">
            <Slot items={big} area="h-[37.4vw]" inset={bigInset} />
          </div>
          <div className="space-y-[0.9vw] max-md:space-y-4">
            {right.map((items, k) => (
              <Slot key={k} items={items} area="h-[17vw]" offset={k} ms={3800 + k * 500} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
