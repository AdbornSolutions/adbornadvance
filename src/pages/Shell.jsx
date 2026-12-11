import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion'
import { cards } from '../data/cards'
import Grid from '../components/grid/Grid'
import Intro from '../components/Intro/Intro'
import ServicePage from '../components/page/ServicePage'
import { pageRegistry } from './pageRegistry'
import CardExpand from '../components/transition/CardExpand'
import RailTile from '../components/transition/RailTile'
import { toPlainRect } from '../lib/layout'
import { uiux } from '../data/graphic'
import CollabCursor from '../components/cursor/CollabCursor'
import SiteFooter from '../components/page/SiteFooter'
import ScrollNudge from '../components/page/ScrollNudge'

const gridZoomTransition = { duration: 1.3, ease: [0.76, 0, 0.24, 1] }

/*
 * One persistent shell so every transition can hand elements to the next stage:
 *
 *   /            intro (first visit only) → home grid
 *   /:slug       service page
 *   menu         the grid opens again as an overlay on top of a page (tile → X)
 *
 *  click card   → others fade, card grows to full screen (CardExpand), tile flies to the left rail,
 *                 then the route changes underneath and the overlay is removed
 *  click tile   → grid zooms out over the page, tile flies to the grid centre and becomes an X
 */

let introPlayed = false // intro runs once per page load, not on every back-navigation

