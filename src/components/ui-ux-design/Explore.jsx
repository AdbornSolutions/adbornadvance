
import { useMemo } from 'react'
import Guides from './Guides'

const showcaseImages = Array.from({ length: 12 }, (_, index) => ({
  src: `/uiux/showcase/${String(index + 1).padStart(2, '0')}.webp`,
  title: `PROJECT ${String(index + 1).padStart(2, '0')}`,
  number: String(index + 1).padStart(2, '0'),
}))

const columnsConfig = [
  { duration: 34, direction: 'up' },
  { duration: 42, direction: 'down' },
  { duration: 38, direction: 'up' },
]

const imageHeights = [
  'h-[155px] md:h-[205px]',
  'h-[190px] md:h-[255px]',
  'h-[145px] md:h-[190px]',
  'h-[175px] md:h-[235px]',
]

function ArchiveCard({ item, index }) {
  return (
    <div className="group mb-1 w-full max-w-[250px] shrink-0 overflow-hidden border border-[#e8dfca]/35 bg-[#e8dfca] p-[3px] shadow-[3px_4px_0_rgba(255,255,255,0.04)] md:mb-2">
      <div
        className="relative w-full overflow-hidden bg-[#e8dfca]"
        style={{ aspectRatio: '319 / 721' }}
      >
        <img
          src={item.src}
          alt={item.title}
          loading="lazy"
          draggable="false"
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex items-center justify-between gap-2 px-1 pb-1 pt-1.5 text-[#24211d]">
        <span className="text-[8px] font-bold tracking-[0.12em] md:text-[9px]">
          {item.title}
        </span>
        <span className="font-mono text-[9px] text-[#315fcb]">
          {item.number}
        </span>
      </div>
    </div>
  )
}

function MarqueeColumn({ items, config, index }) {
  return (
    <div className="archive-column relative h-full overflow-hidden">
      <div
        className={`archive-track flex w-full flex-col items-center ${
          config.direction === 'up'
            ? 'archive-up'
            : 'archive-down'
        }`}
        style={{ animationDuration: `${config.duration}s` }}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex w-full shrink-0 flex-col items-center"
          >
            {items.map((item, itemIndex) => (
              <ArchiveCard
                key={`${index}-${copy}-${item.number}`}
                item={item}
                index={itemIndex}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Explore() {
  const columns = useMemo(
    () => [
      showcaseImages.filter((_, index) => index % 3 === 0),
      showcaseImages.filter((_, index) => index % 3 === 1),
      showcaseImages.filter((_, index) => index % 3 === 2),
    ],
    []
  )

  return (
    <div className="relative z-10 bg-[#111]">
    <section
      data-cursor-theme="dark"
      className="relative z-10 overflow-hidden rounded-b-[64px] bg-black text-white max-md:rounded-b-[40px]"
    >
      <Guides dark />

      {/* Heading */}
      <div className="relative z-10 mx-[calc(48px+5vw)] pt-14 md:mx-[12vw] md:pt-16">
        <div className="flex items-center justify-between border-b border-white/20 pb-3">
          <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#91aaff] md:text-[10px]">
            ADBORN / UI-UX DESIGN
          </span>
          <span className="font-mono text-[9px] text-white/40">
            VOL. 01 — 2026
          </span>
        </div>

        <div className="flex items-end justify-between gap-4 py-6 md:py-7">
          <div>
            <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.25em] text-[#d99a72]">
              A collection of digital experiences
            </p>

            <h2
              className="font-black uppercase leading-[0.88] tracking-[-0.065em]"
              style={{ fontSize: 'clamp(38px, 6.5vw, 88px)' }}
            >
              THE DESIGN
              <br />
              ARCHIVE<span className="text-[#628aff]">.</span>
            </h2>
          </div>

          <p className="hidden max-w-[170px] pb-1 text-right font-mono text-[9px] leading-relaxed text-white/45 md:block">
            TWELVE PROJECTS.
            <br />
            THREE MOVING COLUMNS.
            <br />
            ONE CREATIVE WORLD.
          </p>
        </div>
      </div>

      {/* Vertical marquee */}
      <div className="relative z-10 mx-[calc(48px+5vw)] mb-8 md:mx-[12vw]">
        <div className="mb-3 flex items-center justify-between border-y border-white/20 py-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#91aaff]">
            Selected works / 01—12
          </span>
          <span className="font-mono text-[9px] text-white/40">
            VERTICAL IMAGE ARCHIVE
          </span>
        </div>

        <div className="relative h-[460px] overflow-hidden border-y border-white/20 bg-black px-0 py-2 sm:h-[510px] md:h-[570px] md:px-1 md:py-3">
          {/* Top and bottom fades */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-12 bg-gradient-to-b from-black to-transparent md:h-20" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-12 bg-gradient-to-t from-black to-transparent md:h-20" />

          <div className="grid h-full grid-cols-2 gap-1 md:grid-cols-3 md:gap-2">
            {columns.map((items, index) => (
              <div
                key={index}
                className={index === 2 ? 'hidden md:block' : 'block'}
              >
                <MarqueeColumn
                  items={items}
                  config={columnsConfig[index]}
                  index={index}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-b border-white/20 py-3">
          <span className="font-mono text-[8px] uppercase tracking-[0.17em] text-white/45 md:text-[9px]">
            12 ORIGINAL WEBSITE DESIGNS
          </span>
          <span className="font-mono text-[8px] uppercase tracking-[0.17em] text-[#91aaff] md:text-[9px]">
            ADBORN CREATIVE STUDIO
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="mx-[calc(48px+5vw)] flex items-center justify-between pb-6 md:mx-[12vw]">
        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/65">
          END OF ARCHIVE
        </span>
        <span className="font-mono text-[9px] text-white/35">
          © ADBORN
        </span>
      </div>

      <style>{`
        .archive-track {
          will-change: transform;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        .archive-up {
          animation-name: archiveScrollUp;
        }

        .archive-down {
          animation-name: archiveScrollDown;
        }

        .archive-column:hover .archive-track {
          animation-play-state: paused;
        }

        @keyframes archiveScrollUp {
          from { transform: translateY(0); }
          to { transform: translateY(-50%); }
        }

        @keyframes archiveScrollDown {
          from { transform: translateY(-50%); }
          to { transform: translateY(0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .archive-track {
            animation: none !important;
          }
        }
      `}</style>
    </section>
    </div>
  )
}
