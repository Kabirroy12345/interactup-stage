import { useEffect, useRef, useState } from 'react'

interface StatCounterProps {
  value: number
  suffix?: string
  accent?: 'stage' | 'gold'
}

export function StatCounter({ value, suffix = '', accent = 'stage' }: StatCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const [display, setDisplay] = useState(value)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || hasAnimated) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setHasAnimated(true)
        observer.disconnect()

        const duration = 950
        const start = performance.now()
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - progress, 3)
          setDisplay(Math.round(value * eased))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.25 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [value, hasAnimated])

  return (
    <span
      ref={ref}
      className="font-display font-extrabold tracking-tight"
      style={{
        fontSize: 'clamp(2rem, 3.6vw, 3rem)',
        color: accent === 'gold' ? 'var(--accent-gold)' : 'var(--accent-stage)',
      }}
    >
      {display.toLocaleString('en-IN')}
      {suffix}
    </span>
  )
}