export default function Shell() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const card = cards.find((c) => c.slug === slug) || null

  const [introDone, setIntroDone] = useState(introPlayed || !!slug)
  const [returningToIntro, setReturningToIntro] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [expand, setExpand] = useState(null) // { card, rect, titleFrom }
  const [railFrom, setRailFrom] = useState(null)
  const [tileTarget, setTileTarget] = useState(null)

  const mainGrid = useRef(null)
  const menuGrid = useRef(null)
  const gridControls = useAnimationControls()

  // unknown slug → home
  useEffect(() => {
    if (slug && !card) navigate('/', { replace: true })
  }, [slug, card, navigate])

  // home grid is fixed full-screen, pages scroll normally
  useEffect(() => {
    document.body.style.overflow = !slug || menuOpen || expand ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [slug, menuOpen, expand])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  /* ───── intro → zoom the real grid out of the blue panel ───── */
  const runZoom = useCallback(
    async (panel, reverse = false) => {
      const t = mainGrid.current.getTileRect()
      const cx = t.left + t.width / 2
      const cy = t.top + t.height / 2
      const panelTransform = {
        scaleX: panel.width / t.width,
        scaleY: panel.height / t.height,
        x: panel.left + panel.width / 2 - cx,
        y: panel.top + panel.height / 2 - cy,
      }
      if (reverse) {
        await gridControls.start({ ...panelTransform, transition: gridZoomTransition })
        return
      }
      gridControls.set(panelTransform)
      await gridControls.start({
        scaleX: 1,
        scaleY: 1,
        x: 0,
        y: 0,
        transition: gridZoomTransition,
      })
    },
    [gridControls],
  )

  const finishIntro = useCallback(() => {
    introPlayed = true
    setReturningToIntro(false)
    setIntroDone(true)
  }, [])

  useEffect(() => {
    if (slug || !introDone || expand) return

    let touchStart = null
    let upwardScroll = 0
    const returnToIntro = () => {
      setReturningToIntro(true)
      setIntroDone(false)
    }
    const onWheel = (event) => {
      if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
      if (event.deltaY >= 0) upwardScroll = 0
      else upwardScroll -= event.deltaMode ? event.deltaY * 16 : event.deltaY
      if (upwardScroll >= 24) returnToIntro()
    }
    const onKey = (event) => {
      if (!event.defaultPrevented && ['ArrowUp', 'PageUp', 'Home'].includes(event.key)) returnToIntro()
    }
    const onTouchStart = (event) => {
      touchStart = event.touches.length === 1 ? event.touches[0] : null
    }
    const onTouchMove = (event) => {
      if (!touchStart || event.touches.length !== 1) return
      const touch = event.touches[0]
      const dy = touch.clientY - touchStart.clientY
      if (dy > 32 && dy > Math.abs(touch.clientX - touchStart.clientX)) returnToIntro()
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
    }
  }, [slug, introDone, expand])

  /* ───── card → page ───── */
  const selectCard = (c, el) => {
    if (expand || (!slug && !introDone)) return
    if (c.slug === slug) return setMenuOpen(false)

    const rect = toPlainRect(el.getBoundingClientRect())
    const titleEl = el.querySelector('.card-title')
    const tr = titleEl.getBoundingClientRect()
    const titleFrom = {
      left: tr.left - rect.left,
      top: tr.top - rect.top,
      fontSize: parseFloat(getComputedStyle(titleEl).fontSize),
    }
    if (!menuOpen) setRailFrom(mainGrid.current?.getTileClientRect() ?? null)
    setExpand({ card: c, rect, titleFrom })
  }

  const finishExpand = () => {
    const target = expand?.card.slug
    if (!target) return
    navigate(`/${target}`)
    // let the page paint under the black overlay, then clean up in order
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setMenuOpen(false)
        requestAnimationFrame(() => {
          setExpand(null)
          setRailFrom(null)
        })
      }),
    )
  }

  const next = card ? cards[(cards.indexOf(card) + 1) % cards.length] : null
  const ActivePage = card ? pageRegistry[card.slug] ?? ServicePage : null
  const showRail = !!card || !!expand
  const leavingSlug = expand?.card.slug

  return (
    <>
      {/* home grid + intro */}
      {!slug && (
        <Grid
          ref={mainGrid}
          cards={cards}
          leavingSlug={leavingSlug}
          onSelect={selectCard}
          motionProps={{ animate: gridControls }}
        />
      )}
      {!slug && !introDone && <Intro returning={returningToIntro} onZoom={runZoom} onDone={finishIntro} />}

      {/* service page */}
      {card && (
        <>
          {card.slug === 'graphic-design' ? (
            <ActivePage key={card.slug} card={card} next={next} handoff={!!expand} />
          ) : (
            <div className="contents" data-collab-zone>
              <ActivePage key={card.slug} card={card} next={next} handoff={!!expand} />
            </div>
          )}
          <SiteFooter pages={cards} />
          {card.slug !== 'graphic-design' && (
            <CollabCursor {...uiux.cursor} labelDark={uiux.cursor.labelDark} labelLight={uiux.cursor.labelLight} />
          )}
        </>
      )}

      <ScrollNudge active={!!card && !menuOpen && !expand} />

      {/* menu overlay: grid zooms out over the page */}
      <AnimatePresence>
        {menuOpen && card && (
          <motion.div
            key="menu"
            className="fixed inset-0 z-40 bg-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={expand ? { opacity: 1, transition: { duration: 0 } } : { opacity: 0, transition: { duration: 0.45 } }}
            transition={{ duration: 0.35 }}
          >
            <Grid
              ref={menuGrid}
              variant="menu"
              cards={cards}
              activeSlug={card.slug}
              leavingSlug={leavingSlug}
              onSelect={selectCard}
              onTileGeometry={setTileTarget}
              motionProps={{
                initial: { scale: 4.5, opacity: 0 },
                animate: { scale: 1, opacity: 1 },
                exit: { scale: 1.06, opacity: 0, transition: { duration: 0.45 } },
                transition: { duration: 1, ease: [0.7, 0, 0.2, 1] },
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {expand && <CardExpand card={expand.card} rect={expand.rect} titleFrom={expand.titleFrom} onDone={finishExpand} />}

      {showRail && (
        <RailTile
          docked={!menuOpen || !!expand}
          icon={menuOpen && !expand ? 'close' : railFrom ? 'logo' : 'menu'}
          from={railFrom ?? undefined}
          target={tileTarget}
          onClick={() => !expand && setMenuOpen((o) => !o)}
        />
      )}
    </>
  )
}
