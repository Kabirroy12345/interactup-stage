import { useState } from 'react'
import { ArrowUpRight, Compass, GraduationCap, MapPin, MessageCircle, Sparkles } from 'lucide-react'
import { MagneticButton } from '../components/ui/MagneticButton'
import { buildWhatsAppUrl } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'
import { dataService } from '../services/dataService'

export default function ImmersionPage() {
  usePageMeta(
    'University Immersion Program — New Delhi Edition | InteractUp',
    'Customizable 2–7 day institutional immersion program in New Delhi combining live Delhi market challenges, 10 strategic mind games, workshops, and 360-degree observation.',
  )

  const data = dataService.getImmersionData()
  const [gameCategory, setGameCategory] = useState<'All' | 'Strategy & Logic' | 'Technical & Market' | 'Leadership & Ethics'>('All')
  const [itineraryTab, setItineraryTab] = useState<string>(data.itinerary[0].id)
  const [showAllLandmarks, setShowAllLandmarks] = useState(false)

  // Cohort Budget Estimator (based on published ₹3,000/student/day on immersion.html)
  const [students, setStudents] = useState(25)
  const [days, setDays] = useState(3)
  const [universityName, setUniversityName] = useState('')

  const perStudent = days * 3000
  const totalBudget = students * perStudent

  const visibleGames =
    gameCategory === 'All'
      ? data.mindGames
      : data.mindGames.filter((g) => g.category === gameCategory)

  const activeItinerary = data.itinerary.find((t) => t.id === itineraryTab) ?? data.itinerary[0]

  const proposalMessage = `Hello InteractUp Team, I would like a University Immersion Program (New Delhi Edition) proposal for ${universityName.trim() || '[University / College Name]'} — Cohort Size: ${students} students, Duration: ${days} days (estimated starting budget ₹${totalBudget.toLocaleString('en-IN')}).`

  return (
    <div className="stage-section stage-beam-gold">
      <div className="stage-container space-y-16">
        {/* Hero */}
        <div className="space-y-6">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-gold-soft)] border border-[var(--border-gold)] font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
              <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
              Institutional Experiential Learning · New Delhi Edition
            </span>
            <h1 className="font-display font-extrabold leading-tight" style={{ fontSize: 'var(--text-h1)' }}>
              Where academic theory meets real-world execution.
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              InteractUp partners with universities and colleges to deliver customizable, multi-day
              immersion programmes in New Delhi — combining The Real Delhi Market Challenge, 10
              strategic mind games, executive workshops, and structured behavioural observation.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <MagneticButton href="#cohort-estimator" variant="gold" size="lg">
                <span>Estimate Cohort Investment</span>
              </MagneticButton>
              <MagneticButton href={buildWhatsAppUrl(proposalMessage)} external variant="outline" size="lg">
                <MessageCircle className="w-4 h-4" />
                <span>Request Institutional Proposal</span>
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {data.metrics.map((m) => (
              <div key={m.label} className="stage-card p-5">
                <div className="font-mono-tech text-[11px] uppercase text-[var(--text-muted)]">
                  {m.label}
                </div>
                <div className="font-display font-extrabold text-xl sm:text-2xl text-[var(--accent-gold)] mt-1">
                  {m.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 01 Pedagogy & 12 Competencies */}
        <section className="space-y-6">
          <div className="space-y-1">
            <span className="font-mono-tech text-xs uppercase text-[var(--accent-stage)]">
              01 · Pedagogical Architecture
            </span>
            <h2 className="font-display font-extrabold" style={{ fontSize: 'var(--text-h2)' }}>
              Designed for Deans, IQAC &amp; Placement Cells
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.pedagogy.map((p) => (
              <div key={p.step} className="stage-card p-5 space-y-2">
                <span className="font-mono-tech text-xs text-[var(--accent-gold)]">STAGE {p.step}</span>
                <h3 className="font-display font-bold text-lg">{p.title}</h3>
                <p className="text-sm text-[var(--text-secondary)]">{p.detail}</p>
              </div>
            ))}
          </div>

          <div className="stage-card p-6 space-y-3">
            <div className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
              12 Core Competencies Calibrated Across Management, Engineering, Law &amp; Liberal Arts
            </div>
            <div className="flex flex-wrap gap-2">
              {data.competencies.map((c) => (
                <span
                  key={c}
                  className="px-3 py-1.5 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-primary)]"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 02 Workshops + 10 Strategic Mind Games */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono-tech text-xs uppercase text-[var(--accent-stage)]">
                02 · High-Accountability Arenas
              </span>
              <h2 className="font-display font-extrabold mt-1" style={{ fontSize: 'var(--text-h2)' }}>
                10 Curated Strategic &amp; Applied Mind Games
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(['All', 'Strategy & Logic', 'Technical & Market', 'Leadership & Ethics'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGameCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                    gameCategory === cat
                      ? 'bg-[var(--accent-stage)] text-[var(--text-inverse)] border-transparent'
                      : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-hairline)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleGames.map((g) => (
              <div key={g.id} className="stage-card p-5 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono-tech">
                  <span className="text-[var(--accent-gold)]">GAME {g.index}</span>
                  <span className="text-[var(--text-muted)]">{g.fit}</span>
                </div>
                <h3 className="font-display font-bold text-lg">{g.title}</h3>
                <p className="text-xs font-semibold text-[var(--accent-stage)]">{g.focus}</p>
                <p className="text-sm text-[var(--text-secondary)]">{g.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 03 Modular Itinerary & Delhi Cultural Exposure */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 stage-card p-6 sm:p-7 space-y-5">
            <div className="space-y-1">
              <span className="font-mono-tech text-xs uppercase text-[var(--accent-stage)]">
                03 · Flexible Programme Structure
              </span>
              <h2 className="font-display font-bold text-2xl">Modular Itinerary</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {data.itinerary.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setItineraryTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                    itineraryTab === tab.id
                      ? 'bg-[var(--accent-gold)] text-[#060911] border-transparent'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border-hairline)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="space-y-3 pt-1">
              <h3 className="font-display font-bold text-lg">{activeItinerary.heading}</h3>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                {activeItinerary.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 stage-card p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono-tech uppercase text-[var(--accent-gold)]">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              New Delhi Cultural Circuit
            </div>
            <h2 className="font-display font-bold text-2xl">Landmarks &amp; Evening Finale</h2>
            <div className="flex flex-wrap gap-2">
              {data.landmarksFeatured.map((lm) => (
                <span
                  key={lm}
                  className="px-3 py-1.5 rounded-full bg-[var(--accent-stage-soft)] text-[var(--accent-stage)] text-xs font-semibold"
                >
                  {lm}
                </span>
              ))}
              {showAllLandmarks &&
                data.landmarksMore.map((lm) => (
                  <span
                    key={lm}
                    className="px-3 py-1.5 rounded-full bg-[var(--bg-subtle)] text-[var(--text-primary)] text-xs font-medium"
                  >
                    {lm}
                  </span>
                ))}
            </div>
            <button
              type="button"
              onClick={() => setShowAllLandmarks((v) => !v)}
              className="text-xs font-semibold text-[var(--accent-gold)] hover:underline cursor-pointer"
            >
              {showAllLandmarks ? 'Show fewer destinations' : 'See +7 more curated Delhi destinations →'}
            </button>
          </div>
        </section>

        {/* 04 Cohort Budget Estimator */}
        <section id="cohort-estimator" className="stage-card p-6 sm:p-9 border-[var(--border-gold)] space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase text-[var(--accent-gold)]">
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                Institutional Estimator · Starting From ₹3,000 / student / day
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl mt-1">
                Cohort Budget Estimator
              </h2>
            </div>
            <div className="text-left md:text-right">
              <div className="font-mono-tech text-xs text-[var(--text-muted)]">Estimated Starting Total</div>
              <div className="font-display font-extrabold text-3xl text-[var(--accent-gold)]">
                ₹{totalBudget.toLocaleString('en-IN')}
              </div>
              <div className="text-xs text-[var(--text-secondary)]">
                ₹{perStudent.toLocaleString('en-IN')} per student · {students} students × {days} days
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label htmlFor="est-students" className="flex justify-between text-xs font-mono-tech uppercase text-[var(--text-muted)]">
                <span>Cohort Size</span>
                <strong className="text-[var(--text-primary)]">{students} students</strong>
              </label>
              <input
                id="est-students"
                type="range"
                min={15}
                max={120}
                step={5}
                value={students}
                onChange={(e) => setStudents(Number(e.target.value))}
                className="w-full accent-[var(--accent-gold)]"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="est-days" className="flex justify-between text-xs font-mono-tech uppercase text-[var(--text-muted)]">
                <span>Duration</span>
                <strong className="text-[var(--text-primary)]">{days} days</strong>
              </label>
              <input
                id="est-days"
                type="range"
                min={2}
                max={7}
                step={1}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full accent-[var(--accent-stage)]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="est-uni" className="block text-xs font-mono-tech uppercase text-[var(--text-muted)]">
                University / College Name
              </label>
              <input
                id="est-uni"
                type="text"
                value={universityName}
                onChange={(e) => setUniversityName(e.target.value)}
                placeholder="Your Institution Name"
                className="w-full px-3.5 py-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-gold)]"
              />
            </div>
          </div>

          <MagneticButton href={buildWhatsAppUrl(proposalMessage)} external variant="gold" size="lg">
            <MessageCircle className="w-4 h-4" />
            <span>Request Tailored Proposal on WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>
        </section>
      </div>
    </div>
  )
}
