import { useEffect, useRef, useState } from 'react'

interface StatCounterProps {
  value: number
  suffix?: string
  accent?: 'stage' | 'gold'
}

const GLYPHS = '0123456789#%'

/**
 * Scramble / Decode Stat Counter
 * Decodes smoothly from kinetic glyphs to the verified InteractUp metric on viewport entry.
 * Static immediately under prefers-reduced-motion.
 */
export function StatCounter({ value, suffix = '', accent = 'stage' }: StatCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const finalStr = value.toLocaleString('en-IN')
  const [display, setDisplay] = useState(finalStr)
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

        const duration = 900
        const start = performance.now()
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration)
          const settledCount = Math.floor(progress * finalStr.length)

          let out = ''
          for (let i = 0; i < finalStr.length; i++) {
            const ch = finalStr[i]
            if (ch === ',' || i < settledCount) {
              out += ch
            } else {
              out += GLYPHS[Math.floor((now / 28 + i * 7) % GLYPHS.length)]
            }
          }
          setDisplay(progress >= 1 ? finalStr : out)
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.25 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [finalStr, hasAnimated])

  return (
    <span
      ref={ref}
      className="font-display font-extrabold tracking-tight font-mono-tech"
      style={{
        fontSize: 'clamp(2rem, 3.6vw, 3rem)',
        color: accent === 'gold' ? 'var(--accent-gold)' : 'var(--accent-stage)',
      }}
    >
      {display}
      {suffix}
    </span>
  )
}
