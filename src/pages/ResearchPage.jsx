import { useRef } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { gsap, prefersReduced } from '../lib/app'
import { research } from '../data/content'
import Split from '../components/Split'
import Reveal from '../components/Reveal'
import Gallery from '../components/Gallery'
import Steps from '../components/Steps'
import Counter from '../components/Counter'
import BarChart from '../components/BarChart'
import CompareSlider from '../components/CompareSlider'
import TLink from '../components/TLink'
import Footer from '../components/Footer'
import Icon from '../components/Icon'
import { usePageMeta } from '../lib/meta'
import { useIsoLayout } from '../lib/hooks'

export default function ResearchPage() {
  const { slug } = useParams()
  const i = research.findIndex((r) => r.slug === slug)
  const r = research[i]
  const root = useRef(null)
  usePageMeta(r ? `${r.title} | Saad Bin Faisal` : 'Research', r && r.summary)

  useIsoLayout(() => {
    if (!r || prefersReduced()) return
    const ctx = gsap.context(() => gsap.from('.ph-fade', { opacity: 0, y: 26, duration: 0.9, ease: 'power3.out', stagger: 0.09, delay: 0.9 }), root)
    return () => ctx.revert()
  }, [slug])

  if (!r) return <Navigate to="/" replace />
  const other = research[(i + 1) % research.length]
  const isProposal = !r.cover
  return (
    <main id="main" tabIndex={-1} className="page" ref={root}>
      <header className="page-hero wrap">
        <TLink section="research" className="back ph-fade"><ArrowLeft size={16} />All research</TLink>
        <p className="eyebrow ph-fade">Research {r.index} · {r.kind}</p>
        <h1 className="page-title"><Split text={r.title} on="view" delay={0.6} /></h1>
        <p className="page-sub ph-fade">{r.subtitle}</p>
        <p className="page-lead ph-fade">{r.summary}</p>
        <p className={`status-pill ph-fade ${isProposal ? 'proposal' : ''}`}><i />{r.status}</p>
        <ul className="tags ph-fade">{r.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        {r.pdf && <div className="page-links ph-fade"><a className="btn btn-primary" href={r.pdf} target="_blank" rel="noopener noreferrer"><Icon name="download" size={16} />Read the paper (PDF)</a></div>}
      </header>

      <div className="wrap">
        <dl className="stats big">
          {r.stats.map((s) => <div key={s.label}><dt><Counter value={s.value} suffix={s.suffix} /></dt><dd>{s.label}</dd></div>)}
        </dl>

        {r.compare && (
          <section className="p-sec">
            <Reveal><h2 className="sec-title">Lahore, 2000 and 2024</h2></Reveal>
            <Reveal><CompareSlider {...r.compare} /></Reveal>
          </section>
        )}

        {r.method && (
          <section className="p-sec">
            <Reveal><h2 className="sec-title">Method</h2></Reveal>
            <Steps items={r.method} />
          </section>
        )}

        {r.decadal && (
          <section className="p-sec two">
            <Reveal><h2 className="sec-title">Vegetation against built-up land</h2><BarChart data={r.decadal} /></Reveal>
            <Reveal delay={0.1}><h2 className="sec-title">What the data showed</h2>
              <ul className="find-list">{r.findings.map((f) => <li key={f}>{f}</li>)}</ul></Reveal>
          </section>
        )}

        {r.questions && (
          <section className="p-sec two">
            <Reveal><h2 className="sec-title">Research questions</h2>
              <ol className="q-list">{r.questions.map((q) => <li key={q}>{q}</li>)}</ol></Reveal>
            <Reveal delay={0.1}><h2 className="sec-title">Proposed datasets</h2>
              <ul className="tags big-tags">{r.datasets.map((d) => <li key={d}>{d}</li>)}</ul></Reveal>
          </section>
        )}

        {r.flow && (
          <section className="p-sec">
            <Reveal><h2 className="sec-title">Proposed methodology</h2></Reveal>
            <Steps items={r.flow} variant="flow" />
            <Reveal><h3 className="sub-title">Scenarios to compare</h3></Reveal>
            <div className="feat-grid three">{r.scenarios.map(([t, d]) => <Reveal key={t} className="feat"><h4>{t}</h4><p>{d}</p></Reveal>)}</div>
          </section>
        )}

        {r.gallery.length > 0 && (
          <section className="p-sec">
            <Reveal><h2 className="sec-title">Figures</h2></Reveal>
            <Gallery items={r.gallery} />
          </section>
        )}

        <section className="p-sec note">
          <Reveal><h2 className="sec-title">Limitations</h2>
            <ul className="limit-list">{r.limitations.map((l) => <li key={l}>{l}</li>)}</ul></Reveal>
        </section>

        <TLink to={`/research/${other.slug}`} className="next" data-cursor="Next">
          <small>Next research</small><span>{other.title}</span><Icon name="right" size={28} />
        </TLink>
      </div>
      <Footer />
    </main>
  )
}
