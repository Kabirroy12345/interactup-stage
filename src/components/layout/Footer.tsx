import { ArrowUpRight, MessageCircle, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { OUTBOUND_LINKS, SITE_META } from '../../data/site'
import { FooterPhysicsWrapper } from '../delight/FooterPhysicsWrapper'
import { BrandMark } from '../ui/BrandMark'

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)] mt-auto">
      <div className="stage-container py-14">
        <FooterPhysicsWrapper />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandMark size={36} />
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {SITE_META.tagline}. Registered national-level NGO empowering 5,000+ student builders
              across 45+ institutions — 100% free.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--accent-ok-soft)] text-[var(--accent-ok)] text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Zero paywalls · Student-led NGO</span>
            </div>
          </div>

          {/* Core Experiences */}
          <div>
            <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--text-muted)] mb-4">
              On The Stage
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/speak" className="text-[var(--text-secondary)] hover:text-[var(--accent-stage)] transition-colors">30-Second Speaker Booth</Link></li>
              <li><Link to="/circles" className="text-[var(--text-secondary)] hover:text-[var(--accent-stage)] transition-colors">Find Your Circle Matcher</Link></li>
              <li><Link to="/streak" className="text-[var(--text-secondary)] hover:text-[var(--accent-stage)] transition-colors">Streak Ladder &amp; LinkedIn Builder</Link></li>
              <li><Link to="/committee" className="text-[var(--text-secondary)] hover:text-[var(--accent-stage)] transition-colors">National Core Committee</Link></li>
              <li><Link to="/committee/benefits" className="text-[var(--text-secondary)] hover:text-[var(--accent-stage)] transition-colors">Core Committee Benefits Vault</Link></li>
            </ul>
          </div>

          {/* Programs & Partners */}
          <div>
            <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--text-muted)] mb-4">
              Programs &amp; Partners
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/initiatives" className="text-[var(--text-secondary)] hover:text-[var(--accent-stage)] transition-colors">14+ Initiatives Explorer</Link></li>
              <li><Link to="/immersion" className="text-[var(--text-secondary)] hover:text-[var(--accent-stage)] transition-colors">University Immersion (New Delhi)</Link></li>
              <li><Link to="/launchpad" className="text-[var(--text-secondary)] hover:text-[var(--accent-stage)] transition-colors">Startup Launchpad &amp; Mind Nutrients</Link></li>
              <li><Link to="/gallery" className="text-[var(--text-secondary)] hover:text-[var(--accent-stage)] transition-colors">Live Experience Gallery</Link></li>
              <li><Link to="/announcements" className="text-[var(--text-secondary)] hover:text-[var(--accent-stage)] transition-colors">Announcements Feed</Link></li>
              <li><Link to="/impact" className="text-[var(--text-secondary)] hover:text-[var(--accent-stage)] transition-colors">Impact &amp; Brand Partnerships</Link></li>
            </ul>
          </div>

          {/* Direct Community Channels */}
          <div className="space-y-4">
            <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
              Direct Channels
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Jump straight into the WhatsApp community or message our team for partnerships,
              chapters, and volunteering.
            </p>
            <div className="flex flex-col gap-2.5">
              <a
                href={OUTBOUND_LINKS.whatsappCommunity}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[var(--accent-stage-soft)] border border-[var(--border-accent)] text-sm font-semibold text-[var(--accent-stage)] hover:bg-[var(--accent-stage)] hover:text-[var(--text-inverse)] transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Join Official WhatsApp
                </span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={OUTBOUND_LINKS.whatsappContact}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
              >
                <span>WhatsApp Admin ({OUTBOUND_LINKS.whatsappPhoneDisplay})</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                to="/join"
                className="text-xs font-semibold text-[var(--accent-gold)] hover:underline inline-flex items-center gap-1 pt-1"
              >
                View all forms &amp; volunteer flows →
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <p>{SITE_META.copyright}</p>
          <p className="font-mono-tech">Press Ctrl/⌘+K to jump anywhere</p>
        </div>
      </div>
    </footer>
  )
}
