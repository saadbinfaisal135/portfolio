import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToId, ScrollTrigger, useApp } from '../lib/app'
import { usePageMeta } from '../lib/meta'
import Hero from '../sections/Hero'
import Marquee from '../sections/Marquee'
import About from '../sections/About'
import Skills from '../sections/Skills'
import Projects from '../sections/Projects'
import Research from '../sections/Research'
import Experience from '../sections/Experience'
import Contact from '../sections/Contact'

export default function Home() {
  const loc = useLocation()
  const { ready } = useApp()
  usePageMeta('Saad Bin Faisal | GIS Analyst, Web Developer & Data Analyst',
    'Portfolio of Saad Bin Faisal, a GIS graduate from Lahore working at the intersection of software development, data engineering and geospatial technologies.')
  useEffect(() => {
    const id = loc.state?.scrollTo || new URLSearchParams(loc.search).get('section')
    if (!id || !ready) return
    const t = setTimeout(() => { ScrollTrigger.refresh(); scrollToId(id) }, 450)
    return () => clearTimeout(t)
  }, [loc.key, loc.search, loc.state, ready])
  return (
    <main id="main" tabIndex={-1}>
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Projects />
      <Research />
      <Experience />
      <Contact />
    </main>
  )
}
