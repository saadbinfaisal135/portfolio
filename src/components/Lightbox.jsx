import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { getLenis } from '../lib/app'

export default function Lightbox({ items, index, onClose, onIndex }) {
  const closeBtn = useRef(null)
  const open = index !== null
  useEffect(() => {
    if (!open) return
    const l = getLenis(); l && l.stop(); document.body.style.overflow = 'hidden'
    closeBtn.current && closeBtn.current.focus()
    return () => { l && l.start(); document.body.style.overflow = '' }
  }, [open])
  useEffect(() => {
    if (!open) return
    const key = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onIndex((index + 1) % items.length)
      if (e.key === 'ArrowLeft') onIndex((index - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [open, index, items.length, onClose, onIndex])
  if (!open) return null
  const it = items[index]
  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={onClose}>
      <button ref={closeBtn} className="lb-btn lb-close" onClick={onClose} aria-label="Close"><X size={22} /></button>
      <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); onIndex((index - 1 + items.length) % items.length) }} aria-label="Previous image"><ChevronLeft size={26} /></button>
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={it.src} alt={it.alt} />
        <figcaption>{it.caption} <span>{index + 1} / {items.length}</span></figcaption>
      </figure>
      <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); onIndex((index + 1) % items.length) }} aria-label="Next image"><ChevronRight size={26} /></button>
    </div>,
    document.body
  )
}
