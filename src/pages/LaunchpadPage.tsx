import { ArrowUpRight, Flame, Lightbulb, Rocket } from 'lucide-react'
import { MagneticButton } from '../components/ui/MagneticButton'
import { OUTBOUND_LINKS } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'
import { dataService } from '../services/dataService'

export default function LaunchpadPage() {
  usePageMeta(
    'Startup Launchpad, Mind Nutrients & Active Competitions | InteractUp',
    'Co-founder matching at Startup Launchpad, invite-only 6–7 builder Mind Nutrients rooms (10-min peer talks), and InteractUp’s Active Competitions board.',
  )

  const { guidelines, mindNutrientsSteps } = dataService.getLaunchpadContent()
  const competitions = dataService.getActiveCompetitions()

  return (
    <div className="stage-section stage-beam">
      <div className="stage-container space-y-16">
        {/* Startup Launchpad */}
        <section aria-labelledby="launchpad-heading" className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-stage-soft)] border border-[var(--border-accent)] font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-stage)]">
                <Rocket className="w-3.5 h-3.5" aria-hidden="true" />
                Builders Launchpad · Co-Founder Matching
              </span>
              <h1 id="launchpad-heading" className="font-display font-extrabold leading-tight" style={{ fontSize: 'var(--text-h1)' }}>
                Startup Launchpad
              </h1>
              <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                Validate early MVPs, meet aligned co-founders across 45+ institutions, and rehearse
                your venture narrative in a zero-ego room of student builders.
              </p>
            </div>
            <MagneticButton href={OUTBOUND_LINKS.cofounderPitchForm} external variant="primary" size="lg">
              <span>Submit Co-Founder Pitch Form</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {guidelines.map((g) => (
              <div key={g.step} className="stage-card p-6 space-y-2.5">
                <span className="font-mono-tech text-xs text-[var(--accent-stage)]">STEP {g.step}</span>
                <h2 className="font-display font-bold text-xl">{g.title}</h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{g.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Mind Nutrients */}
        <section
          id="mind-nutrients"
          aria-labelledby="nutrients-heading"
          className="stage-card stage-beam-gold p-6 sm:p-10 border-[var(--border-gold)] space-y-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-gold-soft)] border border-[var(--border-gold)] font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                Invite-Only Peer Intellectual Hub
              </span>
              <h2 id="nutrients-heading" className="font-display font-extrabold" style={{ fontSize: 'var(--text-h2)' }}>
                Mind Nutrients
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                No passive audience. 6–7 high-curiosity builders gather in an invite-only room and
                each person teaches one compelling topic in 10 focused minutes.
              </p>
            </div>
            <MagneticButton href={OUTBOUND_LINKS.mindNutrientsForm} external variant="gold" size="lg">
              <span>Apply for Invite Allocation</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {mindNutrientsSteps.map((s) => (
              <div key={s.label} className="p-5 rounded-2xl bg-[var(--bg-canvas)]/75 border border-[var(--border-hairline)] space-y-1.5">
                <div className="font-display font-extrabold text-3xl text-[var(--accent-gold)]">
                  {s.step}
                </div>
                <div className="font-display font-bold text-base text-[var(--text-primary)]">{s.label}</div>
                <p className="text-sm text-[var(--text-secondary)]">{s.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Active Competitions Board */}
        <section aria-labelledby="competitions-heading" className="space-y-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-live)]">
              <Flame className="w-3.5 h-3.5" aria-hidden="true" /> Active Competitions Board
            </span>
            <h2 id="competitions-heading" className="font-display font-extrabold" style={{ fontSize: 'var(--text-h2)' }}>
              Open Challenges &amp; Live Workshops
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {competitions.map((comp) => (
              <div key={comp.id} className="stage-card p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-[var(--accent-stage-soft)] text-[var(--accent-stage)] text-xs font-semibold">
                      {comp.status}
                    </span>
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                      {comp.badge}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl">{comp.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{comp.description}</p>
                  <p className="text-xs font-mono-tech text-[var(--accent-gold)]">
                    Focus: {comp.skillFocus}
                  </p>
                </div>

                <MagneticButton href={comp.ctaHref} external variant="outline" size="md" className="w-full">
                  <span>{comp.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
