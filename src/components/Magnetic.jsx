import { useRef } from 'react'
import { useMagnetic } from '../lib/hooks'

export default function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null)
  useMagnetic(ref, strength)
  return <span ref={ref} className={`magnetic ${className}`}>{children}</span>
}
