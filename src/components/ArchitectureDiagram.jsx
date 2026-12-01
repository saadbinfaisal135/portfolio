import Reveal from './Reveal'

export default function ArchitectureDiagram({ tiers }) {
  return (
    <div className="arch" role="group" aria-label="Three-tier architecture">
      {tiers.map((t, i) => (
        <Reveal key={t.tier} delay={i * 0.1} className="arch-col">
          <div className="arch-tier"><small>Tier {i + 1}</small><h4>{t.tier}</h4></div>
          <ul>{t.items.map((x) => <li key={x}>{x}</li>)}</ul>
          {i < tiers.length - 1 && <span className="arch-arrow" aria-hidden="true"><i /></span>}
        </Reveal>
      ))}
    </div>
  )
}
