import { useRef } from 'react'
import { gsap, ScrollTrigger, prefersReduced } from '../lib/app'
import { useIsoLayout } from '../lib/hooks'

export default function Reveal({ as: Tag = 'div', y = 40, delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  useIsoLayout(() => {
    const el = ref.current
    if (!el || prefersReduced()) return
    const tween = gsap.fromTo(el, { y, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay, ease: 'power3.out', paused: true })
    const trig = ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => tween.play() })
    return () => { trig.kill(); tween.kill() }
  }, [])
  return <Tag ref={ref} className={className} {...rest}>{children}</Tag>
}
