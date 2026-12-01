import { useEffect, useRef, useState } from 'react'
import { Crosshair, SkipForward } from 'lucide-react'
import { prefersReduced } from '../lib/app'
import { profile } from '../data/content'

const initialPosition = { x: 25, y: 39 }

export default function Loader({ onDone }) {
  const stage = useRef(null)
  const satellite = useRef(null)
  const dock = useRef(null)
  const pointerStart = useRef(null)
  const positionRef = useRef(initialPosition)
  const stageSize = useRef(null)
  const dockTarget = useRef(null)
  const dockedRef = useRef(false)
  const launchedRef = useRef(false)
  const movedWithKeyboard = useRef(false)
  const timer = useRef(null)
  const [dragging, setDragging] = useState(false)
  const [near, setNear] = useState(false)
  const [docked, setDocked] = useState(false)
  const [launching, setLaunching] = useState(false)
  const [gone, setGone] = useState(false)
  const [status, setStatus] = useState('Drag the satellite to its docking station.')
  const reducedMotion = prefersReduced()

  const setSatellitePosition = (next) => {
    positionRef.current = next
    if (satellite.current) {
      satellite.current.style.left = `${next.x}%`
      satellite.current.style.top = `${next.y}%`
    }
  }

  const measureDockTarget = () => {
    const bounds = stage.current?.getBoundingClientRect()
    const dockRect = dock.current?.getBoundingClientRect()
    if (!bounds || !dockRect) return null
    stageSize.current = { width: bounds.width, height: bounds.height }
    dockTarget.current = {
      x: ((dockRect.left + dockRect.width / 2 - bounds.left) / bounds.width) * 100,
      y: ((dockRect.top + dockRect.height / 2 - bounds.top) / bounds.height) * 100,
    }
    return dockTarget.current
  }

  const clampPosition = (next, margins) => {
    const bounds = stageSize.current
    const size = margins || (bounds && satellite.current?.getBoundingClientRect())
    if (!bounds || !size) return next
    const xMargin = margins ? margins.x : (size.width / 2 / bounds.width) * 100
    const yMargin = margins ? margins.y : (size.height / 2 / bounds.height) * 100
    return {
      x: Math.max(xMargin, Math.min(100 - xMargin, next.x)),
      y: Math.max(yMargin, Math.min(100 - yMargin, next.y)),
    }
  }

  const getDockTarget = () => {
    return dockTarget.current || measureDockTarget()
  }

  const distanceToDock = (next) => {
    const bounds = stageSize.current
    const target = getDockTarget()
    if (!bounds || !target) return Infinity
    return Math.hypot((next.x - target.x) * bounds.width / 100, (next.y - target.y) * bounds.height / 100)
  }

  const finish = () => setGone(true)

  const launchPortfolio = (skipped) => {
    if (launchedRef.current) return
    launchedRef.current = true
    window.clearTimeout(timer.current)
    setLaunching(true)
    setStatus(skipped ? 'Opening portfolio…' : 'Docking confirmed · opening portfolio…')
    // Reveal the site the moment the loader starts leaving, so nav, background and hero arrive together.
    document.documentElement.classList.remove('is-loading')
    onDone()
    timer.current = window.setTimeout(finish, reducedMotion ? 120 : 900)
  }

  const dockSatellite = () => {
    if (dockedRef.current || launchedRef.current) return
    const target = getDockTarget()
    if (!target) return
    dockedRef.current = true
    pointerStart.current = null
    setDragging(false)
    setNear(true)
    setDocked(true)
    setSatellitePosition(target)
    setStatus('Satellite docked · preparing launch')
    timer.current = window.setTimeout(() => launchPortfolio(false), reducedMotion ? 150 : 850)
  }

  useEffect(() => {
    document.documentElement.classList.add('is-loading')
    measureDockTarget()
    const clampCurrentPosition = () => {
      measureDockTarget()
      if (!dockedRef.current) setSatellitePosition(clampPosition(positionRef.current))
      else {
        const target = getDockTarget()
        if (target) setSatellitePosition(target)
      }
    }
    window.addEventListener('resize', clampCurrentPosition)
    return () => {
      window.clearTimeout(timer.current)
      window.removeEventListener('resize', clampCurrentPosition)
      document.documentElement.classList.remove('is-loading')
    }
  }, [])

  const updateNearState = (next) => {
    const inRange = distanceToDock(next) <= 68
    setNear(inRange)
    if (!dockedRef.current && !launchedRef.current) {
      setStatus(inRange ? 'Docking range · securing satellite' : 'Drag the satellite to its docking station.')
    }
    return inRange
  }

  const handlePointerDown = (e) => {
    if (dockedRef.current || launchedRef.current) return
    e.preventDefault()
    measureDockTarget()
    const bounds = stageSize.current
    if (!bounds) return
    const satelliteRect = e.currentTarget.getBoundingClientRect()
    pointerStart.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      position: positionRef.current,
      distance: 0,
      width: bounds.width,
      height: bounds.height,
      margins: {
        x: (satelliteRect.width / 2 / bounds.width) * 100,
        y: (satelliteRect.height / 2 / bounds.height) * 100,
      },
    }
    setDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e) => {
    const start = pointerStart.current
    if (!start || start.id !== e.pointerId) return
    if (!start.width || !start.height) return
    const dx = e.clientX - start.x
    const dy = e.clientY - start.y
    start.distance = Math.hypot(dx, dy)
    const next = clampPosition({
      x: start.position.x + (dx / start.width) * 100,
      y: start.position.y + (dy / start.height) * 100,
    }, start.margins)
    setSatellitePosition(next)
    if (start.distance > 14 && updateNearState(next)) dockSatellite()
  }

  const handlePointerUp = (e) => {
    const start = pointerStart.current
    if (start && start.id === e.pointerId) {
      const current = positionRef.current
      if (!dockedRef.current && start.distance > 14 && distanceToDock(current) <= 68) dockSatellite()
      pointerStart.current = null
      setDragging(false)
    }
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
  }

  const handleSatelliteKeyDown = (e) => {
    const step = e.shiftKey ? 5 : 2
    let next = positionRef.current
    if (e.key === 'ArrowLeft') next = { ...next, x: next.x - step }
    else if (e.key === 'ArrowRight') next = { ...next, x: next.x + step }
    else if (e.key === 'ArrowUp') next = { ...next, y: next.y - step }
    else if (e.key === 'ArrowDown') next = { ...next, y: next.y + step }
    else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      if (near && movedWithKeyboard.current) dockSatellite()
      else setStatus('Use the arrow keys to move near the docking station.')
      return
    } else {
      return
    }
    e.preventDefault()
    movedWithKeyboard.current = true
    next = clampPosition(next)
    setSatellitePosition(next)
    updateNearState(next)
  }

  if (gone) return null
  return (
    <div
      className={`loader ${docked ? 'is-docked' : ''} ${launching ? 'is-launching' : ''} ${reducedMotion ? 'reduced-motion' : ''}`}
      ref={stage}
      role="dialog"
      aria-modal="true"
      aria-labelledby="mission-title"
    >
      <div className="ld-map">
        <div className="ld-map-grid" aria-hidden="true" />
        <svg className="ld-contours" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path d="M-50 160C110 45 235 270 390 160S650 55 810 160s250 105 410-15 245-40 300 20M-70 205c180-120 295 130 455 20S650 100 810 205s250 105 410-15 245-40 300 20M-90 250c200-120 315 130 475 20s265-125 425-20 250 105 410-15 245-40 300 20" />
          <path d="M-60 670c170-140 270 115 430 25s260-135 425-20 245 105 405-15 250-45 310 5M-85 720c190-145 290 105 455 20s260-135 425-20 245 105 405-15 250-45 310 5M-105 770c210-145 310 105 475 20s260-135 425-20 245 105 405-15 250-45 310 5" />
          <path d="M1150-50c-125 170 115 230 5 390s-100 220 40 315 65 180-15 300M1200-65c-125 190 115 250 5 410s-100 220 40 315 65 180-15 300M1250-80c-125 210 115 270 5 430s-100 220 40 315 65 180-15 300" />
        </svg>
        <div className="ld-coordinate ld-coordinate-a" aria-hidden="true">31°31' N<br />74°21' E</div>
        <div className="ld-coordinate ld-coordinate-b" aria-hidden="true">WGS 84<br />LIVE ORBIT</div>
        <div className="ld-map-marker" aria-hidden="true"><i /></div>
        <div className="ld-globe" aria-hidden="true">
          <svg viewBox="0 0 320 320" role="presentation">
            <defs>
              <radialGradient id="earth-ocean" cx="34%" cy="28%" r="76%">
                <stop offset="0%" stopColor="#153a62" />
                <stop offset="58%" stopColor="#0a1d35" />
                <stop offset="100%" stopColor="#030914" />
              </radialGradient>
              <radialGradient id="earth-shade" cx="35%" cy="32%" r="72%">
                <stop offset="48%" stopColor="#000" stopOpacity="0" />
                <stop offset="100%" stopColor="#000" stopOpacity=".82" />
              </radialGradient>
              <linearGradient id="earth-land" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--accent)" />
                <stop offset="100%" stopColor="#246eac" />
              </linearGradient>
              <pattern id="earth-texture" width="7" height="7" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r=".45" fill="var(--accent)" opacity=".32" />
                <path d="M0 5.5h7" stroke="#7ab8c0" strokeWidth=".35" opacity=".22" />
              </pattern>
              <clipPath id="earth-clip"><circle cx="160" cy="160" r="84" /></clipPath>
            </defs>
            <circle className="ld-atmosphere" cx="160" cy="160" r="91" />
            <circle cx="160" cy="160" r="84" fill="url(#earth-ocean)" />
            <g clipPath="url(#earth-clip)">
              <g className="ld-continents" fill="url(#earth-land)">
                <path d="M91 96l12-10 15 2 7 8 15 1 5 9-10 8-2 10-12 5-7 12-10-2-4-12-10-3-7-13 3-10z" />
                <path d="M127 139l12 4 9 13-3 13-7 8-3 17-8 17-7-8-2-20-7-13 4-16z" />
                <path d="M151 99l9-7 11 4 4 8-10 5-7-3z" />
                <path d="M167 111l13-8 20 4 10 8 15 3 12 12-4 9-12 2-7 11-13-3-8 8-9-5-7-12-12-2-4-10-12-5z" />
                <path d="M178 151l13 1 9 10-3 16-8 11-5 19-9 12-8-8 1-17-7-14 3-17z" />
                <path d="M225 193l12 3 7 9-7 8-12-3-5-8z" />
                <path d="M81 133l5-3 5 5-4 7-6-2z" />
              </g>
              <g className="ld-graticule">
                <ellipse cx="160" cy="160" rx="30" ry="84" />
                <ellipse cx="160" cy="160" rx="60" ry="84" />
                <path d="M78 137c44 18 120 18 164 0M76 160h168M78 183c44-18 120-18 164 0" />
              </g>
              <rect x="76" y="76" width="168" height="168" fill="url(#earth-texture)" opacity=".38" />
              <circle cx="160" cy="160" r="84" fill="url(#earth-shade)" />
            </g>
            <circle className="ld-globe-rim" cx="160" cy="160" r="84" />
          </svg>
        </div>

        <div
          className={`ld-dock ${near ? 'is-near' : ''} ${docked ? 'is-docked' : ''}`}
          ref={dock}
          aria-hidden="true"
        >
          <span className="ld-dock-orbit" />
          <span className="ld-dock-core"><Crosshair size={25} strokeWidth={1.4} /></span>
          <span className="ld-dock-label">Docking station</span>
        </div>
      </div>

      <div
        className={`ld-satellite ${dragging ? 'is-dragging' : ''} ${near ? 'is-near' : ''} ${docked ? 'is-docked' : ''}`}
        ref={satellite}
        role="button"
        tabIndex={launching ? -1 : 0}
        aria-label="Satellite. Drag toward the docking station, or use arrow keys to move."
        aria-describedby="mission-instruction"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleSatelliteKeyDown}
      >
        <svg viewBox="0 0 120 68" aria-hidden="true">
          <defs>
            <linearGradient id="panel-gradient" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#b6f5ee" />
              <stop offset="1" stopColor="#28759a" />
            </linearGradient>
            <linearGradient id="sat-body" x1="0" x2="1">
              <stop offset="0" stopColor="#dce8e7" />
              <stop offset=".5" stopColor="#79959b" />
              <stop offset="1" stopColor="#d9e8e5" />
            </linearGradient>
          </defs>
          <path d="M13 34h94M60 17v34" className="ld-sat-frame" />
          <g className="ld-sat-panel">
            <rect x="5" y="20" width="30" height="28" rx="2" fill="url(#panel-gradient)" />
            <path d="M12 20v28M20 20v28M28 20v28M5 29h30M5 39h30" />
          </g>
          <g className="ld-sat-panel ld-sat-panel-right">
            <rect x="85" y="20" width="30" height="28" rx="2" fill="url(#panel-gradient)" />
            <path d="M92 20v28M100 20v28M108 20v28M85 29h30M85 39h30" />
          </g>
          <path d="M53 28l-9-11M67 28l9-11" className="ld-sat-frame" />
          <rect x="47" y="23" width="26" height="25" rx="5" fill="url(#sat-body)" className="ld-sat-body" />
          <path d="M55 30h10M55 35h10M55 40h10" className="ld-sat-detail" />
          <path d="M60 23v-8l5-5" className="ld-sat-frame" />
          <circle cx="66" cy="9" r="3" className="ld-sat-light" />
        </svg>
        <span className="ld-satellite-glow" />
      </div>

      <header className="ld-header">
        <span className="ld-brand"><b>SBF</b><i /> GEOSPATIAL SYSTEMS</span>
        <span className="ld-header-coord">{profile.coords.lat.toFixed(4)}° N&nbsp; / &nbsp;{profile.coords.lon.toFixed(4)}° E</span>
      </header>

      <main className="ld-content">
        <p className="ld-kicker">MISSION CONTROL <i /> PORTFOLIO LAUNCH</p>
        <h1 className="ld-title" id="mission-title">Welcome to <span>{profile.name}'s portfolio</span></h1>
        <p className="ld-instruction" id="mission-instruction">Drag the satellite to the docking station to launch the portfolio.</p>
        <p className={`ld-status ${near ? 'is-near' : ''} ${docked ? 'is-docked' : ''}`} role="status" aria-live="polite">
          <i />{status}
        </p>
      </main>

      <footer className="ld-footer">
        <span className="ld-footer-meta">REMOTE SENSING <i /> GIS <i /> WEB TECHNOLOGY</span>
        <button className="ld-skip" type="button" onClick={() => launchPortfolio(true)} disabled={launching}>
          <SkipForward size={14} /> Skip mission
        </button>
      </footer>
    </div>
  )
}
