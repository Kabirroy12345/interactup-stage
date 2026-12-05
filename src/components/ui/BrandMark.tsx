import { useState } from 'react'
import { SITE_META } from '../../data/site'

interface BrandMarkProps {
  size?: number
  showWordmark?: boolean
  compact?: boolean
}

export function BrandMark({ size = 34, showWordmark = true, compact = false }: BrandMarkProps) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {!imgFailed ? (
        <img
          src={SITE_META.logoPath}
          alt="InteractUp logo"
          width={size}
          height={size}
          onError={() => setImgFailed(true)}
          className="rounded-lg object-contain bg-[var(--bg-subtle)] p-0.5 border border-[var(--border-hairline)]"
          style={{ width: size, height: size }}
        />
      ) : (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="rounded-lg"
        >
          <rect width="64" height="64" rx="14" fill="var(--bg-subtle)" />
          <rect x="18" y="26" width="5" height="12" rx="2.5" fill="var(--accent-stage)" />
          <rect x="29" y="16" width="5" height="32" rx="2.5" fill="var(--accent-gold)" />
          <rect x="40" y="22" width="5" height="20" rx="2.5" fill="var(--accent-stage)" />
        </svg>
      )}
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className="font-display font-extrabold tracking-tight text-[var(--text-primary)]"
            style={{ fontSize: compact ? '1rem' : '1.12rem' }}
          >
            INTERACT<span className="text-[var(--accent-stage)]">UP</span>
          </span>
          {!compact && (
            <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[var(--text-muted)] mt-0.5">
              National NGO
            </span>
          )}
        </span>
      )}
    </span>
  )
}
