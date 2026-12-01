import { useRef } from 'react'
import { gsap, ScrollTrigger, prefersReduced } from '../lib/app'
import { useIsoLayout } from '../lib/hooks'

export default function Counter({ value, suffix = '' }) {
  const el = useRef(null)
  useIsoLayout(() => {
    if (prefersReduced()) { el.current.textContent = value + suffix; return }
    const o = { v: 0 }
    el.current.textContent = '0' + suffix
    const t = ScrollTrigger.create({ trigger: el.current, start: 'top 92%', once: true, onEnter: () => gsap.to(o, { v: value, duration: 1.6, ease: 'power2.out', onUpdate: () => { el.current.textContent = Math.round(o.v) + suffix } }) })
    return () => t.kill()
  }, [value])
  return <span ref={el}>{value}{suffix}</span>
}
