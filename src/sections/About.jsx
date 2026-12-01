import { useRef } from 'react'
import { gsap, ScrollTrigger, prefersReduced } from '../lib/app'
import { useIsoLayout } from '../lib/hooks'
import { about } from '../data/content'
import Split from '../components/Split'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'

export default function About() {
  const lead = useRef(null)
  useIsoLayout(() => {
    if (prefersReduced() || !lead.current) return
    const words = lead.current.querySelectorAll('.sw')
    const tween = gsap.fromTo(words, { opacity: 0.14 }, { opacity: 1, ease: 'none', stagger: 0.1,
      scrollTrigger: { trigger: lead.current, start: 'top 80%', end: 'bottom 45%', scrub: true } })
    return () => { tween.scrollTrigger && tween.scrollTrigger.kill(); tween.kill() }
  }, [])

  const [first, ...rest] = about.paragraphs
  return (
    <section id="about" className="section about">
      <div className="wrap">
        <p className="eyebrow">01 · About</p>
        <h2 className="display"><Split text={about.headline} /></h2>
        <p className="lead" ref={lead}>{first.split(' ').map((w, i) => <span className="sw" key={i}>{w} </span>)}</p>
        <div className="about-cols">
          {rest.map((p, i) => <Reveal as="p" key={i} delay={i * 0.06} className="about-p">{p}</Reveal>)}
        </div>
        <div className="interests">
          {about.interests.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.1} className="interest" data-cursor="">
              <span className="int-ico"><Icon name={it.icon} size={22} /></span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
              <span className="int-n">0{i + 1}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
