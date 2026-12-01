import { useLocation, useNavigate } from 'react-router-dom'
import { runTransition, scrollToId } from '../lib/app'

/** Internal link with the contour wipe transition. `to` is a route; `section` scrolls on the home page. */
export default function TLink({ to = '/', section, className = '', children, onClick, ...rest }) {
  const navigate = useNavigate()
  const loc = useLocation()
  // HashRouter owns the URL hash. Preserve a useful route URL for modifier-clicks,
  // and encode section destinations as a home-route query so they work in new tabs.
  const href = section ? `#/?section=${encodeURIComponent(section)}` : `#${to}`
  const handle = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return
    e.preventDefault()
    onClick && onClick(e)
    if (section) {
      if (loc.pathname === '/') scrollToId(section)
      else runTransition(() => navigate('/', { state: { scrollTo: section } }))
      return
    }
    if (loc.pathname === to) {
      if (to === '/') scrollToId('home')
      return
    }
    runTransition(() => navigate(to))
  }
  return <a href={href} className={className} onClick={handle} {...rest}>{children}</a>
}
