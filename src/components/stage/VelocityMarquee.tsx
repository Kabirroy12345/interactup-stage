import { useEffect, useRef } from 'react'

/**
 * Direction-Aware & Scroll-Velocity-Reactive Marquee
 * Speeds up smoothly as you scroll fast and reverses direction when scrolling upward.
 * Falls back to a clean static flex-wrap strip under prefers-reduced-motion.
 */
export function VelocityMarquee({ items }: { items: string[] }) {
  const trackRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let offset = 0
    let direction = -1
    let boost = 0
    let lastScrollY = window.scrollY
    let rafId = 0

    const onScroll = () => {
      const curr = window.scrollY
      const delta = curr - lastScrollY
      lastScrollY = curr
      if (Math.abs(delta) > 1) {
        direction = delta > 0 ? -1 : 1
        boost = Math.min(8, Math.abs(delta) * 0.16)
      }
    }

    const tick = () => {
      const halfWidth = track.scrollWidth / 2
      if (halfWidth > 0) {
        offset += direction * (0.75 + boost)
        if (offset <= -halfWidth) offset += halfWidth
        if (offset >= 0) offset -= halfWidth
        track.style.transform = `translate3d(${offset.toFixed(1)}px, 0, 0)`
      }
      boost *= 0.92
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <div
      aria-label="InteractUp movement highlights"
      className="border-y border-[var(--border-hairline)] bg-[var(--bg-elevated)] py-3.5 overflow-hidden"
    >
      <div
        ref={trackRef}
        className="flex w-max gap-8 items-center will-change-transform motion-reduce:flex-wrap motion-reduce:w-auto motion-reduce:justify-center"
      >
        {[...items, ...items].map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-3 text-xs sm:text-sm font-mono-tech uppercase tracking-[0.12em] text-[var(--text-secondary)] whitespace-nowrap px-3"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)]" aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
