import { Award, Flame, Info, Mic, Trophy } from 'lucide-react'
import { MagneticButton } from '../components/ui/MagneticButton'
import { usePageMeta } from '../hooks/usePageMeta'

const PREVIEW_LEADERBOARD = [
  { rank: 1, alias: 'Sample Speaker #01', tier: 'Gold I (Max)', streak: 6, status: 'Active' },
  { rank: 2, alias: 'Sample Speaker #02', tier: 'Gold II', streak: 5, status: 'Active' },
  { rank: 3, alias: 'Sample Speaker #03', tier: 'Silver I', streak: 4, status: 'Paused (Protected)' },
  { rank: 4, alias: 'Sample Speaker #04', tier: 'Silver II', streak: 3, status: 'Active' },
  { rank: 5, alias: 'Sample Speaker #05', tier: 'Bronze I', streak: 2, status: 'Active' },
]

export default function PortalPreviewPage() {
  usePageMeta(
    'Member Portal Preview (Sample UI) | InteractUp',
    'Interactive concept preview of InteractUp’s upcoming authenticated Member Portal and Streak Leaderboard.',
  )

  return (
    <div className="stage-section stage-beam">
      <div className="stage-container max-w-4xl space-y-8">
        {/* Clear Preview Banner */}
        <div
          role="note"
          className="p-4 rounded-2xl bg-[var(--accent-gold-soft)] border border-[var(--border-gold)] flex items-start gap-3 text-sm"
        >
          <Info className="w-5 h-5 text-[var(--accent-gold)] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <strong className="text-[var(--accent-gold)] font-mono-tech uppercase tracking-[0.1em]">
              PREVIEW · SAMPLE DATA ONLY
            </strong>
            <p className="text-[var(--text-primary)] mt-0.5">
              This is a front-end concept preview showing how InteractUp’s future Firebase/CMS-backed
              Member Portal will display streaks and certificates. No real member data or admin
              credentials are connected here.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-stage)]">
              Member Portal · Preview Mode
            </span>
            <h1 className="font-display font-extrabold" style={{ fontSize: 'var(--text-h1)' }}>
              Streak Leaderboard Preview
            </h1>
          </div>
          <MagneticButton to="/speak" variant="primary" size="md">
            <Mic className="w-4 h-4" />
            <span>Practice in 30s Booth</span>
          </MagneticButton>
        </div>

        {/* Sample KPI Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="stage-card p-5 space-y-1">
            <span className="font-mono-tech text-xs text-[var(--text-muted)]">SAMPLE TIER</span>
            <div className="font-display font-extrabold text-2xl text-[var(--accent-gold)] flex items-center gap-2">
              <Trophy className="w-5 h-5" /> Silver II
            </div>
          </div>
          <div className="stage-card p-5 space-y-1">
            <span className="font-mono-tech text-xs text-[var(--text-muted)]">STREAK PROTECTION</span>
            <div className="font-display font-extrabold text-2xl text-[var(--accent-stage)] flex items-center gap-2">
              <Flame className="w-5 h-5" /> Pause-Safe
            </div>
          </div>
          <div className="stage-card p-5 space-y-1">
            <span className="font-mono-tech text-xs text-[var(--text-muted)]">VERIFIABLE ID</span>
            <div className="font-mono-tech font-bold text-lg text-[var(--text-primary)] flex items-center gap-2">
              <Award className="w-5 h-5 text-[var(--accent-gold)]" /> IU-PREVIEW-001
            </div>
          </div>
        </div>

        {/* Mock Leaderboard Table */}
        <div className="stage-card overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[520px]">
            <thead>
              <tr className="border-b border-[var(--border-hairline)] font-mono-tech text-xs uppercase text-[var(--text-muted)]">
                <th className="py-3.5 px-5">Rank</th>
                <th className="py-3.5 px-5">Builder (Preview Sample)</th>
                <th className="py-3.5 px-5">Tier</th>
                <th className="py-3.5 px-5">Wins</th>
                <th className="py-3.5 px-5">State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
              {PREVIEW_LEADERBOARD.map((row) => (
                <tr key={row.rank} className="hover:bg-[var(--bg-subtle)]/40">
                  <td className="py-3.5 px-5 font-mono-tech font-bold text-[var(--accent-gold)]">
                    #{row.rank}
                  </td>
                  <td className="py-3.5 px-5 font-semibold text-[var(--text-primary)]">{row.alias}</td>
                  <td className="py-3.5 px-5 text-[var(--text-secondary)]">{row.tier}</td>
                  <td className="py-3.5 px-5 font-mono-tech text-[var(--accent-stage)]">{row.streak}</td>
                  <td className="py-3.5 px-5">
                    <span className="px-2.5 py-1 rounded-full bg-[var(--bg-subtle)] text-xs font-medium text-[var(--text-secondary)]">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
