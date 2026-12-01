import { useRef } from 'react'
import { gsap } from '../lib/app'
import { useIsoLayout } from '../lib/hooks'
import { projects } from '../data/content'
import Split from '../components/Split'
import TLink from '../components/TLink'
import Icon from '../components/Icon'

export default function Projects() {
  const section = useRef(null), track = useRef(null), prog = useRef(null)

  useIsoLayout(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 960px) and (prefers-reduced-motion: no-preference)', () => {
      const dist = () => Math.max(0, track.current.scrollWidth - window.innerWidth)
      const tween = gsap.to(track.current, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: section.current, pin: true, scrub: 0.7, start: 'top top', end: () => '+=' + dist(), invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (s) => { if (prog.current) prog.current.style.transform = `scaleX(${s.progress})` },
        },
      })
      track.current.querySelectorAll('.pcard-media img').forEach((im) => {
        gsap.fromTo(im, { xPercent: -7 }, { xPercent: 7, ease: 'none', scrollTrigger: { trigger: im.closest('.pcard'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } })
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="projects" className="projects" ref={section}>
      <div className="proj-track" ref={track}>
        <div className="proj-intro">
          <p className="eyebrow">03 · Featured Projects</p>
          <h2 className="display"><Split text="Selected work, built end to end." /></h2>
          <p className="proj-note">Three projects across web development, databases and geospatial analysis. Scroll sideways, then open any case study.</p>
          <span className="drag-hint" aria-hidden="true">Scroll <Icon name="right" size={16} /></span>
        </div>
        {projects.map((p) => (
          <article className="pcard" key={p.slug} data-cursor="View">
            <TLink to={`/project/${p.slug}`} className="pcard-link" aria-label={`Open case study: ${p.title}`}>
              <div className="pcard-media">
                <img src={p.cover} alt="" loading="lazy" decoding="async" />
                <span className="pcard-num">{p.index}</span>
              </div>
              <div className="pcard-body">
                <p className="pcard-kind">{p.kind}</p>
                <h3>{p.title}</h3>
                <p className="pcard-sum">{p.summary}</p>
                <ul className="tags">{p.tags.slice(0, 5).map((t) => <li key={t}>{t}</li>)}</ul>
                <span className="pcard-go">View case study <Icon name="up" size={18} /></span>
              </div>
            </TLink>
          </article>
        ))}
        <div className="proj-end"><p>More case studies as they ship.</p><TLink section="research" className="btn btn-ghost">Next: Research</TLink></div>
      </div>
      <div className="proj-progress" aria-hidden="true"><i ref={prog} /></div>
    </section>
  )
}
