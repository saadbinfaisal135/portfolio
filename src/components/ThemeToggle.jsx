import { useEffect, useRef, useState } from 'react'
import { Sun, Moon } from 'lucide-react'
import { prefersReduced } from '../lib/app'

const deviceTheme = () =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'

const setMeta = (theme) => {
  const m = document.querySelector('meta[name="theme-color"]')
  if (m) m.setAttribute('content', theme === 'light' ? '#f5f3ec' : '#0b1011')
}

export default function ThemeToggle() {
  const timer = useRef(0)
  // Start with the device theme (index.html already applied it before first paint).
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute('data-theme') || deviceTheme())

  // If the device appearance changes, follow it. The user can still override with the button.
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const sync = () => {
      const next = media.matches ? 'dark' : 'light'
      document.documentElement.setAttribute('data-theme', next)
      setMeta(next)
      setTheme(next)
    }
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  const apply = (next) => {
    document.documentElement.setAttribute('data-theme', next)
    setMeta(next)
    setTheme(next)
  }

  const toggle = (e) => {
    const root = document.documentElement
    const next = theme === 'dark' ? 'light' : 'dark'
    // Fallback (no View Transitions / reduced motion): plain colour fade
    if (!document.startViewTransition || prefersReduced()) {
      root.classList.add('theme-anim')
      apply(next)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => root.classList.remove('theme-anim'), 500)
      return
    }
    const x = e.clientX || window.innerWidth - 40, y = e.clientY || 40
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    root.classList.add('theme-switching') // pauses the 3D background while the circle expands
    const t = document.startViewTransition(() => apply(next))
    const done = () => root.classList.remove('theme-switching')
    t.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 870, easing: 'cubic-bezier(.7,0,.2,1)', pseudoElement: '::view-transition-new(root)' }
      )
    }).catch(() => {})
    t.finished.then(done, done)
  }

  return (
    <button className="theme-btn" onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} title="Toggle theme">
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}
