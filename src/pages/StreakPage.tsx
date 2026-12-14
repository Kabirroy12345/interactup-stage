import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Award,
  Briefcase,
  Check,
  Copy,
  Flame,
  PauseCircle,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trophy,
} from 'lucide-react'
import { MagneticButton } from '../components/ui/MagneticButton'
import { SITE_META } from '../data/site'
import { generateLinkedInPost, type PostTone } from '../data/streak'
import { usePageMeta } from '../hooks/usePageMeta'
import { dataService } from '../services/dataService'

export default function StreakPage() {
  usePageMeta(
    'Certificate Streak Arena & LinkedIn Portfolio Builder | InteractUp',
    'Experience InteractUp’s no-reset Certificate Streak System where losses pause instead of wipe progress, plus our instant LinkedIn Portfolio Builder.',
  )

  const tiers = dataService.getStreakTiers()
  const accomplishments = dataService.getLinkedInAccomplishments()

  // Simulator State
  const [wins, setWins] = useState(2)
  const [paused, setPaused] = useState(false)
  const [feed, setFeed] = useState<string[]>([
    'Streak Simulator ready: win matches to climb Bronze II → Gold I, or test Lose Match to see how your progress pauses safely instead of resetting to zero.',
  ])
  const [badgeImgError, setBadgeImgError] = useState(false)

  const currentTier = tiers[Math.min(wins, tiers.length - 1)]
  const certId = `IU-2026-${currentTier.id.toUpperCase()}-${String(1042 + wins * 73)}`

  const handleWin = () => {
    setPaused(false)
    setWins((prev) => {
      const next = Math.min(tiers.length - 1, prev + 1)
      const tier = tiers[next]
      setFeed((f) => [
        next === prev
          ? `Already at summit tier ${tier.name}! Verified ID ${certId} active.`
          : `Won match! Resumed & unlocked ${tier.name} (Streak: ${next}). ${tier.unlockNote}`,
        ...f.slice(0, 4),
      ])
      return next
    })
  }

  const handleLose = () => {
    setPaused(true)
    setFeed((f) => [
      `Tough round logged — Streak PAUSED at ${currentTier.name} (Streak ${wins} preserved!). Zero reset penalty. Win your next match to pick up right here.`,
      ...f.slice(0, 4),
    ])
  }

  const handleReset = () => {
    setWins(0)
    setPaused(false)
    setFeed(['Simulator reset to Newcomer (0 wins). Step onto the stage to start climbing!'])
  }

  // LinkedIn Builder State
  const [selectedAccomp, setSelectedAccomp] = useState(accomplishments[0].id)
  const [oneSentenceWin, setOneSentenceWin] = useState('')
  const [tone, setTone] = useState<PostTone>('reflective')
  const [copied, setCopied] = useState(false)
  const [verifyOpen, setVerifyOpen] = useState(false)
  const [copiedCertId, setCopiedCertId] = useState(false)

  const handleCopyCertId = async () => {
    try {
      await navigator.clipboard.writeText(certId)
      setCopiedCertId(true)
      window.setTimeout(() => setCopiedCertId(false), 2000)
    } catch {
      // ignore
    }
  }

  const generatedPost = useMemo(
    () => generateLinkedInPost(selectedAccomp, oneSentenceWin, tone),
    [selectedAccomp, oneSentenceWin, tone],
  )

  const handleCopyPost = async () => {
    try {
      await navigator.clipboard.writeText(generatedPost)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // ignore
    }
  }

  return (
    <div className="stage-section stage-beam-gold">
      <div className="stage-container space-y-16">
        {/* Page Header */}
        <div className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-gold-soft)] border border-[var(--border-gold)] font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
            <Award className="w-3.5 h-3.5" aria-hidden="true" />
            Proof of Courage · Zero Reset Fear
          </span>
          <h1 className="font-display font-extrabold leading-tight" style={{ fontSize: 'var(--text-h1)' }}>
            Certificate Streak System &amp; LinkedIn Builder
          </h1>
          <p className="text-[var(--text-secondary)] text-sm sm:text-base">
            Most platforms punish one off-day by wiping your streak to zero. InteractUp pauses your
            streak on a loss so you never lose hard-earned progress — backed by LinkedIn-verifiable
            Certificate IDs.
          </p>
        </div>

        {/* SECTION 1: STREAK LADDER + SIMULATOR */}
        <section aria-labelledby="streak-sim-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Interactive Simulator Controls & Badge Card */}
          <div className="lg:col-span-7 stage-card p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-gold)] flex items-center justify-center overflow-hidden shrink-0">
                  {!badgeImgError ? (
                    <img
                      src={SITE_META.badgePath}
                      alt="InteractUp Certificate Streak Badge"
                      width={56}
                      height={56}
                      onError={() => setBadgeImgError(true)}
                      className="w-14 h-14 object-contain"
                    />
                  ) : (
                    <Trophy className="w-8 h-8 text-[var(--accent-gold)]" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    Interactive Streak Simulator
                  </span>
                  <h2 id="streak-sim-heading" className="font-display font-extrabold text-2xl sm:text-3xl">
                    {currentTier.name}
                  </h2>
                </div>
              </div>

              <div
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono-tech text-xs font-bold self-start sm:self-auto ${
                  paused
                    ? 'bg-[var(--accent-gold-soft)] border border-[var(--border-gold)] text-[var(--accent-gold)]'
                    : 'bg-[var(--accent-ok-soft)] border border-[var(--accent-ok)]/40 text-[var(--accent-ok)]'
                }`}
              >
                {paused ? (
                  <>
                    <PauseCircle className="w-4 h-4" aria-hidden="true" />
                    PAUSED · PROGRESS SAVED
                  </>
                ) : (
                  <>
                    <Flame className="w-4 h-4" aria-hidden="true" />
                    STREAK ACTIVE · {wins} WINS
                  </>
                )}
              </div>
            </div>

            {/* Visual Explanation of Pause vs Reset */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
                <div className="font-mono-tech text-[11px] text-[var(--accent-gold)] uppercase">Rule 01</div>
                <div className="font-semibold text-sm mt-0.5">Loss Pauses Streak</div>
                <div className="text-xs text-[var(--text-muted)] mt-0.5">Never resets your tier to zero.</div>
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
                <div className="font-mono-tech text-[11px] text-[var(--accent-stage)] uppercase">Rule 02</div>
                <div className="font-semibold text-sm mt-0.5">Resume Anytime</div>
                <div className="text-xs text-[var(--text-muted)] mt-0.5">Next win continues upward immediately.</div>
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
                <div className="font-mono-tech text-[11px] text-[var(--accent-ok)] uppercase">Rule 03</div>
                <div className="font-semibold text-sm mt-0.5">LinkedIn Verifiable</div>
                <div className="text-xs font-mono-tech text-[var(--text-muted)] mt-0.5 truncate">{certId}</div>
              </div>
            </div>

            {/* Simulator Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <MagneticButton onClick={handleWin} variant="primary" size="md">
                <Trophy className="w-4 h-4" />
                <span>Simulate Win Match</span>
              </MagneticButton>
              <MagneticButton onClick={handleLose} variant="gold" size="md">
                <PauseCircle className="w-4 h-4" />
                <span>Simulate Loss (Pause Shield)</span>
              </MagneticButton>
              <MagneticButton onClick={handleReset} variant="outline" size="md">
                <RotateCcw className="w-4 h-4" />
                <span>Reset</span>
              </MagneticButton>
            </div>

            {/* Live Simulation Feed */}
            <div className="rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] p-4 space-y-2">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Simulation Feed
              </div>
              <ul className="space-y-2 text-xs sm:text-sm">
                {feed.map((entry, idx) => (
                  <li
                    key={`${entry}-${idx}`}
                    className={idx === 0 ? 'text-[var(--text-primary)] font-medium' : 'text-[var(--text-muted)]'}
                  >
                    {idx === 0 ? '▸ ' : '· '}
                    {entry}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Animated 6-Tier Ladder */}
          <div className="lg:col-span-5 stage-card p-6 sm:p-7 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg">6-Tier Badge Ladder</h3>
              <span className="inline-flex items-center gap-1 text-xs font-mono-tech text-[var(--accent-gold)]">
                <ShieldCheck className="w-3.5 h-3.5" /> Protected Tiers
              </span>
            </div>

            <div className="space-y-2.5">
              {tiers
                .slice(1)
                .reverse()
                .map((tier) => {
                  const reached = wins >= tier.winsRequired
                  const isCurrent = wins === tier.winsRequired
                  return (
                    <motion.div
                      key={tier.id}
                      animate={{ scale: isCurrent ? 1.015 : 1 }}
                      className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-colors ${
                        isCurrent
                          ? paused
                            ? 'bg-[var(--accent-gold-soft)] border-[var(--border-gold)]'
                            : 'bg-[var(--accent-stage-soft)] border-[var(--border-accent)]'
                          : reached
                            ? 'bg-[var(--bg-subtle)] border-[var(--border-strong)]'
                            : 'bg-[var(--bg-canvas)]/55 border-[var(--border-hairline)] opacity-60'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="w-3 h-3 rounded-full shrink-0"
                          style={{ backgroundColor: tier.color }}
                        />
                        <div>
                          <div className="font-display font-bold text-sm text-[var(--text-primary)]">
                            {tier.name}
                          </div>
                          <div className="text-xs text-[var(--text-muted)]">{tier.unlockNote}</div>
                        </div>
                      </div>
                      <span className="font-mono-tech text-xs shrink-0 text-[var(--text-secondary)]">
                        {isCurrent ? (paused ? 'PAUSED' : 'CURRENT') : reached ? 'UNLOCKED' : `${tier.winsRequired}W`}
                      </span>
                    </motion.div>
                  )
                })}
            </div>

            {/* Interactive LinkedIn-Verifiable Certificate ID Preview */}
            <div className="pt-3 border-t border-[var(--border-hairline)] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  LinkedIn Credential Preview
                </span>
                <button
                  type="button"
                  onClick={() => setVerifyOpen((v) => !v)}
                  className="text-xs font-bold text-[var(--accent-gold)] hover:underline cursor-pointer"
                >
                  {verifyOpen ? 'Hide Verification Card' : 'Verify Simulated ID →'}
                </button>
              </div>

              {verifyOpen && (
                <div className="p-4 rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-gold)] space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-ok)]">
                      <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                      Credential Format Verified (Simulator)
                    </span>
                    <span className="font-mono-tech text-[10px] text-[var(--accent-gold)]">
                      {paused ? 'PAUSED · PROTECTED' : 'ACTIVE'}
                    </span>
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="text-[var(--text-muted)]">Issuing Organization</div>
                    <div className="font-semibold text-[var(--text-primary)]">
                      InteractUp · Registered National-Level NGO
                    </div>
                    <div className="text-[var(--text-muted)] pt-1">Credential ID</div>
                    <div className="font-mono-tech font-bold text-[var(--accent-stage)]">{certId}</div>
                    <div className="text-[var(--text-muted)] pt-1">Unlocked Tier</div>
                    <div className="font-semibold text-[var(--text-primary)]">
                      {currentTier.name} ({wins} Verified Streak {wins === 1 ? 'Win' : 'Wins'})
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCertId}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-gold)] cursor-pointer"
                  >
                    {copiedCertId ? <Check className="w-3.5 h-3.5 text-[var(--accent-ok)]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCertId ? 'Copied Credential ID!' : 'Copy LinkedIn Credential ID'}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 2: LINKEDIN PORTFOLIO BUILDER */}
        <section aria-labelledby="linkedin-builder-heading" className="space-y-6">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-stage)]">
              <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
              LinkedIn Portfolio Builder · Zero API Keys
            </span>
            <h2
              id="linkedin-builder-heading"
              className="font-display font-extrabold"
              style={{ fontSize: 'var(--text-h2)' }}
            >
              Turn one brave moment into an authentic LinkedIn post.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Builder Controls */}
            <div className="lg:col-span-6 stage-card p-6 sm:p-7 space-y-5">
              <div className="space-y-2">
                <label className="block font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  1. Pick your accomplishment
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {accomplishments.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedAccomp(item.id)}
                      className={`text-left px-4 py-3 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                        selectedAccomp === item.id
                          ? 'bg-[var(--accent-stage-soft)] border-[var(--border-accent)] text-[var(--accent-stage)] font-semibold'
                          : 'bg-[var(--bg-subtle)]/60 border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="win-sentence"
                  className="block font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]"
                >
                  2. Write your win in one honest sentence
                </label>
                <input
                  id="win-sentence"
                  type="text"
                  value={oneSentenceWin}
                  onChange={(e) => setOneSentenceWin(e.target.value)}
                  placeholder="e.g., I spoke for 2 full minutes on a surprise topic without freezing once."
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-stage)] outline-none"
                />
              </div>

              <div className="space-y-2">
                <span className="block font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  3. Choose your voice
                </span>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: 'reflective', label: 'Reflective & Warm' },
                      { id: 'punchy', label: 'Punchy & Bold' },
                      { id: 'builder', label: 'Builder Log' },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTone(t.id)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                        tone === t.id
                          ? 'bg-[var(--accent-gold)] text-[#060911] border-transparent'
                          : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Authentic LinkedIn Post Preview */}
            <div className="lg:col-span-6 stage-card p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-[var(--border-hairline)]">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[var(--accent-stage-soft)] border border-[var(--border-accent)] flex items-center justify-center font-display font-extrabold text-sm text-[var(--accent-stage)]">
                    IB
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-[var(--text-primary)]">
                      InteractUp Student Builder
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">
                      Public Speaking &amp; Leadership · InteractUp Community · Now
                    </div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[var(--bg-subtle)] font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                  LinkedIn Preview
                </span>
              </div>

              <pre className="whitespace-pre-wrap font-sans text-sm text-[var(--text-primary)] leading-relaxed bg-[var(--bg-canvas)]/70 p-4 rounded-xl border border-[var(--border-hairline)]">
                {generatedPost}
              </pre>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <Sparkles className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                  Ready to paste directly onto LinkedIn
                </span>
                <MagneticButton onClick={handleCopyPost} variant="primary" size="md">
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied Post!' : 'Copy Post Content'}</span>
                </MagneticButton>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
