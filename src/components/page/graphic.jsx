import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  FEATURES,
  FEATURES_SECTION,
  INCLUDED,
  INCLUDED_SECTION,
  SHOWCASE_COLUMNS,
  TOOLS,
  TOOLS_INTRO,
  UIUX_CTA,
  UIUX_HERO,
  WEBSITES,
  WEBSITES_SECTION,
  WORK_DETAIL_SECTION,
} from '../../data/graphic'
import { siteConfig } from '../../data/siteConfig'
import { EASE_OUT } from '../../lib/layout'
import UiUxHero from '../graphic/UiUxHero'

const ease = EASE_OUT

const iconPaths = {
  responsive: <><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 18h6"/></>,
  header: <><path d="M3 5h18v14H3z"/><path d="M3 9h18M7 7h.01M10 7h.01"/></>,
  offcanvas: <><path d="M4 4h16v16H4z"/><path d="M13 4v16M7 8h2m-2 4h2m-2 4h2"/></>,
  slider: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/></>,
  animation: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/><path d="m19 15 1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/></>,
  css: <><path d="m5 4 1 16 6 2 6-2 1-16z"/><path d="M8 8h8m-8 4h7m-7 4 6 1"/></>,
  menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
  blog: <><path d="M5 3h11l4 4v14H5z"/><path d="M15 3v5h5M8 12h8m-8 4h8"/></>,
  archive: <><path d="M4 5h16v16H4zM3 3h18v3H3z"/><path d="M9 10h6"/></>,
  popup: <><rect x="4" y="5" width="16" height="14" rx="2"/><path d="m9 14 2-2 2 2 3-4m-1-5V3h4"/></>,
  theme: <><circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18Z"/></>,
  scroll: <><rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 7v4m0 0-2-2m2 2 2-2"/></>,
  type: <><path d="M4 6V4h16v2M12 4v16m-4 0h8"/></>,
  code: <><path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14"/></>,
  particles: <><circle cx="12" cy="12" r="2"/><circle cx="5" cy="6" r="1"/><circle cx="19" cy="7" r="1"/><circle cx="6" cy="18" r="1"/><circle cx="18" cy="18" r="1"/><path d="m10 10-4-3m8 2 4-1m-8 6-3 3m7-2 3 2"/></>,
}

function Reveal({ children, className = '', delay = 0 }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : delay, ease }}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({ eyebrow, title, highlight, subtitle, centered = false }) {
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#466eaf]">{eyebrow}</p>
      <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.045em] text-[#1b1819] sm:text-4xl md:text-5xl">
        {title} <span className="text-[#607eae]">{highlight}</span>
      </h2>
      {subtitle && <p className="mt-5 max-w-2xl text-sm leading-7 text-[#525969] sm:text-base">{subtitle}</p>}
    </div>
  )
}

