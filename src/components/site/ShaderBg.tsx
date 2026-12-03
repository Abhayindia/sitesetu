// Animated WebGL gradient (ShaderGradient, shadergradient.co) behind a section. It follows the performance rules in
// DESIGN-RULES.md section 2:
// - The CSS aura is the poster, so it paints first.
// - three.js is code-split and only fetched after window load, when the browser is idle.
// - The gradient is skipped on small screens, low-memory devices, reduced motion, data-saver, inside iframes and without
//   WebGL.
// - It pauses while scrolled out of view or while the tab is hidden.
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from './SmoothScroll'

const Gradient = lazy(() => import('./ShaderGradientScene'))

export type ShaderPreset = { color1: string; color2: string; color3: string; speed?: number; strength?: number; density?: number; playing?: boolean }

function canUseWebGL() {
  if (typeof window === 'undefined' || window.self !== window.top) return false
  if (prefersReducedMotion()) return false
  if (window.matchMedia('(max-width: 767px)').matches) return false
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number }
  if (nav.connection?.saveData) return false
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 4) return false
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false }
}

export function ShaderBg({ preset, className = '' }: { preset: ShaderPreset; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (!canUseWebGL()) return
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }
    const start = () => (w.requestIdleCallback ? w.requestIdleCallback(() => setOn(true), { timeout: 2500 }) : setTimeout(() => setOn(true), 800))
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => window.removeEventListener('load', start)
  }, [])

  useEffect(() => {
    if (!on || !ref.current) return
    let inView = true
    const sync = () => setVisible(inView && document.visibilityState === 'visible')
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync() })
    io.observe(ref.current)
    document.addEventListener('visibilitychange', sync)
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', sync) }
  }, [on])

  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`} style={{ background: preset.color3 }} aria-hidden="true">
      <div className="aura"><span /><span /><span /></div>
      {on && (
        <Suspense fallback={null}>
          <div className="absolute inset-0 animate-[fadein_1.6s_ease_forwards] opacity-0">
            <Gradient {...preset} playing={visible} />
          </div>
        </Suspense>
      )}
      <style>{'@keyframes fadein{to{opacity:1}}'}</style>
    </div>
  )
}
