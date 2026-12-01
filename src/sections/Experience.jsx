import { experience, education, learning } from '../data/content'
import Split from '../components/Split'
import Reveal from '../components/Reveal'

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="wrap">
        <p className="eyebrow">05 · Experience & Education</p>
        <h2 className="display"><Split text="Where I've worked and studied." /></h2>
        <div className="exp-grid">
          <Reveal className="exp-col">
            <h3 className="col-title">Experience</h3>
            {experience.map((e) => (
              <article className="exp-item" key={e.role}>
                <span className="exp-line" aria-hidden="true" />
                <h4>{e.role}</h4>
                <p className="exp-org">{e.org}{e.period && ` · ${e.period}`}</p>
                <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </Reveal>
          <Reveal className="exp-col" delay={0.1}>
            <h3 className="col-title">Education</h3>
            <article className="exp-item">
              <span className="exp-line" aria-hidden="true" />
              <h4>{education.degree}</h4>
              <p className="exp-org">{education.school} · {education.period} · {education.status}</p>
              <ul className="tags small">{education.focus.map((f) => <li key={f}>{f}</li>)}</ul>
            </article>
          </Reveal>
        </div>

        <div className="learning-section" id="learning">
          <p className="eyebrow">Professional Development</p>
          <h3 className="display sm"><Split text={learning.headline} /></h3>
          <p className="section-sub">{learning.text}</p>
          <div className="learn-grid">
            {learning.items.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.06} className="learn-card">
                <span className="learn-n">0{i + 1}</span>
                <h4>{t}</h4><p>{d}</p>
                <i className="learn-bar" aria-hidden="true" />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