function ScreenshotWall() {
  const reduceMotion = useReducedMotion()
  return (
    <section aria-label="Website design showcase" className="relative overflow-hidden border-y border-[#33435f] bg-[#1b1819] py-8 sm:py-12">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(71,109,168,0.38)_1px,transparent_1px),linear-gradient(to_bottom,rgba(71,109,168,0.3)_1px,transparent_1px)] bg-[size:16.666%_25%]" />
      <div className="relative mx-auto grid h-[82vh] min-h-[520px] max-h-[860px] max-w-[1440px] grid-cols-2 gap-3 overflow-hidden px-4 sm:grid-cols-4 sm:gap-5 sm:px-8">
        {SHOWCASE_COLUMNS.map((column, columnIndex) => (
          <div key={columnIndex} className={`relative overflow-hidden border-x border-[#33435f]/70 px-1 ${columnIndex > 1 ? 'hidden sm:block' : ''}`}>
            <motion.div
              className="flex flex-col gap-3 sm:gap-5"
              animate={reduceMotion ? undefined : { y: columnIndex % 2 ? ['-50%', '0%'] : ['0%', '-50%'] }}
              transition={reduceMotion ? undefined : { duration: 30 + columnIndex * 4, repeat: Infinity, ease: 'linear' }}
            >
              {[...column, ...column].map((image, index) => (
                <img key={`${image.src}-${index}`} src={image.src} alt={image.alt} width={image.w} height={image.h} loading="eager" className={`h-auto w-full border border-white/15 object-cover shadow-[0_12px_34px_rgba(0,0,0,0.35)] ${index % 3 === 1 ? '-rotate-[1.5deg]' : 'rotate-[0.8deg]'}`} />
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  )
}

function FeatureSection() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(65,111,179,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(65,111,179,0.12)_1px,transparent_1px)] bg-[size:25%_220px]" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal><SectionHeading {...FEATURES_SECTION} centered /></Reveal>
        <div className="mt-12 grid auto-rows-[minmax(210px,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 0.06} className={feature.size === 'wide' ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2' : ''}>
              <article className="group relative flex h-full min-h-[210px] flex-col overflow-hidden border border-[#d8e1ee] bg-white/90 p-5 transition-colors duration-300 hover:bg-[#f4f7fb] sm:p-7">
                <h3 className="relative z-10 max-w-sm text-lg font-semibold leading-snug text-[#1b1819] sm:text-xl">{feature.title}</h3>
                <img src={feature.image} alt={feature.title} loading="lazy" className="mt-auto max-h-[190px] w-full object-contain object-right-bottom transition-transform duration-500 group-hover:scale-[1.03]" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function WebsiteSection({ onOpen }) {
  return (
    <section className="border-y border-[#d8e1ee] bg-[#f2f5fa] px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal><SectionHeading {...WEBSITES_SECTION} centered /></Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WEBSITES.map((website, index) => (
            <Reveal key={website.src} delay={index * 0.05}>
              <article className="overflow-hidden border border-[#d8e1ee] bg-white">
                <button type="button" onClick={() => onOpen(website)} aria-label={`View larger preview of ${website.alt}`} className="group block w-full cursor-zoom-in overflow-hidden text-left">
                  <img src={website.src} alt={website.alt} width={website.w} height={website.h} loading="lazy" className="aspect-[8/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]" />
                </button>
                <div className="flex items-center justify-between gap-3 p-4">
                  <h3 className="text-sm font-semibold text-[#1b1819]">{website.alt}</h3>
                  <a href={website.href} target="_blank" rel="noreferrer" className="shrink-0 text-xs text-[#b6c8e8] underline underline-offset-4">Visit website</a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ToolsSection() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(65,111,179,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(65,111,179,0.12)_1px,transparent_1px)] bg-[size:25%_220px]" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <div className="grid items-center gap-8 border border-[#d8e1ee] bg-white p-6 sm:p-10 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <SectionHeading {...TOOLS_INTRO} />
            </div>
            <img src={TOOLS_INTRO.image.src} alt={TOOLS_INTRO.image.alt} width={TOOLS_INTRO.image.w} height={TOOLS_INTRO.image.h} loading="lazy" className="max-h-[340px] w-full rounded-xl object-contain" />
          </div>
        </Reveal>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {TOOLS.map((tool, index) => (
            <Reveal key={tool.title} delay={index * 0.05} className={`sm:col-span-1 lg:col-span-${tool.span}`}>
              <article className="flex h-full flex-col overflow-hidden border border-[#d8e1ee] bg-white p-5">
                <h3 className="text-base font-semibold text-[#1b1819]">{tool.title}</h3>
                {tool.text && <p className="mt-2 text-sm text-white/60">{tool.text}</p>}
                <img src={tool.image} alt={tool.title} loading="lazy" style={{ aspectRatio: tool.ratio }} className="mt-5 max-h-64 w-full rounded-lg object-contain" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function IncludedSection() {
  return (
    <section className="relative overflow-hidden border-y border-[#d8e1ee] bg-[#f2f5fa] px-5 py-20 sm:px-8 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(65,111,179,0.11)_1px,transparent_1px),linear-gradient(to_bottom,rgba(65,111,179,0.11)_1px,transparent_1px)] bg-[size:20%_220px]" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal><SectionHeading {...INCLUDED_SECTION} centered /></Reveal>
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {INCLUDED.map((item, index) => (
            <Reveal key={item.icon} delay={(index % 5) * 0.04}>
              <div className="flex min-h-32 flex-col items-center justify-center gap-4 border border-[#d8e1ee] bg-white/90 p-4 text-center">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7 text-[#466eaf]">{iconPaths[item.icon]}</svg>
                <span className="text-xs font-medium leading-5 text-[#27344f] sm:text-sm">{item.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function WorkDetailSection() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(65,111,179,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(65,111,179,0.12)_1px,transparent_1px)] bg-[size:25%_220px]" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal><SectionHeading {...WORK_DETAIL_SECTION} centered /></Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {WEBSITES.slice(0, 2).map((website, index) => (
            <Reveal key={website.src} delay={index * 0.08}>
              <a href={website.href} target="_blank" rel="noreferrer" className="group block overflow-hidden border border-[#d8e1ee] bg-white">
                <img src={website.src} alt={website.alt} width={website.w} height={website.h} loading="lazy" className="aspect-[8/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]" />
                <span className="flex items-center justify-between p-4 text-sm font-semibold text-[#1b1819]"><span>{website.alt}</span><span aria-hidden="true">↗</span></span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Lightbox({ website, onClose }) {
  useEffect(() => {
    if (!website) return undefined
    const onKeyDown = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [website, onClose])

  return (
    <AnimatePresence>
      {website && (
        <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div role="dialog" aria-modal="true" aria-label={website.alt} className="relative max-h-[90vh] max-w-6xl overflow-hidden rounded-xl border border-white/20 bg-[#182131]" initial={{ scale: 0.96, y: 14 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.98 }} onClick={(event) => event.stopPropagation()}>
            <button type="button" onClick={onClose} aria-label="Close preview" className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-[#111827]/90 text-2xl text-white">×</button>
            <img src={website.src} alt={website.alt} width={website.w} height={website.h} className="max-h-[82vh] w-auto max-w-full object-contain" />
            <div className="flex items-center justify-between gap-4 p-4 text-sm text-white"><span>{website.alt}</span><a href={website.href} target="_blank" rel="noreferrer" className="text-[#b6c8e8] underline underline-offset-4">Visit website</a></div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function UiUxDesignPage({ handoff = false }) {
  return <UiUxHero handoff={handoff} />
}
