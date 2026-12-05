import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Radio } from 'lucide-react'
import { STAGE_CHAPTERS } from '../../data/site'
import { MagneticButton } from '../ui/MagneticButton'

/**
 * Scroll-Driven 6-Chapter Stage Story:
 * - Pinned Left Stage Monitor
 * - Scroll-Drawn SVG Signal Cable linking all 6 chapters
 * - Sticky Stacking Cards on desktop where earlier chapters softly scale back
 */
export function StageScrollStory() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [drawProgress, setDrawProgress] = useState(0)
  const cardRefs = useRef<Array<HTMLElement | null>>([])

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    cardRefs.current.forEach((el, idx) => {
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveIndex(idx)
        },
        { rootMargin: '-30% 0px -48% 0px', threshold: 0.1 },
      )
      obs.observe(el)
      observers.push(obs)
    })

    const onScroll = () => {
      const sec = sectionRef.current
      if (!sec) return
      const rect = sec.getBoundingClientRect()
      const total = Math.max(1, rect.height - window.innerHeight * 0.55)
      const scrolled = Math.min(total, Math.max(0, -rect.top + window.innerHeight * 0.25))
      setDrawProgress(scrolled / total)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observers.forEach((o) => o.disconnect())
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const active = STAGE_CHAPTERS[activeIndex] ?? STAGE_CHAPTERS[0]
  const pathLength = 600
  const dashOffset = pathLength * (1 - drawProgress)

  return (
    <section
      ref={sectionRef}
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
                  className="font-display font-extrabold tracking-tight transition-colors duration-300"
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

          {/* Right: Scroll-Drawn SVG Signal Spine + Sticky Stacking Cards */}
          <div className="lg:col-span-7 relative pl-0 sm:pl-8">
            {/* Scroll-Drawn SVG Signal Path */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 600"
              preserveAspectRatio="none"
              className="hidden sm:block absolute left-0 top-4 bottom-4 w-5 h-[calc(100%-2rem)] pointer-events-none"
            >
              <path
                d="M12 0 C 20 100, 4 200, 12 300 C 20 400, 4 500, 12 600"
                fill="none"
                stroke="var(--border-hairline)"
                strokeWidth="2"
              />
              <path
                d="M12 0 C 20 100, 4 200, 12 300 C 20 400, 4 500, 12 600"
                fill="none"
                stroke="url(#stageCableGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={pathLength}
                strokeDashoffset={dashOffset}
              />
              <defs>
                <linearGradient id="stageCableGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent-stage)" />
                  <stop offset="100%" stopColor="var(--accent-gold)" />
                </linearGradient>
              </defs>
            </svg>

            <div className="space-y-6">
              {STAGE_CHAPTERS.map((chapter, idx) => {
                const isActive = idx === activeIndex
                const isPassed = idx < activeIndex
                return (
                  <article
                    key={chapter.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el
                    }}
                    style={{
                      top: `${96 + idx * 14}px`,
                    }}
                    className={`stage-card lg:sticky p-6 sm:p-8 transition-all duration-300 ${
                      isActive
                        ? 'border-[var(--border-accent)] shadow-[var(--shadow-glow)] scale-100 opacity-100'
                        : isPassed
                          ? 'lg:scale-[0.97] opacity-75'
                          : 'opacity-85 hover:opacity-100'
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
      </div>
    </section>
  )
}
