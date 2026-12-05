import { useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { soundEngine, triggerHaptic } from '../../utils/soundEngine'

type Variant = 'primary' | 'gold' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface MagneticButtonProps {
  children: ReactNode
  to?: string
  href?: string
  external?: boolean
  onClick?: () => void
  variant?: Variant
  size?: Size
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
  ariaLabel?: string
}

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    'bg-[var(--accent-stage)] text-[var(--text-inverse)] font-bold hover:bg-[var(--accent-stage-hover)] shadow-[0_10px_28px_-12px_var(--accent-stage-glow)]',
  gold:
    'bg-[var(--accent-gold)] text-[#060911] font-bold hover:bg-[var(--accent-gold-hover)] shadow-[0_10px_28px_-12px_var(--accent-gold-glow)]',
  outline:
    'bg-transparent text-[var(--text-primary)] border border-[var(--border-strong)] hover:border-[var(--accent-stage)] hover:bg-[var(--accent-stage-soft)] font-semibold',
  ghost:
    'bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--accent-stage-soft)] hover:text-[var(--accent-stage)] font-semibold',
}

const SIZE_CLASSES: Record<Size, string> = {
  sm: 'px-3.5 py-2 text-xs gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-6 py-3.5 text-sm sm:text-base gap-2.5',
}

export function MagneticButton({
  children,
  to,
  href,
  external,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (disabled) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6
    setOffset({ x: dx, y: dy })
  }

  const reset = () => setOffset({ x: 0, y: 0 })

  const handleClick = () => {
    soundEngine.playPop()
    triggerHaptic(8)
    onClick?.()
  }

  const baseClass = `inline-flex items-center justify-center rounded-full transition-all duration-200 cursor-pointer select-none disabled:opacity-45 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`
  const style =
    offset.x !== 0 || offset.y !== 0
      ? { transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)` }
      : undefined

  if (href || (to && (to.startsWith('http') || to.startsWith('mailto:')))) {
    const url = href ?? to!
    const isMail = url.startsWith('mailto:')
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={url}
        target={external || !isMail ? '_blank' : undefined}
        rel={external || !isMail ? 'noopener noreferrer' : undefined}
        onClick={handleClick}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        aria-label={ariaLabel}
        style={style}
        className={baseClass}
      >
        {children}
      </a>
    )
  }

  if (to && to.startsWith('#')) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={to}
        onClick={handleClick}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        aria-label={ariaLabel}
        style={style}
        className={baseClass}
      >
        {children}
      </a>
    )
  }

  if (to) {
    return (
      <Link
        ref={ref as React.RefObject<HTMLAnchorElement>}
        to={to}
        onClick={handleClick}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        aria-label={ariaLabel}
        style={style}
        className={baseClass}
      >
        {children}
      </Link>
    )
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      aria-label={ariaLabel}
      style={style}
      className={baseClass}
    >
      {children}
    </button>
  )
}
