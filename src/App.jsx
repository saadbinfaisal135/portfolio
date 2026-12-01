import { useCallback, useEffect, useState } from 'react'
import { Routes, Route, useLocation, Navigate, useNavigate } from 'react-router-dom'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, AppCtx, setLenis, prefersReduced } from './lib/app'
import Scene from './components/Scene'
import Cursor from './components/Cursor'
import Loader from './components/Loader'
import Nav from './components/Nav'
import PageTransition from './components/PageTransition'
import ScrollProgress from './components/ScrollProgress'
import Home from './pages/Home'
import ProjectPage from './pages/ProjectPage'
import ResearchPage from './pages/ResearchPage'

// Disable the browser's scroll restoration before anything renders.
if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}

export default function App() {
  const loc = useLocation()
  const navigate = useNavigate()
  const [ready, setReady] = useState(false)
  const [lenis, setL] = useState(null)

  useEffect(() => {
    if (!ready || prefersReduced()) return
    const l = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 })
    l.on('scroll', ScrollTrigger.update)
    const tick = (t) => l.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    setLenis(l); setL(l)
    l.scrollTo(0, { immediate: true })
    return () => { gsap.ticker.remove(tick); l.destroy(); setLenis(null) }
  }, [ready])

  useEffect(() => {
    document.body.dataset.page = loc.pathname === '/' ? 'home' : 'detail'
    const t = setTimeout(() => ScrollTrigger.refresh(), 150)
    return () => clearTimeout(t)
  }, [loc.pathname])

  useEffect(() => {
    const r = () => ScrollTrigger.refresh()
    window.addEventListener('load', r)
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(r)
    return () => window.removeEventListener('load', r)
  }, [])

  const done = useCallback(() => {
    // After the satellite mission, always land on the homepage.
    if (loc.pathname !== '/' || loc.hash) navigate('/', { replace: true })
    setReady(true)

    const top = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      if (lenis) lenis.scrollTo(0, { immediate: true })
    }
    top()
    // Run again after the homepage has rendered and layout has settled.
    requestAnimationFrame(() => { top(); requestAnimationFrame(() => { top(); ScrollTrigger.refresh() }) })
  }, [loc.pathname, loc.hash, navigate, lenis])

  return (
    <AppCtx.Provider value={{ ready, lenis }}>
      <Scene />
      <div className="grain" aria-hidden="true" />
      <Loader onDone={done} />
      <Cursor />
      <ScrollProgress />
      <Nav />
      <PageTransition />
      <div key={loc.pathname} className="route">
        <Routes location={loc}>
          <Route path="/" element={<Home />} />
          <Route path="/project/:slug" element={<ProjectPage />} />
          <Route path="/research/:slug" element={<ResearchPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </AppCtx.Provider>
  )
}
