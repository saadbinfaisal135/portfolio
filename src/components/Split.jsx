import { useRef } from 'react'
import { gsap, ScrollTrigger, prefersReduced, useApp } from '../lib/app'
import { useIsoLayout } from '../lib/hooks'

/** Masked rise animation for words or characters. on="view" (scroll) or on="ready" (after loader). */
export default function Split({ text, as: Tag = 'span', className = '', mode = 'words', on = 'view', delay = 0, stagger, outline }) {
  const ref = useRef(null)
  const { ready } = useApp()
  const words = text.split(' ')

  useIsoLayout(() => {
    const el = ref.current
    if (!el) return
    if (prefersReduced()) { el.classList.add('is-in'); el.querySelectorAll('.wi').forEach((n) => (n.style.transform = 'none')); return }
    const targets = el.querySelectorAll('.wi')
    const st = stagger ?? (mode === 'chars' ? 0.025 : 0.06)
    const play = () => {
      el.classList.add('is-in')
      gsap.fromTo(targets, { yPercent: 115, rotate: 3 }, { yPercent: 0, rotate: 0, duration: 1.1, ease: 'power4.out', stagger: st, delay })
    }
    if (on === 'ready') {
      if (ready) play()
      return
    }
    const trig = ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: play })
    return () => trig.kill()
  }, [on === 'ready' ? ready : null, text])

  return (
    <Tag ref={ref} className={`split ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          {i > 0 ? ' ' : ''}
          <span className={`w ${outline && outline.includes(w) ? 'outline' : ''}`}>
            {mode === 'chars'
              ? [...w].map((c, j) => <span className="c" key={j}><span className="wi">{c}</span></span>)
              : <span className="c"><span className="wi">{w}</span></span>}
          </span>
        </span>
      ))}
    </Tag>
  )
}
