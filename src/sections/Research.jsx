import { research } from '../data/content'
import Split from '../components/Split'
import Reveal from '../components/Reveal'
import Counter from '../components/Counter'
import TLink from '../components/TLink'
import Icon from '../components/Icon'

function ProposalArt() {
  const nodes = ['Collect', 'Fuse', 'Model', 'Trend', 'Expose', 'Scenarios']
  return (
    <svg className="proposal-art" viewBox="0 0 520 300" role="img" aria-label="Diagram of the proposed methodology: collect, fuse, model, trend, expose, scenarios">
      {nodes.map((n, i) => {
        const x = 40 + (i % 3) * 170, y = i < 3 ? 70 : 200
        return (
          <g key={n}>
            {i < 5 && i !== 2 && <line x1={x + 110} y1={y + 24} x2={x + 170} y2={y + 24} className="pa-line" />}
            {i === 2 && <path d="M150 94 L150 94" />}
            <rect x={x} y={y} width="110" height="48" rx="10" className="pa-node" />
            <text x={x + 55} y={y + 29} textAnchor="middle">{n}</text>
          </g>
        )
      })}
      <path d="M375 118 C 375 160, 95 140, 95 200" className="pa-line" fill="none" />
    </svg>
  )
}

export default function Research() {
  return (
    <section id="research" className="section research">
      <div className="wrap">
        <p className="eyebrow">04 · Research</p>
        <h2 className="display"><Split text="Research & Academic Work" /></h2>
        <p className="section-sub">Exploring real-world challenges through geospatial data, environmental analysis, and research.</p>
        <div className="r-list">
          {research.map((r, i) => (
            <Reveal key={r.slug} className={`rcard ${i % 2 ? 'flip' : ''}`}>
              <TLink to={`/research/${r.slug}`} className="rcard-media" data-cursor="Open" aria-label={`Open ${r.title}`}>
                {r.cover ? <img src={r.cover} alt="" loading="lazy" decoding="async" /> : <ProposalArt />}
                <span className="rcard-status">{r.cover ? 'Paper' : 'Proposal'}</span>
              </TLink>
              <div className="rcard-body">
                <p className="pcard-kind">{r.kind}</p>
                <h3>{r.title}</h3>
                <p className="rcard-sub">{r.subtitle}</p>
                <p>{r.summary}</p>
                <dl className="stats">
                  {r.stats.map((s) => (
                    <div key={s.label}><dt><Counter value={s.value} suffix={s.suffix} /></dt><dd>{s.label}</dd></div>
                  ))}
                </dl>
                <p className="status-note"><i />{r.status}</p>
                <TLink to={`/research/${r.slug}`} className="btn btn-ghost">Read the summary <Icon name="up" size={16} /></TLink>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
