import { useEffect, useRef } from 'react'
import { useIsoLayout } from '../lib/hooks'
import { gsap, prefersReduced, isCoarse, useApp, scrollToId } from '../lib/app'
import { profile, hero } from '../data/content'
import Split from '../components/Split'
import TLink from '../components/TLink'
import Magnetic from '../components/Magnetic'

export default function Hero() {
  const { ready } = useApp()
  const root = useRef(null), portrait = useRef(null)
  const latEl = useRef(null), lonEl = useRef(null)

  // Hide the hero before the first paint so it can't show behind the sliding loader.
  useIsoLayout(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.set('.h-fade', { opacity: 0, y: 24 })
      gsap.set('.portrait-frame', { opacity: 0, y: 30 })
      gsap.set('.float-chip', { opacity: 0, scale: 0.6 })
    }, root)
    return () => ctx.revert()
  }, [])

  // Once the loader is gone, everything arrives together.
  useEffect(() => {
    if (!ready || prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.to('.h-fade', { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.04 })
      gsap.to('.portrait-frame', { opacity: 1, y: 0, duration: 1, ease: 'power3.out' })
      gsap.to('.float-chip', { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.6)', stagger: 0.06, delay: 0.2 })
    }, root)
    return () => ctx.revert()
  }, [ready])

  useEffect(() => {
    if (isCoarse() || prefersReduced()) return
    const rx = gsap.quickTo(portrait.current, 'rotationY', { duration: 0.8, ease: 'power3' })
    const ry = gsap.quickTo(portrait.current, 'rotationX', { duration: 0.8, ease: 'power3' })
    const chips = root.current.querySelectorAll('.float-chip')
    const chipTo = [...chips].map((c) => [gsap.quickTo(c, 'x', { duration: 1, ease: 'power3' }), gsap.quickTo(c, 'y', { duration: 1, ease: 'power3' })])
    let raf = 0, last = null
    const move = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5
      rx(nx * 10); ry(-ny * 8)
      chipTo.forEach(([x, y], i) => { const k = (i + 1) * 14; x(nx * k); y(ny * k) })
      last = { lat: profile.coords.lat - ny * 0.2, lon: profile.coords.lon + nx * 0.3 }
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (latEl.current && lonEl.current) { latEl.current.textContent = last.lat.toFixed(4); lonEl.current.textContent = last.lon.toFixed(4) } })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => { window.removeEventListener('pointermove', move); if (raf) cancelAnimationFrame(raf) }
  }, [])

  return (
    <section id="home" className="hero" ref={root} aria-label="Introduction">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="kicker h-fade">
            {hero.roles.map((r, i) => <span key={r}>{r}{i < hero.roles.length - 1 && <i aria-hidden="true">/</i>}</span>)}
          </p>
          <h1 className="hero-title" aria-label={hero.headline.join(' ')}>
            {hero.headline.map((line, i) => (
              <span className="hl" key={i}><Split text={line} mode="chars" on="ready" delay={i * 0.06} stagger={0.015} className={i === 3 ? 'accent-line' : ''} /></span>
            ))}
          </h1>
          <p className="hero-intro h-fade">{hero.intro}</p>
          <div className="hero-cta h-fade">
            <Magnetic><TLink section="projects" className="btn btn-primary" data-cursor="Go">View projects</TLink></Magnetic>
            <Magnetic><TLink section="contact" className="btn btn-ghost">Get in touch</TLink></Magnetic>
          </div>
          <ul className="hero-badges h-fade">{hero.badges.map((b) => <li key={b}>{b}</li>)}</ul>
        </div>

        <div className="hero-visual" aria-hidden={false}>
          <div className="portrait" ref={portrait}>
            <svg className="rings" viewBox="0 0 400 400" aria-hidden="true">
              {[190, 160, 130, 100].map((r, i) => <circle key={r} cx="200" cy="200" r={r} style={{ animationDelay: `${i * -2}s` }} />)}
            </svg>
            <div className="portrait-frame">
              <img src="images/profile/saad-cutout.png" alt="Portrait of Saad Bin Faisal in a dark suit" width="600" height="925" fetchpriority="high" />
              <span className="br tl" /><span className="br tr" /><span className="br bl" /><span className="br bb" />
            </div>
            <span className="float-chip c1">PostgreSQL</span>
            <span className="float-chip c2">Leaflet</span>
            <span className="float-chip c3">Node.js</span>
            <span className="float-chip c4">Earth Engine</span>
          </div>
        </div>
      </div>

      <div className="hud" aria-hidden="true">
        <span className="hud-dot" />
        <span>LAT <b ref={latEl}>{profile.coords.lat.toFixed(4)}</b>° N</span><span>LON <b ref={lonEl}>{profile.coords.lon.toFixed(4)}</b>° E</span><span className="hud-place">Lahore, PK</span>
      </div>
      <a className="scroll-cue" href="#about" onClick={(e) => { e.preventDefault(); scrollToId('about') }} aria-label="Scroll to About"><span /></a>
    </section>
  )
}
