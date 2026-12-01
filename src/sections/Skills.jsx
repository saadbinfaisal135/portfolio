import { useMemo, useState } from 'react'
import { skills, skillFilters } from '../data/content'
import Split from '../components/Split'
import Reveal from '../components/Reveal'

export default function Skills() {
  const [f, setF] = useState('all')
  const filteredGroups = useMemo(() => skills.map((group) => ({
    ...group,
    items: group.items.filter(([, level]) => f === 'all' || level === f),
  })).filter((group) => group.items.length), [f])
  const count = useMemo(() => filteredGroups.reduce((total, group) => total + group.items.length, 0), [filteredGroups])
  return (
    <section id="skills" className="section skills">
      <div className="wrap">
        <p className="eyebrow">02 · Skills</p>
        <h2 className="display"><Split text="Tools I use, study and am learning." /></h2>
        <div className="filters" role="group" aria-label="Filter skills">
          {skillFilters.map((x) => (
            <button key={x.id} className={`chip ${f === x.id ? 'on' : ''}`} onClick={() => setF(x.id)} aria-pressed={f === x.id}>{x.label}</button>
          ))}
          <span className="filter-count" aria-live="polite">{count} shown</span>
        </div>
        <div className="legend" aria-hidden="true">
          <span><i className="dot used" />Used in projects</span><span><i className="dot studied" />Studied (academic)</span><span><i className="dot learning" />Learning</span>
        </div>
        <div className="skill-groups">
          {filteredGroups.map((g, gi) => (
            <Reveal key={g.group} delay={gi * 0.08} className="skill-group">
              <h3><span>0{gi + 1}</span>{g.group}</h3>
              <ul>
                {g.items.map(([name, level]) => (
                  <li key={name} className={`tag ${level}`}>
                    <i className={`dot ${level}`} />{name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
