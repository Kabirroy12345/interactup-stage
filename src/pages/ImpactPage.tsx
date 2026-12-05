import { useState } from 'react'
import { ArrowUpRight, Building2, CheckCircle2, Handshake, Mail, MessageCircle, ShieldCheck } from 'lucide-react'
import { ReachSimulator } from '../components/interactive/ReachSimulator'
import { MagneticButton } from '../components/ui/MagneticButton'
import { StatCounter } from '../components/ui/StatCounter'
import { buildWhatsAppUrl, OUTBOUND_LINKS } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'
import { dataService } from '../services/dataService'

export default function ImpactPage() {
  usePageMeta(
    'Impact & Brand / College Partnerships | InteractUp',
    '5,000+ members across 45+ institutions, 14+ active initiatives, 400+ casing outlines solved, 300+ students past stage anxiety. Explore brand & campus collaboration formats.',
  )

  const stats = dataService.getVerifiedStats()
  const formats = dataService.getCollaborationFormats()
  const principles = dataService.getImpactPrinciples()

  const [filter, setFilter] = useState<'All' | 'Brands' | 'Colleges'>('All')
  const [orgName, setOrgName] = useState('')
  const [orgType, setOrgType] = useState<'Brand / Company' | 'College / University' | 'Media / Ecosystem'>('Brand / Company')
  const [goal, setGoal] = useState('Co-host a Casing Challenge or Impromptu Debate Showcase')

  const filteredFormats =
    filter === 'All' ? formats : formats.filter((f) => f.audience === filter)

  const partnerMsg = `Hello InteractUp Team, I'm reaching out from ${orgName.trim() || '[Organization Name]'} (${orgType}) regarding a partnership: ${goal}. Could we schedule a quick intro call?`
  const waHref = buildWhatsAppUrl(partnerMsg)
  const mailtoHref = `mailto:?subject=${encodeURIComponent(`InteractUp Partnership Inquiry — ${orgName.trim() || orgType}`)}&body=${encodeURIComponent(partnerMsg)}`

  return (
    <div className="stage-section stage-beam">
      <div className="stage-container space-y-16">
        {/* Hero */}
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-stage-soft)] border border-[var(--border-accent)] font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-stage)]">
            <Handshake className="w-3.5 h-3.5" aria-hidden="true" />
            National Movement Footprint · Zero Vanity Metrics
          </span>
          <h1 className="font-display font-extrabold leading-tight" style={{ fontSize: 'var(--text-h1)' }}>
            Where Nervous Talkers Become National Leaders.
          </h1>
          <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed">
            InteractUp is a registered national-level NGO building India’s highest-trust student
            public-speaking and leadership sanctuary. Partner with a movement students genuinely
            love — completely free for every student member.
          </p>
        </div>

        {/* Verified Reach Grid */}
        <section aria-labelledby="reach-heading" className="space-y-6">
          <h2 id="reach-heading" className="font-display font-bold text-2xl">
            Verified National Reach
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {stats.map((s) => (
              <div key={s.id} className="stage-card p-6 space-y-2">
                <StatCounter value={s.value} suffix={s.suffix} accent={s.accent} />
                <div className="font-display font-bold text-lg">{s.label}</div>
                <p className="text-sm text-[var(--text-secondary)]">{s.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Campus & Brand Reach Simulator (Live Sparklines + Odometer Counters) */}
        <ReachSimulator />

        {/* Principles */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {principles.map((p) => (
            <div key={p.title} className="stage-card p-6 space-y-2.5">
              <ShieldCheck className="w-5 h-5 text-[var(--accent-gold)]" aria-hidden="true" />
              <h3 className="font-display font-bold text-lg">{p.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{p.detail}</p>
            </div>
          ))}
        </section>

        {/* What Brands & Colleges Get */}
        <section aria-labelledby="formats-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                Collaboration Formats
              </span>
              <h2 id="formats-heading" className="font-display font-extrabold mt-1" style={{ fontSize: 'var(--text-h2)' }}>
                What brands and colleges build with us.
              </h2>
            </div>

            <div className="inline-flex p-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] self-start">
              {(['All', 'Brands', 'Colleges'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold cursor-pointer transition-colors ${
                    filter === tab
                      ? 'bg-[var(--accent-stage)] text-[var(--text-inverse)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredFormats.map((fmt) => (
              <div key={fmt.id} className="stage-card p-6 sm:p-7 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-3 py-1 rounded-full font-mono-tech text-[11px] uppercase tracking-[0.12em] ${
                      fmt.audience === 'Brands'
                        ? 'bg-[var(--accent-stage-soft)] text-[var(--accent-stage)]'
                        : 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                    }`}
                  >
                    For {fmt.audience}
                  </span>
                  <Building2 className="w-4 h-4 text-[var(--text-muted)]" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-xl">{fmt.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{fmt.outcome}</p>
                <ul className="space-y-2 pt-2 border-t border-[var(--border-hairline)]">
                  {fmt.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-primary)]">
                      <CheckCircle2 className="w-4 h-4 text-[var(--accent-ok)] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Partnership Request Builder */}
        <section id="partner-request" aria-labelledby="partner-form-heading" className="stage-card p-6 sm:p-10 border-[var(--border-accent)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-stage)]">
                Direct Partnership Desk
              </span>
              <h2 id="partner-form-heading" className="font-display font-extrabold text-2xl sm:text-3xl">
                Start a high-trust collaboration.
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Fill two quick details to generate a prefilled WhatsApp message directly to our team
                ({OUTBOUND_LINKS.whatsappPhoneDisplay}) or open your email client — zero friction,
                no lead-gen black hole.
              </p>
              <a
                href={OUTBOUND_LINKS.connectCirclePartnerForm}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)] hover:underline pt-2"
              >
                Or open the official Partner / Chapter Google Form <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="org-name" className="block text-xs font-mono-tech uppercase text-[var(--text-muted)]">
                    Brand / College Name
                  </label>
                  <input
                    id="org-name"
                    type="text"
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="e.g., Your Organization or University"
                    className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-stage)]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="org-type" className="block text-xs font-mono-tech uppercase text-[var(--text-muted)]">
                    Organization Type
                  </label>
                  <select
                    id="org-type"
                    value={orgType}
                    onChange={(e) => setOrgType(e.target.value as typeof orgType)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-stage)]"
                  >
                    <option value="Brand / Company">Brand / Company</option>
                    <option value="College / University">College / University</option>
                    <option value="Media / Ecosystem">Media / Ecosystem</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="partner-goal" className="block text-xs font-mono-tech uppercase text-[var(--text-muted)]">
                  Collaboration Format
                </label>
                <input
                  id="partner-goal"
                  type="text"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-stage)]"
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <MagneticButton href={waHref} external variant="primary" size="md">
                  <MessageCircle className="w-4 h-4" />
                  <span>Send on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
                <MagneticButton href={mailtoHref} variant="outline" size="md">
                  <Mail className="w-4 h-4" />
                  <span>Open Prefilled Email</span>
                </MagneticButton>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
