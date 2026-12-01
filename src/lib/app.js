import { createContext, useContext } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }

export const AppCtx = createContext({ ready: false, lenis: null })
export const useApp = () => useContext(AppCtx)

export const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const isCoarse = () => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

// ---- page transition controller ----
let handler = null
export const setTransition = (fn) => { handler = fn }
export const runTransition = (fn) => (handler ? handler(fn) : fn())

// ---- scroll helper (works before and after Lenis exists) ----
let lenisRef = null
export const setLenis = (l) => { lenisRef = l }
export const getLenis = () => lenisRef
export const scrollToId = (id, offset) => {
  const el = document.getElementById(id)
  if (!el) return
  const nav = document.querySelector('.nav')
  const targetOffset = offset === undefined
    ? (id === 'home' ? 0 : (nav ? nav.getBoundingClientRect().height : 0))
    : offset
  if (lenisRef) lenisRef.scrollTo(el, { offset: targetOffset, duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) })
  else {
    const top = window.scrollY + el.getBoundingClientRect().top - targetOffset
    window.scrollTo({ top, behavior: prefersReduced() ? 'auto' : 'smooth' })
  }
}
