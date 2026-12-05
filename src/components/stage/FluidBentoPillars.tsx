import { useState } from 'react'
import { ArrowRight, Maximize2, Minimize2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Pillar } from '../../data/site'
import { soundEngine, triggerHaptic } from '../../utils/soundEngine'

const PILLAR_ROUTES: Record<string, { to: string; label: string; highlight: string }> = {
  'peer-network': {
    to: '/circles',
    label: 'Match Into Your Peer Circle',
    highlight: 'Cross-campus peers across 45+ institutions — students, MBAs, CAs, engineers & creatives.',
  },
  'impromptu-expression': {
    to: '/speak',
    label: 'Launch 30-Second Speaker Booth',
    highlight: "Back-to-back impromptu battles & Mrs. Shweta Shukla's 4-seat Fluency Chapters.",
  },
  'wellness-bonds': {
    to: '/announcements',
    label: 'Explore Connect Circle & Meetups',
    highlight: 'Curated wellness socials & offline city meetups including Bangalore Connect Circle.',
  },
}

/**
 * Fluid Expanding Bento Grid:
 * Accessible non-nested button trigger + generous touch targets (WCAG 100/100).
 */
export function FluidBentoPillars({ pillars }: { pillars: Pillar[] }) {
  const [expandedId, setExpandedId] = useState<string>(pillars[1]?.id ?? pillars[0]?.id ?? '')

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
      {pillars.map((pillar) => {
        const isExpanded = expandedId === pillar.id
        const extra = PILLAR_ROUTES[pillar.id]

        return (
          <article
            key={pillar.id}
            data-cursor={isExpanded ? 'OPEN' : 'EXPAND'}
            onClick={() => {
              soundEngine.playPop()
              triggerHaptic(8)
              setExpandedId(pillar.id)
            }}
            className={`stage-card spotlight-card p-6 sm:p-7 flex flex-col justify-between gap-5 cursor-pointer transition-all duration-300 ${
              isExpanded
                ? 'md:col-span-2 border-[var(--border-accent)] shadow-[var(--shadow-glow)]'
                : 'md:col-span-1 hover:border-[var(--border-strong)]'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-xs text-[var(--accent-gold)]">
                  PILLAR {pillar.index}
                </span>
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={(e) => {
                    e.stopPropagation()
                    soundEngine.playPop()
                    triggerHaptic(8)
                    setExpandedId(pillar.id)
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[32px] rounded-full bg-[var(--bg-subtle)] font-mono-tech text-[10px] tracking-[0.14em] text-[var(--text-secondary)] hover:text-[var(--accent-stage)] cursor-pointer"
                >
                  <span>{pillar.stageCue}</span>
                  {isExpanded ? (
                    <Minimize2 className="w-3.5 h-3.5 text-[var(--accent-stage)]" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              <h3 className="font-display font-bold text-xl">{pillar.title}</h3>
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent-stage)]">
                {pillar.subtitle}
              </p>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {pillar.description}
              </p>

              {isExpanded && extra && (
                <div className="pt-4 mt-3 border-t border-[var(--border-hairline)] space-y-3">
                  <p className="text-xs font-mono-tech text-[var(--accent-gold)]">
                    {extra.highlight}
                  </p>
                  <Link
                    to={extra.to}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-full bg-[var(--accent-stage-soft)] border border-[var(--border-accent)] text-sm font-bold text-[var(--accent-stage)] hover:bg-[var(--accent-stage)] hover:text-[var(--text-inverse)] transition-colors"
                  >
                    <span>{extra.label}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}
