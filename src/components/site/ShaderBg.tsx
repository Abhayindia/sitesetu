// Animated WebGL gradient (ShaderGradient, shadergradient.co) behind a section.
// three.js is code-split and only loaded when WebGL is available, the page is not inside an iframe,
// the visitor has not asked for reduced motion and is not on data-saver. Otherwise: the CSS aura.
import { lazy, Suspense, useEffect, useState } from 'react'
import { prefersReducedMotion } from './SmoothScroll'

const Gradient = lazy(() => import('./ShaderGradientScene'))

export type ShaderPreset = { color1: string; color2: string; color3: string; speed?: number; strength?: number; density?: number }

function canUseWebGL() {
  if (typeof window === 'undefined' || window.self !== window.top) return false
  if (prefersReducedMotion()) return false
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return false
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false }
}

export function ShaderBg({ preset, className = '' }: { preset: ShaderPreset; className?: string }) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!canUseWebGL()) return
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback
    if (idle) idle(() => setOn(true)); else setTimeout(() => setOn(true), 300)
  }, [])
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div className="aura"><span /><span /><span /></div>
      {on && (
        <Suspense fallback={null}>
          <div className="absolute inset-0 animate-[fadein_1.6s_ease_forwards] opacity-0">
            <Gradient {...preset} />
          </div>
        </Suspense>
      )}
      <style>{'@keyframes fadein{to{opacity:1}}'}</style>
    </div>
  )
}
