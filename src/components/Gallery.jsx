import { useState } from 'react'
import { Maximize2 } from 'lucide-react'
import Lightbox from './Lightbox'
import Reveal from './Reveal'

export default function Gallery({ items, variant = '' }) {
  const [i, setI] = useState(null)
  if (!items || !items.length) return null
  return (
    <>
      <div className={`gallery ${variant}`}>
        {items.map((it, n) => (
          <Reveal key={it.src} delay={(n % 3) * 0.06} className="gal-cell">
            <button className="gal-item" onClick={() => setI(n)} data-cursor="Expand" aria-label={`Open image: ${it.alt}`}>
              <img src={it.src} alt={it.alt} loading="lazy" decoding="async" />
              <span className="gal-ico"><Maximize2 size={16} /></span>
            </button>
            <p className="gal-cap">{it.caption}</p>
          </Reveal>
        ))}
      </div>
      <Lightbox items={items} index={i} onClose={() => setI(null)} onIndex={setI} />
    </>
  )
}
