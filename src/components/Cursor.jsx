import { useEffect, useRef } from 'react'
import { gsap, isCoarse, prefersReduced } from '../lib/app'

export default function Cursor() {
  const dot = useRef(null), ring = useRef(null), label = useRef(null)

  useEffect(() => {
    if (isCoarse() || prefersReduced()) return
    document.documentElement.classList.add('has-cursor')
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' })
    const move = (e) => {
      if (document.documentElement.classList.contains('is-loading')) return
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); ring.current.classList.add('on'); dot.current.classList.add('on')
    }
    const over = (e) => {
      if (document.documentElement.classList.contains('is-loading')) return
      const t = e.target.closest ? e.target.closest('[data-cursor], a, button, input, [role="slider"]') : null
      const r = ring.current
      r.classList.toggle('hover', !!t)
      const txt = t && t.getAttribute('data-cursor')
      label.current.textContent = txt || ''
      r.classList.toggle('label', !!txt)
    }
    const down = () => ring.current.classList.add('down')
    const up = () => ring.current.classList.remove('down')
    const leave = () => { ring.current.classList.remove('on'); dot.current.classList.remove('on') }
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerover', over)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.documentElement.addEventListener('mouseleave', leave)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('mouseleave', leave)
    }
  }, [])

  return (
    <>
      <div className="cursor-ring" ref={ring} aria-hidden="true"><span ref={label} /></div>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
    </>
  )
}
