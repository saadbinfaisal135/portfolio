import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { isCoarse, prefersReduced } from '../lib/app'

THREE.ColorManagement.enabled = false

const vert = /* glsl */ `
uniform float uTime; uniform vec2 uMouse; uniform float uHill;
varying float vH; varying vec2 vUv;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y); }
float fbm(vec2 p){ float v = 0.0, a = 0.5; for(int i=0;i<5;i++){ v += a*noise(p); p = p*2.03 + vec2(17.0, 9.0); a *= 0.5; } return v; }
float height(vec2 p){
  vec2 q = p*0.17 + vec2(uTime*0.012, uTime*0.007);
  float h = fbm(q) + 0.35*fbm(q*2.6 + 5.0);
  float d = length(p - uMouse);
  h += uHill * 0.95 * exp(-d*d*0.32);
  return h;
}
void main(){
  vec3 pos = position;
  float h = height(pos.xy);
  pos.z = h * 2.4;
  vH = h; vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}`

const frag = /* glsl */ `
uniform vec3 uBg; uniform vec3 uLine; uniform vec3 uAccent; uniform vec3 uFill; uniform float uLevels;
varying float vH; varying vec2 vUv;
void main(){
  float lv = vH * uLevels;
  float w = fwidth(lv) + 1e-4;
  float minor = 1.0 - clamp(abs(fract(lv - 0.5) - 0.5) / (w * 1.1), 0.0, 1.0);
  float lv5 = lv / 5.0; float w5 = fwidth(lv5) + 1e-4;
  float major = 1.0 - clamp(abs(fract(lv5 - 0.5) - 0.5) / (w5 * 1.9), 0.0, 1.0);
  float shade = smoothstep(0.25, 1.35, vH);
  vec3 col = mix(uBg, uFill, shade * 1.0);
  col = mix(col, uLine, minor * 0.62);
  col = mix(col, uAccent, major * 0.85);
  float peak = smoothstep(1.05, 1.5, vH);
  col = mix(col, uAccent, peak * 0.18);
  float edge = distance(vUv, vec2(0.5)) * 2.0;
  float alpha = 1.0 - smoothstep(0.62, 0.98, edge);
  gl_FragColor = vec4(col, alpha);
}`

const css = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || '#000'

export default function Scene() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' })
    } catch (e) {
      canvas.style.display = 'none'
      return
    }
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace
    const coarse = isCoarse()
    const reduced = prefersReduced()
    const seg = coarse ? 120 : 220

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80)
    const colors = () => ({
      bg: new THREE.Color(css('--bg')), line: new THREE.Color(css('--contour')),
      accent: new THREE.Color(css('--accent')), fill: new THREE.Color(css('--terrain-fill')),
    })
    const c0 = colors()
    const uniforms = {
      uTime: { value: 0 }, uMouse: { value: new THREE.Vector2(0, 0) }, uHill: { value: 0.4 }, uLevels: { value: 20 },
      uBg: { value: c0.bg }, uLine: { value: c0.line }, uAccent: { value: c0.accent }, uFill: { value: c0.fill },
    }
    const geo = new THREE.PlaneGeometry(18, 18, seg, seg)
    const mat = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms, transparent: true })
    const mesh = new THREE.Mesh(geo, mat)
    mesh.rotation.x = -Math.PI / 2
    scene.add(mesh)

    const target = { ...c0 }
    const observer = new MutationObserver(() => {
      Object.assign(target, colors())
      // During the circular theme reveal, show the new colours immediately (one frame) so the snapshot is correct.
      if (document.documentElement.classList.contains('theme-switching')) {
        uniforms.uBg.value.copy(target.bg); uniforms.uLine.value.copy(target.line)
        uniforms.uAccent.value.copy(target.accent); uniforms.uFill.value.copy(target.fill)
        renderer.render(scene, camera)
      }
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    const ray = new THREE.Raycaster()
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -3.6)
    const hit = new THREE.Vector3()
    const ndc = new THREE.Vector2(0, 0)
    let pointerAt = 0
    const onMove = (e) => {
      ndc.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1)
      pointerAt = performance.now()
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    const resize = () => {
      const w = window.innerWidth, h = window.innerHeight
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarse ? 1.25 : 1.6))
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    window.addEventListener('resize', resize)

    const mouseTarget = new THREE.Vector2()
    let raf = 0, t = 0, last = performance.now(), lastRender = 0, hill = 0.4
    let paused = document.documentElement.classList.contains('is-loading')
    const frameInterval = coarse ? 1000 / 24 : 1000 / 30
    const lerp = (a, b, k) => a + (b - a) * k

    const frame = (now) => {
      raf = 0
      if (paused || document.hidden) return
      raf = requestAnimationFrame(frame)
      if (now - lastRender < frameInterval) return
      lastRender = now
      const dt = Math.min(0.05, (now - last) / 1000); last = now
      if (!reduced) t += dt
      const vh = window.innerHeight
      const maxS = Math.max(1, document.documentElement.scrollHeight - vh)
      const p = Math.min(1, window.scrollY / maxS)
      const home = document.body.dataset.page !== 'detail'

      // camera drifts and lowers as the page scrolls
      const camY = lerp(6.4, 3.6, p), camZ = lerp(7.4, 5.2, p)
      camera.position.set(Math.sin(t * 0.07) * 0.5, camY, camZ)
      camera.lookAt(0, 0.4, -p * 1.8)
      mesh.rotation.z = p * 1.1 + t * 0.008

      // pointer hill (touch devices wander on their own)
      if (coarse || performance.now() - pointerAt > 4000) {
        ndc.set(Math.sin(t * 0.25) * 0.55, Math.cos(t * 0.19) * 0.3 - 0.1)
      }
      ray.setFromCamera(ndc, camera)
      if (ray.ray.intersectPlane(plane, hit)) {
        mesh.worldToLocal(hit)
        mouseTarget.set(hit.x, hit.y)
      }
      uniforms.uMouse.value.lerp(mouseTarget, 0.08)
      hill = lerp(hill, performance.now() - pointerAt < 1500 || coarse ? 1 : 0.55, 0.03)
      uniforms.uHill.value = hill
      uniforms.uTime.value = t

      for (const k of ['bg', 'line', 'accent', 'fill']) {
        const u = { bg: 'uBg', line: 'uLine', accent: 'uAccent', fill: 'uFill' }[k]
        uniforms[u].value.lerp(target[k], 0.12)
      }
      const dim = home ? lerp(1, 0.42, Math.min(1, (window.scrollY / vh) * 1.2)) : 0.34
      canvas.style.opacity = dim.toFixed(3)
      renderer.render(scene, camera)
    }
    const schedule = () => {
      if (!paused && !document.hidden && !raf) raf = requestAnimationFrame(frame)
    }
    const syncLoading = () => {
      const cl = document.documentElement.classList
      const nextPaused = cl.contains('is-loading') || cl.contains('theme-switching')
      if (paused === nextPaused) return
      paused = nextPaused
      if (paused) {
        cancelAnimationFrame(raf)
        raf = 0
      } else {
        last = performance.now()
        lastRender = 0
        schedule()
      }
    }
    const loaderObserver = new MutationObserver(syncLoading)
    loaderObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    schedule()

    const onVis = () => {
      last = performance.now()
      if (document.hidden) {
        cancelAnimationFrame(raf)
        raf = 0
      } else {
        syncLoading()
        schedule()
      }
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      loaderObserver.disconnect()
      observer.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVis)
      geo.dispose(); mat.dispose(); renderer.dispose()
    }
  }, [])

  return <canvas ref={ref} className="scene" aria-hidden="true" />
}
