import { useLayoutEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { siteConfig } from '../../data/siteConfig'
import RailLabels from './RailLabels'
import { useViewport } from '../../hooks/useViewport'
import { EASE, EASE_OUT, isMobile, pageTitleMetrics, railSize } from '../../lib/layout'

const LINE = 'rgba(255,255,255,0.13)'
const CONTACT_EMAIL = 'Hr@adbornsolutions.com'

function VLine({ x, delay, from = 'top' }) {
  return (
    <motion.div
      className="absolute top-0 h-full w-px"
      style={{ left: x, background: LINE, transformOrigin: from }}
      initial={{ scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ delay, duration: 1.2, ease: EASE }}
    />
  )
}

function HLine({ y, delay, left, width }) {
  return (
    <motion.div
      className="absolute h-px"
      style={{ top: y, left, width, background: LINE, transformOrigin: 'left' }}
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ delay, duration: 1.2, ease: EASE }}
    />
  )
}

function Chip({ c, i }) {
  return (
    <motion.span
      className="relative block aspect-square"
      style={{ width: 'min(6.6vw, 13vh)', background: c.bg }}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.15 + i * 0.12, duration: 0.6, ease: EASE_OUT }}
    >
      <span className="absolute left-1/2 top-1/2 h-[56%] w-[56%] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: c.dot }} />
    </motion.span>
  )
}

function BookCallForm({ email }) {
  const submitRequest = (event) => {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const body = [
      `Name: ${values.get('name')}`,
      `Email: ${values.get('email')}`,
      `Phone: ${values.get('phone')}`,
      `Interested in: ${values.get('service')}`,
      `Message: ${values.get('message') || 'Not provided'}`,
    ].join('\n')
    window.location.href = `mailto:${email}?subject=${encodeURIComponent('Book a call with Adborn')}&body=${encodeURIComponent(body)}`
  }

  const inputClass = 'w-full border border-white/20 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/35 focus:border-[#b8ee22]'

  return (
    <motion.section
      className="mt-24 border-t border-white/15 pt-12 md:mt-32 md:pt-16"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.8, ease: EASE_OUT }}
    >
      <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.18em] text-white/50">Let’s talk</p>
      <h2 className="mb-10 text-3xl font-semibold tracking-[-0.03em] md:text-5xl">Book a Call</h2>
      <form onSubmit={submitRequest} className="grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-white/70">
          Name
          <input className={inputClass} name="name" autoComplete="name" placeholder="Your name" required />
        </label>
        <label className="grid gap-2 text-sm text-white/70">
          Email
          <input className={inputClass} name="email" type="email" autoComplete="email" placeholder="you@company.com" required />
        </label>
        <label className="grid gap-2 text-sm text-white/70">
          Phone
          <input className={inputClass} name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" required />
        </label>
        <label className="grid gap-2 text-sm text-white/70">
          Interested in
          <select className={inputClass} name="service" defaultValue="" required>
            <option className="bg-[#1b1819]" value="" disabled>Select a service</option>
            <option className="bg-[#1b1819]">UI/UX Design</option>
            <option className="bg-[#1b1819]">Website</option>
            <option className="bg-[#1b1819]">Graphic Design</option>
            <option className="bg-[#1b1819]">Video Editing</option>
            <option className="bg-[#1b1819]">SEO</option>
            <option className="bg-[#1b1819]">Meta Ads</option>
            <option className="bg-[#1b1819]">Other</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm text-white/70 md:col-span-2">
          How can we help?
          <textarea className={`${inputClass} min-h-32 resize-y`} name="message" placeholder="Tell us a little about your project" />
        </label>
        <div className="flex flex-col items-start gap-3 md:col-span-2">
          <button type="submit" className="bg-[#b8ee22] px-6 py-3 text-sm font-semibold text-[#1b1819] transition-transform hover:scale-[1.03] active:scale-[0.98]">
            Request a Call <span aria-hidden="true">↗</span>
          </button>
          <span className="text-xs text-white/40">Your email app will open with your request ready to send.</span>
        </div>
      </form>
    </motion.section>
  )
}

