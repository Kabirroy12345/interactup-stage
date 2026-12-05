import { useRef, type ReactNode } from 'react'
import { soundEngine } from '../../utils/soundEngine'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
  cursorLabel?: string
  tilt?: boolean
  onClick?: () => void
}

/**
 * 3D Tilt + Cursor-Tracking Radial Spotlight Glare Card (inspired by React Bits / Aceternity).
 * Pure CSS custom properties + GPU transform — zero re-renders on mouse move!
 */
export function SpotlightCard({
  children,
  className = '',
  cursorLabel,
  tilt = true,
  onClick,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null)

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    el.style.setProperty('--mx', `${x}px`)
    el.style.setProperty('--my', `${y}px`)

    if (tilt && window.innerWidth >= 1024) {
      const rx = ((y / rect.height) - 0.5) * -7
      const ry = ((x / rect.width) - 0.5) * 7
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`
    }
  }

  const handleLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transform = ''
  }

  return (
    <div
      ref={ref}
      data-cursor={cursorLabel}
      onClick={onClick}
      onMouseEnter={() => soundEngine.playTick()}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`stage-card spotlight-card ${className}`}
    >
      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </div>
  )
}
