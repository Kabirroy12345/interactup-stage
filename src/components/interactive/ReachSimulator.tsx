import { useMemo, useState } from 'react'
import { Activity, Sliders, Sparkles } from 'lucide-react'

/**
 * Interactive Impact & Reach Projection Simulator (for /impact)
 * Sliders drive live odometer metrics & animated SVG sparklines.
 * Transparently marked as an illustrative reach model (zero fabricated pricing or sponsors).
 */
export function ReachSimulator() {
  const [campuses, setCampuses] = useState(12)
  const [cohortAvg, setCohortAvg] = useState(90)
  const [eventsPerTerm, setEventsPerTerm] = useState(4)

  const totalTouchpoints = campuses * cohortAvg * eventsPerTerm
  const speakingRounds = Math.round(totalTouchpoints * 0.42)
  const peerConnections = Math.round(totalTouchpoints * 1.8)

  // Generate smooth cumulative 8-week sparkline curve reactive to all 3 sliders
  const sparkline = useMemo(() => {
    const pts: Array<{ x: number; y: number }> = []
    const steps = 8
    const scaleFactor = Math.min(1, 0.35 + (campuses / 45) * 0.35 + (cohortAvg / 300) * 0.2 + (eventsPerTerm / 8) * 0.15)
    for (let i = 0; i < steps; i++) {
      const progress = i / (steps - 1)
      const curve = Math.pow(progress, 1.2 + (8 - eventsPerTerm) * 0.05) * scaleFactor
      const wobble = Math.sin(i * 1.15 + campuses * 0.1) * 0.03
      const val = Math.min(0.98, Math.max(0.08, curve + wobble))
      pts.push({
        x: 16 + progress * 368,
        y: 112 - val * 92,
      })
    }
    const line = pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
    const area = `${line} L 384 120 L 16 120 Z`
    return { pts, line, area }
  }, [campuses, cohortAvg, eventsPerTerm])

  return (
    <section
      aria-labelledby="reach-sim-heading"
      className="stage-card p-6 sm:p-9 border-[var(--border-gold)] space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-gold)]">
            <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
            Interactive Campus &amp; Brand Reach Simulator
          </span>
          <h2 id="reach-sim-heading" className="font-display font-extrabold text-2xl sm:text-3xl">
            Model your semester collaboration footprint.
          </h2>
        </div>
        <span className="px-3 py-1 rounded-full bg-[var(--bg-subtle)] font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)] self-start md:self-auto">
          Illustrative Reach Model · Zero Pricing Claims
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Sliders */}
        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-2">
            <label htmlFor="sim-campuses" className="flex justify-between text-xs font-mono-tech uppercase text-[var(--text-muted)]">
              <span>Partner Campuses (out of 45+)</span>
              <strong className="text-[var(--accent-stage)]">{campuses} campuses</strong>
            </label>
            <input
              id="sim-campuses"
              type="range"
              min={1}
              max={45}
              value={campuses}
              onChange={(e) => setCampuses(Number(e.target.value))}
              className="w-full accent-[var(--accent-stage)]"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="sim-cohort" className="flex justify-between text-xs font-mono-tech uppercase text-[var(--text-muted)]">
              <span>Avg. Active Students / Campus</span>
              <strong className="text-[var(--accent-gold)]">{cohortAvg} students</strong>
            </label>
            <input
              id="sim-cohort"
              type="range"
              min={30}
              max={300}
              step={10}
              value={cohortAvg}
              onChange={(e) => setCohortAvg(Number(e.target.value))}
              className="w-full accent-[var(--accent-gold)]"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="sim-events" className="flex justify-between text-xs font-mono-tech uppercase text-[var(--text-muted)]">
              <span>Debates / Workshops per Term</span>
              <strong className="text-[var(--text-primary)]">{eventsPerTerm} sessions</strong>
            </label>
            <input
              id="sim-events"
              type="range"
              min={1}
              max={8}
              value={eventsPerTerm}
              onChange={(e) => setEventsPerTerm(Number(e.target.value))}
              className="w-full accent-[var(--accent-stage)]"
            />
          </div>
        </div>

        {/* Animated Odometer Counters + Live SVG Sparkline */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
              <div className="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                Student Touchpoints
              </div>
              <div className="font-mono-tech font-extrabold text-2xl text-[var(--accent-stage)] mt-1 transition-all">
                {totalTouchpoints.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
              <div className="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                Est. Speaking Rounds
              </div>
              <div className="font-mono-tech font-extrabold text-2xl text-[var(--accent-gold)] mt-1 transition-all">
                {speakingRounds.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
              <div className="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                Peer Bonds Catalyzed
              </div>
              <div className="font-mono-tech font-extrabold text-2xl text-[var(--accent-ok)] mt-1 transition-all">
                {peerConnections.toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5 text-[var(--accent-stage)]">
                <Activity className="w-3.5 h-3.5" aria-hidden="true" />
                Cumulative Engagement Velocity (8-Week Curve)
              </span>
              <span className="inline-flex items-center gap-1 text-[var(--accent-gold)]">
                <Sparkles className="w-3 h-3" aria-hidden="true" /> Live Projection
              </span>
            </div>

            <svg viewBox="0 0 400 128" className="w-full h-28 overflow-visible" role="img" aria-label="Projected semester reach sparkline">
              <defs>
                <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent-stage)" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="var(--accent-stage)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={sparkline.area} fill="url(#sparkFill)" />
              <path
                d={sparkline.line}
                fill="none"
                stroke="var(--accent-stage)"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {sparkline.pts.map((p, idx) => (
                <circle
                  key={idx}
                  cx={p.x}
                  cy={p.y}
                  r={idx === sparkline.pts.length - 1 ? 4.5 : 2.5}
                  fill={idx === sparkline.pts.length - 1 ? 'var(--accent-gold)' : 'var(--accent-stage)'}
                />
              ))}
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
