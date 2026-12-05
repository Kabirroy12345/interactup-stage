import { ArrowRight, ArrowUpRight, CheckCircle2, Megaphone } from 'lucide-react'
import { MagneticButton } from '../components/ui/MagneticButton'
import { usePageMeta } from '../hooks/usePageMeta'
import { dataService } from '../services/dataService'

export default function AnnouncementsPage() {
  usePageMeta(
    'Announcements & Community Updates | InteractUp',
    "Mrs. Shweta Shukla's 4-seat Fluency Chapters, Bangalore Connect Circle Meetup, and InteractUp crossing 5,000+ members nationwide.",
  )

  const announcements = dataService.getAnnouncements()

  return (
    <div className="stage-section stage-beam">
      <div className="stage-container max-w-4xl space-y-10">
        <div className="space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-gold-soft)] border border-[var(--border-gold)] font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
            <Megaphone className="w-3.5 h-3.5" aria-hidden="true" />
            Live Hub Console · Official Updates
          </span>
          <h1 className="font-display font-extrabold leading-tight" style={{ fontSize: 'var(--text-h1)' }}>
            Announcements &amp; Community Pulse
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Open small-group Fluency seats, offline city chapter meetups, and verified national
            movement milestones.
          </p>
        </div>

        <div className="space-y-5">
          {announcements.map((item) => (
            <article key={item.id} className="stage-card p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-[var(--accent-stage-soft)] text-[var(--accent-stage)] font-mono-tech text-xs font-semibold">
                  {item.tag}
                </span>
                <span className="font-mono-tech text-xs uppercase text-[var(--accent-gold)]">
                  {item.status}
                </span>
              </div>

              <h2 className="font-display font-extrabold text-2xl sm:text-3xl">{item.title}</h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {item.summary}
              </p>

              <ul className="space-y-2">
                {item.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-[var(--text-primary)]">
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent-ok)] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <MagneticButton
                  href={item.isExternal ? item.ctaHref : undefined}
                  to={!item.isExternal ? item.ctaHref : undefined}
                  external={item.isExternal}
                  variant="primary"
                  size="md"
                >
                  <span>{item.ctaLabel}</span>
                  {item.isExternal ? (
                    <ArrowUpRight className="w-4 h-4" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                </MagneticButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
