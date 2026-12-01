import { useEffect, useState } from 'react'
import { profile, contact } from '../data/content'
import Split from '../components/Split'
import Magnetic from '../components/Magnetic'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import { scrollToId } from '../lib/app'

export default function Contact() {
  const [phone, setPhone] = useState(false)
  const [copied, setCopied] = useState(false)
  const [time, setTime] = useState('')
  useEffect(() => {
    const f = () => setTime(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Karachi' }).format(new Date()))
    f(); const id = setInterval(f, 30000); return () => clearInterval(id)
  }, [])
  const copy = async () => {
    try {
      if (navigator.clipboard?.writeText && window.isSecureContext) {
        await navigator.clipboard.writeText(profile.email)
      } else {
        const field = document.createElement('textarea')
        field.value = profile.email
        field.setAttribute('readonly', '')
        field.style.position = 'fixed'
        field.style.opacity = '0'
        document.body.appendChild(field)
        field.select()
        const copied = document.execCommand('copy')
        field.remove()
        if (!copied) throw new Error('Clipboard copy unavailable')
      }
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch (e) {
      window.location.href = `mailto:${profile.email}`
    }
  }
  return (
    <section id="contact" className="section contact">
      <svg className="contact-rings" viewBox="0 0 600 600" aria-hidden="true">{[280, 230, 180, 130, 80].map((r) => <circle key={r} cx="300" cy="300" r={r} />)}</svg>
      <div className="wrap">
        <p className="eyebrow">06 · Contact</p>
        <h2 className="mega"><Split text={contact.headline} mode="words" /></h2>
        <p className="contact-text">{contact.text}</p>
        <Reveal className="contact-actions">
          <Magnetic><a className="btn btn-primary btn-lg" href={`mailto:${profile.email}`} data-cursor="Email"><Icon name="mail" size={20} />{profile.email}</a></Magnetic>
          <Magnetic><button className="btn btn-ghost btn-lg" onClick={copy}>{copied ? <><Icon name="check" size={18} />Copied</> : <><Icon name="copy" size={18} />Copy e-mail</>}</button></Magnetic>
        </Reveal>
        <Reveal className="contact-links" delay={0.1}>
          <a className="clink" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" />LinkedIn<Icon name="up" size={16} /></a>
          <a className="clink" href={profile.github} target="_blank" rel="noopener noreferrer"><Icon name="github" />GitHub<Icon name="up" size={16} /></a>
          {phone
            ? <a className="clink" href={`tel:${profile.phone.replace(/\s/g, '')}`}><Icon name="phone" />{profile.phone}</a>
            : <button className="clink" onClick={() => setPhone(true)}><Icon name="phone" />Show phone number</button>}
          {profile.showResume && <a className="clink" href={profile.resume} download><Icon name="download" />Résumé (PDF)</a>}
        </Reveal>
        <div className="foot">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>{profile.location} · {time} PKT</span>
          <button className="to-top" onClick={() => scrollToId('home')}>Back to top ↑</button>
        </div>
      </div>
    </section>
  )
}
