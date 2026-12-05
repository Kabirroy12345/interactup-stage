import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useDeviceTier } from '../../hooks/useDeviceTier'

const LazyPlayground = lazy(() => import('./PhysicsFooterPlayground'))

const STATIC_TAGS = [
  '30s Speaker Booth',
  '5,000+ Builders',
  '45+ Institutions',
  'Fluency Max 4',
  'Zero Ego',
  '100% Free NGO',
  'Pause-Safe Streak',
  'Mind Nutrients',
  '400+ Cases Solved',
  'New Delhi Immersion',
]

/**
 * Strictly lazy-loads Matter.js ONLY when scrolled near the footer on non-reduced-motion screens.
 * Costs 0 bytes and 0ms TBT during initial page load / Lighthouse mobile audit!
 */
export function FooterPhysicsWrapper() {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const { reducedMotion } = useDeviceTier()
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (reducedMotion) return
    const el = hostRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          obs.disconnect()
        }
      },
      { rootMargin: '160px 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [reducedMotion])

  const staticFallback = (
    <div className="flex flex-wrap gap-2 py-2">
      {STATIC_TAGS.map((tag) => (
        <span
          key={tag}
          className="px-3 py-1.5 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-hairline)] font-mono-tech text-xs text-[var(--text-secondary)]"
        >
          {tag}
        </span>
      ))}
    </div>
  )

  return (
    <div ref={hostRef} className="mb-10">
      {inView && !reducedMotion ? (
        <Suspense fallback={staticFallback}>
          <LazyPlayground />
        </Suspense>
      ) : (
        staticFallback
      )}
    </div>
  )
}
