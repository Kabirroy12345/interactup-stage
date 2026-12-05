import { Component, lazy, Suspense, useState, type ReactNode } from 'react'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Grid,
  Orbit,
  Shield,
  Sparkles,
} from 'lucide-react'
import { MagneticButton } from '../components/ui/MagneticButton'
import { useApp } from '../context/AppContext'
import { useDeviceTier } from '../hooks/useDeviceTier'
import { usePageMeta } from '../hooks/usePageMeta'
import { dataService } from '../services/dataService'

const LazyOrbitalStage3D = lazy(() => import('../components/committee/OrbitalStage3D'))

class OrbitBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props)
    this.state = { failed: false }
  }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

export default function CommitteePage() {
  usePageMeta(
    'National Core Committee — 3D Orbital Directory | InteractUp',
    'Meet the student leaders steering InteractUp’s national movement, explore tenure rosters, and unlock the official Core Committee Benefits Vault.',
  )

  const tenures = dataService.getCommitteeTenures()
  const { theme } = useApp()
  const { tier } = useDeviceTier()

  const [tenureId, setTenureId] = useState(tenures[0].id)
  const [viewMode, setViewMode] = useState<'orbital' | 'grid'>('orbital')
  const [selectedIndex, setSelectedIndex] = useState(0)

  const activeTenure = tenures.find((t) => t.id === tenureId) ?? tenures[0]
  const members = activeTenure.members
  const safeIndex = members.length > 0 ? selectedIndex % members.length : 0
  const activeMember = members[safeIndex] ?? members[0]

  const selectTenure = (id: string) => {
    setTenureId(id)
    setSelectedIndex(0)
  }

  const use3D = viewMode === 'orbital' && tier === 'high' && members.length > 0

  const stepSelection = (delta: number) => {
    if (members.length === 0) return
    setSelectedIndex((prev) => (prev + delta + members.length) % members.length)
  }

  return (
    <div className="stage-section stage-beam">
      <div className="stage-container space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-gold-soft)] border border-[var(--border-gold)] font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
              <Shield className="w-3.5 h-3.5" aria-hidden="true" />
              Student-Led National Governance
            </span>
            <h1 className="font-display font-extrabold leading-tight" style={{ fontSize: 'var(--text-h1)' }}>
              National Core Committee
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              The student builders hosting Fluency Chapters, debating arenas, city circles, and
              pan-India initiatives across 45+ institutions.
            </p>
          </div>

          <MagneticButton to="/committee/benefits" variant="gold" size="md">
            <Sparkles className="w-4 h-4" />
            <span>Open Benefits Vault &amp; Volunteer</span>
            <ArrowRight className="w-4 h-4" />
          </MagneticButton>
        </div>

        {/* Tenure Tabs + View Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Committee tenure selection"
            className="flex flex-wrap gap-2"
          >
            {tenures.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tenureId === t.id}
                onClick={() => selectTenure(t.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  tenureId === t.id
                    ? 'bg-[var(--accent-stage)] text-[var(--text-inverse)] border-transparent'
                    : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:border-[var(--border-accent)]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {members.length > 0 && (
            <div className="inline-flex p-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] self-start">
              <button
                type="button"
                onClick={() => setViewMode('orbital')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                  viewMode === 'orbital'
                    ? 'bg-[var(--accent-stage-soft)] text-[var(--accent-stage)]'
                    : 'text-[var(--text-muted)]'
                }`}
              >
                <Orbit className="w-3.5 h-3.5" aria-hidden="true" />
                Orbital Stage
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[var(--accent-stage-soft)] text-[var(--accent-stage)]'
                    : 'text-[var(--text-muted)]'
                }`}
              >
                <Grid className="w-3.5 h-3.5" aria-hidden="true" />
                All Members ({members.length})
              </button>
            </div>
          )}
        </div>

        {/* Empty State ("Roster under curation") OR Active Roster */}
        {members.length === 0 ? (
          <div className="stage-card p-8 sm:p-14 text-center max-w-2xl mx-auto space-y-5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[var(--accent-gold-soft)] border border-[var(--border-gold)] flex items-center justify-center text-[var(--accent-gold)]">
              <Compass className="w-7 h-7" aria-hidden="true" />
            </div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-gold)]">
              Roster Under Curation · {activeTenure.label}
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl">
              This tenure roster is currently under curation.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              {activeTenure.curationNote}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <MagneticButton to="/committee/benefits" variant="gold" size="md">
                <span>Apply to Volunteer (Round 1)</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton onClick={() => selectTenure(tenures[0].id)} variant="outline" size="md">
                <span>View Active {tenures[0].label}</span>
              </MagneticButton>
            </div>
          </div>
        ) : viewMode === 'orbital' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* 3D Orbital Canvas (or Lite Orbital Carousel Fallback on Mobile) */}
            <div className="lg:col-span-7 stage-card relative overflow-hidden h-[360px] sm:h-[430px] flex flex-col justify-between p-4">
              {use3D ? (
                <OrbitBoundary
                  fallback={
                    <div className="flex-1 flex items-center justify-center text-sm text-[var(--text-muted)]">
                      Use the controls below to step through all {members.length} Core Committee leaders.
                    </div>
                  }
                >
                  <Suspense
                    fallback={
                      <div className="flex-1 flex items-center justify-center font-mono-tech text-xs text-[var(--text-muted)]">
                        Initializing 3D Orbital Stage…
                      </div>
                    }
                  >
                    <LazyOrbitalStage3D
                      members={members}
                      selectedIndex={selectedIndex}
                      onSelect={setSelectedIndex}
                      isLight={theme === 'light'}
                    />
                  </Suspense>
                </OrbitBoundary>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center gap-5 p-4">
                  <div className="relative w-44 h-44 rounded-full border border-[var(--border-accent)] flex items-center justify-center stage-beam">
                    <div className="w-28 h-28 rounded-full bg-[var(--bg-subtle)] border-2 border-[var(--border-gold)] flex flex-col items-center justify-center">
                      <span className="font-display font-extrabold text-3xl text-[var(--accent-gold)]">
                        {activeMember.initials}
                      </span>
                      <span className="font-mono-tech text-[10px] text-[var(--text-muted)] mt-0.5">
                        {String(selectedIndex + 1).padStart(2, '0')} / {members.length}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap justify-center gap-1.5 max-w-md">
                    {members.map((m, idx) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSelectedIndex(idx)}
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                          idx === selectedIndex
                            ? 'bg-[var(--accent-stage)] text-[var(--text-inverse)]'
                            : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                        }`}
                      >
                        {m.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Prev / Next Controls */}
              <div className="relative z-10 flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => stepSelection(-1)}
                  aria-label="Previous Core Committee member"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[var(--bg-glass-strong)] border border-[var(--border-strong)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-accent)] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Prev
                </button>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  {use3D ? 'Procedural 3D Orbit · Click any node' : 'Adaptive Orbit Carousel'}
                </span>
                <button
                  type="button"
                  onClick={() => stepSelection(1)}
                  aria-label="Next Core Committee member"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[var(--bg-glass-strong)] border border-[var(--border-strong)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-accent)] cursor-pointer"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Active Member Spotlight Card */}
            {activeMember && (
              <div className="lg:col-span-5 stage-card p-6 sm:p-8 space-y-6 border-[var(--border-accent)] shadow-[var(--shadow-glow)]">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center font-display font-extrabold text-2xl border ${
                      activeMember.accentHue === 'gold'
                        ? 'bg-[var(--accent-gold-soft)] border-[var(--border-gold)] text-[var(--accent-gold)]'
                        : 'bg-[var(--accent-stage-soft)] border-[var(--border-accent)] text-[var(--accent-stage)]'
                    }`}
                  >
                    {activeMember.initials}
                  </div>
                  <div>
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                      {activeTenure.label}
                    </span>
                    <h2 className="font-display font-extrabold text-2xl sm:text-3xl">
                      {activeMember.name}
                    </h2>
                    <p className="text-sm font-semibold text-[var(--accent-stage)]">
                      {activeMember.role}
                    </p>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {activeMember.traits}
                </p>

                <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span>Member {selectedIndex + 1} of {members.length}</span>
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className="font-semibold text-[var(--accent-stage)] hover:underline cursor-pointer"
                  >
                    See full directory grid →
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {members.map((member) => (
              <div key={member.id} className="stage-card stage-card-interactive p-6 space-y-4">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center font-display font-extrabold text-lg border ${
                      member.accentHue === 'gold'
                        ? 'bg-[var(--accent-gold-soft)] border-[var(--border-gold)] text-[var(--accent-gold)]'
                        : 'bg-[var(--accent-stage-soft)] border-[var(--border-accent)] text-[var(--accent-stage)]'
                    }`}
                  >
                    {member.initials}
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-lg">{member.name}</h2>
                    <p className="text-xs font-semibold text-[var(--accent-stage)]">{member.role}</p>
                  </div>
                </div>
                <p className="text-sm text-[var(--text-secondary)]">{member.traits}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
