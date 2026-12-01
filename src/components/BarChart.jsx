import { useRef, useState } from 'react'
import { gsap, ScrollTrigger, prefersReduced } from '../lib/app'
import { useIsoLayout } from '../lib/hooks'

export default function BarChart({ data }) {
  const root = useRef(null)
  const [hov, setHov] = useState(null)
  const max = Math.max(...data.flatMap((d) => [d.veg, d.built])) * 1.08
  useIsoLayout(() => {
    if (prefersReduced()) return
    const bars = root.current.querySelectorAll('.bar i')
    gsap.set(bars, { scaleY: 0 })
    const t = ScrollTrigger.create({ trigger: root.current, start: 'top 85%', once: true, onEnter: () => gsap.to(bars, { scaleY: 1, duration: 1.1, ease: 'power3.out', stagger: 0.08 }) })
    return () => t.kill()
  }, [])
  const fmt = (n) => n.toLocaleString('en-US')
  return (
    <figure className="barchart" ref={root}>
      <div className="bc-legend"><span><i className="v" />Vegetation (ha)</span><span><i className="b" />Built-up (ha)</span></div>
      <div className="bc-plot" role="img" aria-label={`Vegetation and built-up area in hectares. ${data.map((d) => `${d.year}: vegetation ${fmt(d.veg)}, built-up ${fmt(d.built)}`).join('; ')}`}>
        {data.map((d, n) => (
          <div className="bc-group" key={d.year}>
            <div className="bc-bars">
              {[['veg', d.veg], ['built', d.built]].map(([k, v]) => (
                <div className={`bar ${k} ${hov === `${n}${k}` ? 'on' : ''}`} key={k} style={{ height: `${(v / max) * 100}%` }}
                  onMouseEnter={() => setHov(`${n}${k}`)} onMouseLeave={() => setHov(null)} onFocus={() => setHov(`${n}${k}`)} onBlur={() => setHov(null)} tabIndex={0}
                  aria-label={`${d.year} ${k === 'veg' ? 'vegetation' : 'built-up'} ${fmt(v)} hectares`}>
                  <i /><em>{fmt(v)}</em>
                </div>
              ))}
            </div>
            <span className="bc-year">{d.year}</span>
          </div>
        ))}
      </div>
      <figcaption>Approximate areas reported in the paper's decadal table.</figcaption>
    </figure>
  )
}
