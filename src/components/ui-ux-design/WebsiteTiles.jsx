
import { useMemo, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SHOWCASE_COLUMNS } from '../../data/uiuxContent'
import { useViewport } from '../../hooks/useViewport'
import { isMobile } from '../../lib/layout'
import { useCycle } from './useCycle'
import Guides, { GUIDE_LIGHT } from './Guides'
import Pill from './Pill'
import SectionHead from './SectionHead'
import SmartImg from './SmartImg'

// Arrange the 12 actual showcase images into 3 vertical columns.
function getShowcaseColumns() {
  const all = SHOWCASE_COLUMNS.flat()

  return [
    all.filter((_, index) => index % 3 === 0),
    all.filter((_, index) => index % 3 === 1),
    all.filter((_, index) => index % 3 === 2),
  ]
}

const COLUMNS = getShowcaseColumns()

function ShowcaseColumn({ items, index, mobile }) {
  const ref = useRef(null)

  const [activeIndex] = useCycle(
    ref,
    items.length,
    3000,
    true,
    index
  )

  const current = items[activeIndex]

  return (
    <figure ref={ref} className="min-w-0">
      <div
        className={`relative overflow-hidden bg-[#f5f3f0] ${
          mobile ? 'aspect-[0.62]' : 'aspect-[0.64]'
        }`}
      >
        <Pill>
          {`Showcase ${String(activeIndex + 1).padStart(2, '0')}`}
        </Pill>

        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={current.src}
            className="absolute inset-0"
            initial={{ y: '100%', opacity: 0.7 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0.7 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <SmartImg
              src={current.src}
              alt={current.alt}
              fit="cover"
              position="top"
              className="h-full w-full"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <figcaption className="flex h-9 items-center text-[12px] font-medium text-[#4b8df0] md:h-[2.4vw] md:text-[clamp(9px,0.78vw,13px)]">
        {current.alt}
      </figcaption>
    </figure>
  )
}

export default function WebsiteTiles() {
  const { w } = useViewport()
  const mobile = isMobile(w)

  const columns = useMemo(() => COLUMNS, [])

  return (
    <section className="relative z-10 overflow-hidden bg-white">
      <Guides />

      <SectionHead
        title="UI/UX Showcase"
        text="Explore our visual work, website experiences and creative digital designs."
        minH="33vh"
        padTop="10vh"
      />

      <div
        className="relative mx-[9vw] grid grid-cols-3 gap-[1.3vw] border-b pb-[5vw] max-md:ml-[calc(48px+5vw)] max-md:mr-5 max-md:grid-cols-2 max-md:gap-3 max-md:pb-10"
        style={{ borderColor: GUIDE_LIGHT }}
      >
        {columns.map((items, index) => (
          <ShowcaseColumn
            key={index}
            items={items}
            index={index}
            mobile={mobile}
          />
        ))}
      </div>
    </section>
  )
}
