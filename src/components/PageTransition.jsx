import { useEffect, useRef } from 'react'
import { gsap, prefersReduced, setTransition, getLenis } from '../lib/app'

export default function PageTransition() {
  const el = useRef(null)
  useEffect(() => {
    let busy = false
    setTransition((fn) => {
      if (busy) return
      if (prefersReduced()) { fn(); window.scrollTo(0, 0); return }
      busy = true
      const node = el.current
      gsap.set(node, { yPercent: 100, display: 'block' })
      gsap.timeline({ onComplete: () => { gsap.set(node, { display: 'none' }); busy = false } })
        .to(node, { yPercent: 0, duration: 0.65, ease: 'power4.inOut' })
        .add(() => { fn(); const l = getLenis(); l ? l.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0) })
        .to(node, { yPercent: -100, duration: 0.7, ease: 'power4.inOut' }, '+=0.12')
    })
    return () => setTransition(null)
  }, [])
  return (
    <div className="wipe" ref={el} aria-hidden="true">
      <svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path key={i} d={`M-20 ${60 + i * 48} C 150 ${20 + i * 48}, 260 ${120 + i * 40}, 400 ${70 + i * 46} S 680 ${10 + i * 52}, 820 ${80 + i * 44}`} />
        ))}
      </svg>
      <span>SBF</span>
    </div>
  )
}
