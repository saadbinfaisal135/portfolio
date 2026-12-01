import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { gsap, ScrollTrigger, getLenis } from '../lib/app'
import { nav } from '../data/content'
import TLink from './TLink'
import ThemeToggle from './ThemeToggle'
import Magnetic from './Magnetic'

export default function Nav() {
  const loc = useLocation()
  const onHome = loc.pathname === '/'
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const listRef = useRef(null), pill = useRef(null)

  const current = onHome ? active : loc.pathname.startsWith('/research') ? 'research' : loc.pathname.startsWith('/project') ? 'projects' : ''

  useEffect(() => {
    if (!onHome) return
    const triggers = nav.map((n) => {
      const el = document.getElementById(n.id)
      if (!el) return null
      return ScrollTrigger.create({ trigger: el, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && setActive(n.id) })
    })
    return () => triggers.forEach((t) => t && t.kill())
  }, [onHome])

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useLayoutEffect(() => {
    const list = listRef.current, p = pill.current
    if (!list || !p) return
    const a = list.querySelector('[aria-current="true"]')
    if (!a) { gsap.to(p, { opacity: 0, duration: 0.2 }); return }
    gsap.to(p, { x: a.offsetLeft, width: a.offsetWidth, opacity: 1, duration: 0.5, ease: 'power3.out' })
  }, [current])

  useEffect(() => {
    const l = getLenis()
    if (open) { l && l.stop(); document.body.style.overflow = 'hidden' } else { l && l.start(); document.body.style.overflow = '' }
    return () => { document.body.style.overflow = '' }
  }, [open])
  useEffect(() => { const k = (e) => e.key === 'Escape' && setOpen(false); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [])
  const closeMenu = () => {
    setOpen(false)
    const l = getLenis()
    l && l.start()
    document.body.style.overflow = ''
  }
  // Close the menu on any click/tap that is not on a menu option (or the burger button itself)
  useEffect(() => {
    if (!open) return
    const outside = (e) => {
      const path = e.composedPath ? e.composedPath() : []
      if (path.some((n) => n.classList && (n.classList.contains('drawer-link') || n.classList.contains('burger')))) return
      closeMenu()
    }
    document.addEventListener('click', outside)
    return () => document.removeEventListener('click', outside)
  }, [open])
  // If the screen grows past the burger-menu breakpoint (e.g. rotating a tablet), close the menu and unlock scrolling
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 960px)')
    const on = () => { if (!mq.matches) closeMenu() }
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  return (
    <header className={`nav ${solid ? 'solid' : ''}`}>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>Skip to content</a>
      <div className="nav-in">
        <TLink to="/" className="logo" aria-label="Saad Bin Faisal, home" data-cursor="Home">
          <span className="logo-mark">SBF</span><span className="logo-sub">31.52°N 74.36°E</span>
        </TLink>
        <nav aria-label="Primary" className="nav-links" ref={listRef}>
          <i className="nav-pill" ref={pill} />
          {nav.map((n) => (
            <TLink key={n.id} section={n.id} to="/" className="nav-link" aria-current={current === n.id ? 'true' : undefined}>{n.label}</TLink>
          ))}
        </nav>
        <div className="nav-end">
          <ThemeToggle />
          <Magnetic><TLink section="contact" className="btn btn-sm nav-cta">Hire me</TLink></Magnetic>
          <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="drawer" aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {createPortal(
        <div id="drawer" className={`drawer ${open ? 'open' : ''}`} aria-hidden={!open} data-lenis-prevent>
          {nav.map((n, i) => (
            <TLink key={n.id} section={n.id} to="/" className="drawer-link" tabIndex={open ? 0 : -1} onClick={closeMenu} style={{ transitionDelay: `${i * 40}ms` }}>
              <small>0{i + 1}</small>{n.label}
            </TLink>
          ))}
        </div>,
        document.body
      )}
    </header>
  )
}
