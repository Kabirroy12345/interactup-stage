import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Radio } from 'lucide-react'
import { STAGE_CHAPTERS } from '../../data/site'
import { MagneticButton } from '../ui/MagneticButton'

export function StageScrollStory() {
  const [activeIndex, setActiveIndex] = useState(0)
  const cardRefs = useRef<Array<HTMLElement | null>>([])

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    cardRefs.current.forEach((el, idx) => {
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveIndex(idx)
        },
        { rootMargin: '-32% 0px -45% 0px', threshold: 0.1 },
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const active = STAGE_CHAPTERS[activeIndex] ?? STAGE_CHAPTERS[0]

  return (
    <section
      id="stage-story"
      aria-labelledby="stage-story-heading"
      className="stage-section border-y border-[var(--border-hairline)] relative"
    >
      <div className="stage-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Pinned Left Stage Monitor */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-stage-soft)] border border-[var(--border-accent)] text-xs font-mono-tech uppercase tracking-[0.14em] text-[var(--accent-stage)]">
              <Radio className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Walk The Stage · 6 Chapters</span>
            </div>

            <h2
              id="stage-story-heading"
              className="font-display font-extrabold leading-[1.04]"
              style={{ fontSize: 'var(--text-h2)' }}
            >
              From first tremor to national stage.
            </h2>

            {/* Live Stage Arc Indicator */}
            <div className="stage-card p-6 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-65 pointer-events-none"
                style={{
                  background:
                    activeIndex >= 4 ? 'var(--spotlight-gold)' : 'var(--spotlight-beam)',
                }}
              />
              <div className="relative space-y-4">
                <div className="flex items-center justify-between text-xs font-mono-tech text-[var(--text-muted)]">
                  <span>{active.cue}</span>
                  <span>
                    {String(activeIndex + 1).padStart(2, '0')} / 06
                  </span>
                </div>

                <div
                  className="font-display font-extrabold tracking-tight"
                  style={{
                    fontSize: 'clamp(2.2rem, 4vw, 3.4rem)',
                    color: activeIndex >= 4 ? 'var(--accent-gold)' : 'var(--accent-stage)',
                  }}
                >
                  {active.step}
                </div>

                <p className="text-sm text-[var(--text-secondary)]">{active.proof}</p>

                {/* Step Pills */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {STAGE_CHAPTERS.map((ch, idx) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx)
                        cardRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                      }}
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        idx === activeIndex
                          ? 'bg-[var(--accent-stage)] text-[var(--text-inverse)]'
                          : idx < activeIndex
                            ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                            : 'bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {ch.step}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Scrolling Narrative Chapters */}
          <div className="lg:col-span-7 space-y-5">
            {STAGE_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex
              return (
                <article
                  key={chapter.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el
                  }}
                  className={`stage-card p-6 sm:p-8 transition-all duration-300 ${
                    isActive
                      ? 'border-[var(--border-accent)] shadow-[var(--shadow-glow)]'
                      : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-stage)]">
                      {chapter.cue} · {chapter.step}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[var(--bg-subtle)] text-[11px] font-medium text-[var(--text-secondary)]">
                      {chapter.proof}
                    </span>
                  </div>

                  <h3
                    className="font-display font-bold leading-snug mb-3"
                    style={{ fontSize: 'var(--text-h3)' }}
                  >
                    {chapter.title}
                  </h3>

                  <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed mb-5">
                    {chapter.narrative}
                  </p>

                  <MagneticButton to={chapter.ctaTo} variant={isActive ? 'primary' : 'outline'} size="sm">
                    <span>{chapter.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </MagneticButton>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
