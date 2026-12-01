import Reveal from './Reveal'

export default function Steps({ items, variant = '' }) {
  return (
    <ol className={`steps ${variant}`}>
      {items.map(([t, d], i) => (
        <Reveal as="li" key={t} delay={i * 0.05} className="step">
          <span className="step-n">{String(i + 1).padStart(2, '0')}</span>
          <h4>{t}</h4>
          <p>{d}</p>
        </Reveal>
      ))}
    </ol>
  )
}
