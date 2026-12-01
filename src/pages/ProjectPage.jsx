import { useRef } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { gsap, prefersReduced } from '../lib/app'
import { projects } from '../data/content'
import Split from '../components/Split'
import Reveal from '../components/Reveal'
import Gallery from '../components/Gallery'
import Steps from '../components/Steps'
import ArchitectureDiagram from '../components/ArchitectureDiagram'
import TLink from '../components/TLink'
import Footer from '../components/Footer'
import Icon from '../components/Icon'
import { usePageMeta } from '../lib/meta'
import { useIsoLayout } from '../lib/hooks'

export default function ProjectPage() {
  const { slug } = useParams()
  const i = projects.findIndex((p) => p.slug === slug)
  const p = projects[i]
  const hero = useRef(null)
  usePageMeta(p ? `${p.title} | Saad Bin Faisal` : 'Project', p && p.summary)

  useIsoLayout(() => {
    if (!p || prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.from('.ph-fade', { opacity: 0, y: 26, duration: 0.9, ease: 'power3.out', stagger: 0.09, delay: 0.9 })
      gsap.fromTo('.ph-cover img', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.ph-cover', start: 'top bottom', end: 'bottom top', scrub: true } })
    }, hero)
    return () => ctx.revert()
  }, [slug])

  if (!p) return <Navigate to="/" replace />
  const next = projects[(i + 1) % projects.length]
  return (
    <main id="main" tabIndex={-1} className="page" ref={hero}>
      <header className="page-hero wrap">
        <TLink section="projects" className="back ph-fade"><ArrowLeft size={16} />All projects</TLink>
        <p className="eyebrow ph-fade">Project {p.index} · {p.kind}</p>
        <h1 className="page-title"><Split text={p.title} on="view" delay={0.6} /></h1>
        <p className="page-lead ph-fade">{p.summary}</p>
        <ul className="tags ph-fade">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        {p.links.length > 0 && <div className="page-links ph-fade">{p.links.map((l) => <a key={l.href} className="btn btn-primary" href={l.href} target="_blank" rel="noopener noreferrer">{l.label}<Icon name="up" size={16} /></a>)}</div>}
      </header>

      <div className="wrap">
        <div className="ph-cover ph-fade"><img src={p.cover} alt={`${p.short} preview`} /></div>
        <dl className="facts">{p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>

        <section className="p-sec two">
          <Reveal><h2 className="sec-title">The problem</h2><p className="body-lg">{p.problem}</p></Reveal>
          <Reveal delay={0.1}><h2 className="sec-title">Approach</h2><p className="body-lg">{p.approach}</p></Reveal>
        </section>

        <section className="p-sec">
          <Reveal><h2 className="sec-title">My contribution</h2></Reveal>
          <ul className="role-list">{p.role.map((r, n) => <Reveal as="li" key={r} delay={n * 0.05}><span>{String(n + 1).padStart(2, '0')}</span>{r}</Reveal>)}</ul>
        </section>

        {p.architecture && (
          <section className="p-sec">
            <Reveal><h2 className="sec-title">Architecture</h2></Reveal>
            <ArchitectureDiagram tiers={p.architecture} />
          </section>
        )}
        {p.steps && (
          <section className="p-sec">
            <Reveal><h2 className="sec-title">Workflow</h2></Reveal>
            <Steps items={p.steps} />
          </section>
        )}

        {p.features && <section className="p-sec">
          <Reveal><h2 className="sec-title">Features</h2></Reveal>
          <div className="feat-grid">
            {p.features.map(([t, d], n) => (
              <Reveal key={t} delay={(n % 4) * 0.05} className="feat"><h4>{t}</h4><p>{d}</p></Reveal>
            ))}
          </div>
        </section>}

        {p.video && (
          <section className="p-sec">
            <Reveal><h2 className="sec-title">Workflow recording</h2></Reveal>
            <Reveal><figure className="video">
              <video src={p.video.src} poster={p.video.poster} controls muted loop playsInline preload="none" />
              <figcaption>{p.video.caption}</figcaption>
            </figure></Reveal>
          </section>
        )}

        <section className="p-sec">
          <Reveal><h2 className="sec-title">{p.slug === 'soonda-lis' ? 'Stages' : 'Screens'}</h2></Reveal>
          <Gallery items={p.gallery} />
        </section>

        <section className="p-sec note">
          <Reveal><h2 className="sec-title">Scope & honesty notes</h2>
            <ul className="limit-list">{p.limits.map((l) => <li key={l}>{l}</li>)}</ul></Reveal>
        </section>

        <TLink to={`/project/${next.slug}`} className="next" data-cursor="Next">
          <small>Next project</small><span>{next.title}</span><Icon name="right" size={28} />
        </TLink>
      </div>
      <Footer />
    </main>
  )
}
