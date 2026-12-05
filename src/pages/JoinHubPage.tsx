import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  ArrowUpRight,
  Building2,
  Lightbulb,
  MessageCircle,
  Mic,
  Rocket,
  Shield,
  Users,
} from 'lucide-react'
import { MagneticButton } from '../components/ui/MagneticButton'
import { buildWhatsAppUrl, OUTBOUND_LINKS, VOLUNTEER_WHATSAPP_URL } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'

const JOIN_CARDS = [
  {
    id: 'whatsapp',
    icon: MessageCircle,
    badge: 'Start Here · 5,000+ Members',
    title: 'Official WhatsApp Community',
    description: 'The main heartbeat of InteractUp — debate alerts, announcements, wellness mixers, and pan-India peers.',
    cta: 'Join Official WhatsApp',
    href: OUTBOUND_LINKS.whatsappCommunity,
    accent: 'primary' as const,
  },
  {
    id: 'fluency',
    icon: Mic,
    badge: 'Batches Capped at 4',
    title: "Mrs. Shweta Shukla's Fluency Chapters",
    description: 'Reserve a seat in intimate 4-person fluency sessions focused on overcoming stage anxiety.',
    cta: 'Register for Fluency Slot',
    href: OUTBOUND_LINKS.fluencyRegisterForm,
    accent: 'outline' as const,
  },
  {
    id: 'volunteer',
    icon: Shield,
    badge: 'National Core Committee',
    title: 'Volunteer for the NGO (Round 1)',
    description: 'Opens WhatsApp +91 83838 48516 with the official prefilled Round 1 volunteering inquiry message.',
    cta: 'Open Volunteer WhatsApp',
    href: VOLUNTEER_WHATSAPP_URL,
    accent: 'gold' as const,
  },
  {
    id: 'cofounder',
    icon: Rocket,
    badge: 'Startup Launchpad',
    title: 'Co-Founder & Startup Pitch Form',
    description: 'Submit your startup idea or builder profile for MVP feedback and co-founder matchmaking.',
    cta: 'Submit Pitch Form',
    href: OUTBOUND_LINKS.cofounderPitchForm,
    accent: 'outline' as const,
  },
  {
    id: 'nutrients',
    icon: Lightbulb,
    badge: 'Invite-Only · 6–7 Builders',
    title: 'Mind Nutrients Application',
    description: 'Apply to join intimate rooms where 6–7 curious peers each teach one topic in 10 focused minutes.',
    cta: 'Apply for Invite',
    href: OUTBOUND_LINKS.mindNutrientsForm,
    accent: 'outline' as const,
  },
  {
    id: 'booth-share',
    icon: Users,
    badge: 'Speaker Booth Community',
    title: 'Speaker Booth Share Group',
    description: 'Post your 30-Second Speaker Booth scorecard and cheer on fellow nervous-to-brave speakers.',
    cta: 'Open Booth Share Group',
    href: OUTBOUND_LINKS.speakerBoothShare,
    accent: 'outline' as const,
  },
]

export default function JoinHubPage() {
  usePageMeta(
    'Join Hub — All Community Links, Forms & Campus Chapters | InteractUp',
    'One clear hub for every InteractUp WhatsApp community, registration form, NGO volunteer flow, and Campus Chapter request — 100% free.',
  )

  const [params] = useSearchParams()
  const isCollegeIntent = params.get('intent') === 'college'

  const [collegeName, setCollegeName] = useState('')
  const [city, setCity] = useState('')
  const [role, setRole] = useState('Student Lead / Club President')
  const [studentCount, setStudentCount] = useState('50–150 students')

  const chapterMsg = `Hello InteractUp Team! I want to request a Campus Chapter at ${collegeName.trim() || '[College / University Name]'}${city.trim() ? `, ${city.trim()}` : ''}. My role: ${role}. Estimated interested cohort: ${studentCount}. Please share next steps.`

  return (
    <div className="stage-section stage-beam">
      <div className="stage-container space-y-14">
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-ok-soft)] text-[var(--accent-ok)] font-mono-tech text-[11px] uppercase tracking-[0.14em]">
            100% Free · Zero Gatekeeping
          </span>
          <h1 className="font-display font-extrabold leading-tight" style={{ fontSize: 'var(--text-h1)' }}>
            One hub for every door into InteractUp.
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Whether you&apos;re stepping onto your first mic, applying for Mind Nutrients,
            volunteering for the NGO, or launching a campus chapter — start right here.
          </p>
        </div>

        {/* All Verified Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {JOIN_CARDS.map((card) => {
            const Icon = card.icon
            return (
              <div key={card.id} className="stage-card stage-card-interactive p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
                      {card.badge}
                    </span>
                    <Icon className="w-4 h-4 text-[var(--accent-stage)]" aria-hidden="true" />
                  </div>
                  <h2 className="font-display font-bold text-xl">{card.title}</h2>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <MagneticButton href={card.href} external variant={card.accent} size="md" className="w-full">
                  <span>{card.cta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            )
          })}
        </div>

        {/* Campus Chapter Request Flow (Tier 3 College Experience integrated right into Join Hub) */}
        <section
          id="campus-chapter"
          aria-labelledby="chapter-heading"
          className={`stage-card p-6 sm:p-9 space-y-6 ${
            isCollegeIntent ? 'border-[var(--border-gold)] shadow-[var(--shadow-glow)]' : ''
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                <Building2 className="w-4 h-4" aria-hidden="true" />
                For Colleges &amp; Student Leaders · 45+ Institutions
              </span>
              <h2 id="chapter-heading" className="font-display font-extrabold text-2xl sm:text-3xl">
                Request a Campus Chapter
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Bring InteractUp speaking battles, wellness circles, and casing sprints to your
                college — 100% free for students.
              </p>
            </div>
            <MagneticButton href={OUTBOUND_LINKS.connectCirclePartnerForm} external variant="outline" size="sm">
              <span>Official Chapter Form</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </MagneticButton>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="ch-college" className="block text-xs font-mono-tech uppercase text-[var(--text-muted)]">
                College / University
              </label>
              <input
                id="ch-college"
                type="text"
                value={collegeName}
                onChange={(e) => setCollegeName(e.target.value)}
                placeholder="Your Campus Name"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-stage)]"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="ch-city" className="block text-xs font-mono-tech uppercase text-[var(--text-muted)]">
                City
              </label>
              <input
                id="ch-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g., Delhi, Bengaluru, Pune"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-stage)]"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="ch-role" className="block text-xs font-mono-tech uppercase text-[var(--text-muted)]">
                Your Role
              </label>
              <select
                id="ch-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-stage)]"
              >
                <option>Student Lead / Club President</option>
                <option>Faculty / Placement Coordinator</option>
                <option>Dean / IQAC Representative</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="ch-size" className="block text-xs font-mono-tech uppercase text-[var(--text-muted)]">
                Cohort Reach
              </label>
              <select
                id="ch-size"
                value={studentCount}
                onChange={(e) => setStudentCount(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-stage)]"
              >
                <option>20–50 students</option>
                <option>50–150 students</option>
                <option>150+ campus-wide</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <p className="text-xs text-[var(--text-muted)]">
              Direct admin desk: <strong className="text-[var(--text-primary)]">{OUTBOUND_LINKS.whatsappPhoneDisplay}</strong>
            </p>
            <MagneticButton href={buildWhatsAppUrl(chapterMsg)} external variant="gold" size="md">
              <MessageCircle className="w-4 h-4" />
              <span>Send Campus Chapter Request on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </section>
      </div>
    </div>
  )
}
