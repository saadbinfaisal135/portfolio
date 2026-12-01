import { profile } from '../data/content'
import TLink from './TLink'

export default function Footer() {
  return (
    <footer className="mini-foot">
      <div className="wrap">
        <TLink section="contact" className="mega-link" data-cursor="Contact">Let's build something meaningful.</TLink>
        <div className="foot">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <TLink to="/" className="to-top">Back to portfolio</TLink>
        </div>
      </div>
    </footer>
  )
}
