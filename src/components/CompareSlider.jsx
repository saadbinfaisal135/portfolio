import { useRef, useState, useCallback } from 'react'

export default function CompareSlider({ before, after, labelBefore = '2000', labelAfter = '2024', caption }) {
  const box = useRef(null)
  const [pos, setPos] = useState(50)
  const dragging = useRef(false)
  const setFrom = useCallback((clientX) => {
    const r = box.current.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
  }, [])
  return (
    <figure className="compare">
      <div
        className="cmp-box" ref={box} data-cursor="Drag"
        onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture?.(e.pointerId); setFrom(e.clientX) }}
        onPointerMove={(e) => dragging.current && setFrom(e.clientX)}
        onPointerUp={(e) => { dragging.current = false; if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId) }}
        onPointerCancel={() => { dragging.current = false }}
      >
        <img src={after} alt={`Landsat composite of Lahore in ${labelAfter}`} draggable="false" />
        <img className="cmp-top" src={before} alt={`Landsat composite of Lahore in ${labelBefore}`} draggable="false" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
        <span className="cmp-tag l">{labelBefore}</span><span className="cmp-tag r">{labelAfter}</span>
        <div className="cmp-handle" style={{ left: `${pos}%` }}
          role="slider" tabIndex={0} aria-label="Compare years" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') { e.preventDefault(); setPos((p) => Math.max(0, p - 4)) }
            if (e.key === 'ArrowRight') { e.preventDefault(); setPos((p) => Math.min(100, p + 4)) }
            if (e.key === 'Home') { e.preventDefault(); setPos(0) }
            if (e.key === 'End') { e.preventDefault(); setPos(100) }
          }}>
          <span><b>‹</b><b>›</b></span>
        </div>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
