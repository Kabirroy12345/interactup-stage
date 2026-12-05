import { ArrowLeft, Compass, Mic } from 'lucide-react'
import { MagneticButton } from '../components/ui/MagneticButton'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFoundPage() {
  usePageMeta('404 — Backstage | InteractUp')

  return (
    <section className="stage-section stage-beam min-h-[70vh] flex items-center">
      <div className="stage-container text-center max-w-xl mx-auto space-y-6">
        <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-stage)]">
          ERROR 404 · OFF STAGE
        </p>
        <h1 className="font-display font-extrabold" style={{ fontSize: 'var(--text-h1)' }}>
          Looks like you wandered backstage.
        </h1>
        <p className="text-[var(--text-secondary)] text-sm sm:text-base">
          That URL isn&apos;t on our setlist, but the main spotlight and the 30-Second Speaker Booth
          are one click away.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <MagneticButton to="/" variant="primary" size="md">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to The Stage</span>
          </MagneticButton>
          <MagneticButton to="/speak" variant="outline" size="md">
            <Mic className="w-4 h-4" />
            <span>Try 30s Booth</span>
          </MagneticButton>
          <MagneticButton to="/circles" variant="ghost" size="md">
            <Compass className="w-4 h-4" />
            <span>Find Your Circle</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}