export default function ServicePage({ card, next, handoff }) {
  const { w, h } = useViewport()
  const mobile = isMobile(w)
  const t = pageTitleMetrics(w, h)
  const rail = railSize(w)
  const p = card.page
  const isContact = card.slug === 'contact'
  const contactCards = [
    { title: 'Email', tag: 'Write to us', value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, icon: '/images/contact/email.png', color: '#ed3b4a' },
    { title: 'Call', tag: 'Talk to us', value: '+91-7488 049 134', href: 'tel:+917488049134', icon: '/images/contact/call.png', color: '#eb4fac' },
    { title: 'Website', tag: 'Visit us online', value: 'adbornsolutions.com', href: 'https://adbornsolutions.com/', icon: '/images/contact/website.png', color: '#7597d6' },
  ]
  const projects = isContact ? contactCards : p.projects
  const sq = mobile ? '26vw' : 'min(12vw, 21vh)'

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [card.slug])

  return (
    <main className="relative bg-ink text-white" style={{ minHeight: '100vh' }}>
      <RailLabels title={card.title} />

      {/* ───────── hero ───────── */}
      <section className="relative overflow-hidden" style={{ height: h }}>
        <VLine x={rail} delay={0.55} />
        <VLine x={mobile ? '6vw' : '16.4vw'} delay={0.7} />
        <VLine x={mobile ? '94vw' : '84.4vw'} delay={0.85} from="bottom" />
        <HLine y="62.5%" left={mobile ? '6vw' : '16.4vw'} width={mobile ? '88vw' : '68vw'} delay={1.0} />
        <HLine y="93%" left={rail} width={`calc(100vw - ${rail}px)`} delay={1.25} />

        {/* coloured stripes at the very top */}
        <motion.span className="absolute top-0 h-1" style={{ left: mobile ? '6vw' : '16.4vw', width: mobile ? '30vw' : '11.8vw', background: p.stripes[0], transformOrigin: 'left' }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.9, duration: 0.9, ease: EASE }} />
        <motion.span className="absolute top-0 h-1" style={{ left: mobile ? '64vw' : '68vw', width: mobile ? '30vw' : '16.4vw', background: p.stripes[1], transformOrigin: 'right' }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.0, duration: 0.9, ease: EASE }} />

        {/* top square with a soft blob */}
        <motion.span
          className="absolute"
          style={{ left: mobile ? '36vw' : '28vw', top: '3.6vh', width: sq, height: sq, background: p.shape.bg }}
          initial={{ opacity: 0.12 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.8 }}
        >
          <span className="absolute left-1/2 top-1/2 h-[62%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-[42%]" style={{ background: p.shape.dot }} />
        </motion.span>

        {/* big title — lands exactly where CardExpand's title ends */}
        <motion.h1
          className="absolute whitespace-nowrap font-bold leading-none tracking-[-0.02em]"
          style={{ left: t.left, top: t.centerY, fontSize: t.fontSize, y: '-50%' }}
          initial={handoff ? false : { opacity: 0, filter: 'blur(8px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ delay: 0.15, duration: 0.8, ease: EASE_OUT }}
        >
          {card.title}
        </motion.h1>

        {/* colour chips */}
        <div className="absolute flex" style={{ right: mobile ? '6vw' : '15.6vw', top: '62.5%' }}>
          {p.chips.map((c, i) => (
            <Chip key={i} c={c} i={i} />
          ))}
        </div>

        {/* peek of the next row, hints at scroll */}
        {p.peek.map((k, i) => (
          <motion.span
            key={i}
            className="absolute overflow-hidden"
            style={{ left: `${k.left}vw`, width: `${k.width}vw`, top: '95%', height: '14vh', background: k.bg }}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ delay: 1.45 + i * 0.12, duration: 0.8, ease: EASE_OUT }}
          >
            <span className="absolute left-1/2 top-[22%] h-[60%] w-[34%] -translate-x-1/2 rounded-full" style={{ background: k.dot }} />
          </motion.span>
        ))}
      </section>

      {/* ───────── work ───────── */}
      <section className="relative" style={{ paddingLeft: mobile ? '6vw' : '16.4vw', paddingRight: mobile ? '6vw' : '15.6vw', paddingTop: '14vh', paddingBottom: '12vh' }}>
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10%' }} transition={{ duration: 0.8, ease: EASE_OUT }}>
          <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.18em] text-white/50">Selected work</p>
          <p className="max-w-xl text-2xl font-semibold leading-snug tracking-[-0.01em] md:text-3xl">{p.blurb}</p>
        </motion.div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {projects.map((pr, i) => (
            <motion.figure
              key={pr.title}
              className="m-0"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8%' }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: EASE_OUT }}
            >
              <div className="relative aspect-[4/5] overflow-hidden" style={{ background: isContact ? pr.color : p.chips[i % p.chips.length].bg }}>
                {isContact ? (
                  <a href={pr.href} target={pr.title === 'Website' ? '_blank' : undefined} rel="noreferrer" className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-5 text-center text-white transition-transform duration-500 hover:scale-[1.03]">
                    <img src={pr.icon} alt="" aria-hidden="true" loading="lazy" className="h-[58%] w-[78%] max-w-[360px] object-contain" />
                    <span className="text-lg font-semibold md:text-2xl">{pr.value}</span>
                    <span className="text-sm text-white/70">{pr.tag}</span>
                  </a>
                ) : (
                  <>
                    <span className="absolute left-1/2 top-1/2 h-[34%] w-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: p.chips[i % p.chips.length].dot }} />
                    <img src={pr.img} alt={pr.title} loading="lazy" onError={(e) => (e.currentTarget.style.display = 'none')} className="absolute inset-0 h-full w-full object-cover" />
                  </>
                )}
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between text-sm">
                <span className="font-semibold">{pr.title}</span>
                <span className="text-white/50">{pr.tag}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {isContact && <BookCallForm email={CONTACT_EMAIL} />}
      </section>

      {/* ───────── next page ───────── */}
      <section className="relative border-t border-white/10" style={{ paddingLeft: mobile ? '6vw' : '16.4vw', paddingRight: '6vw' }}>
        <Link to={`/${next.slug}`} className="group flex items-center justify-between py-16 no-underline text-white md:py-24">
          <span>
            <span className="mb-2 block text-[12px] font-medium uppercase tracking-[0.18em] text-white/50">Next</span>
            <span className="block font-bold leading-none tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-3" style={{ fontSize: mobile ? 40 : 'clamp(48px, 6vw, 96px)' }}>
              {next.title}
            </span>
          </span>
          <span className="mr-[9vw] text-4xl transition-transform duration-500 group-hover:translate-x-2">→</span>
        </Link>
        <p className="pb-10 text-xs text-white/40">© {new Date().getFullYear()} {siteConfig.name}</p>
      </section>
    </main>
  )
}
