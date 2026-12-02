// A live website shown inside a frame, scaled down from its real width (a real preview, not a mock).
import { useEffect, useRef } from 'react'

export function LivePreview({ src, title, width = 1280, lazy = true, className = '' }: { src: string; title: string; width?: number; lazy?: boolean; className?: string }) {
  const box = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  useEffect(() => {
    const b = box.current, f = frame.current
    if (!b || !f) return
    const fit = () => {
      const w = b.clientWidth > width ? 1280 : width // a phone preview in a wide frame shows the desktop layout
      const s = b.clientWidth / w
      if (!s) return
      f.style.width = `${w}px`
      f.style.height = `${Math.ceil(b.clientHeight / s)}px`
      f.style.transform = `scale(${s})`
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(b)
    return () => ro.disconnect()
  }, [width])
  return (
    <div ref={box} className={`relative overflow-hidden bg-white ${className}`}>
      <iframe ref={frame} src={src} title={title} tabIndex={-1} loading={lazy ? 'lazy' : 'eager'} className="pointer-events-none absolute left-0 top-0 origin-top-left border-0" />
    </div>
  )
}
