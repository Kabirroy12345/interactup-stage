import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowUpRight,
  Lock,
  MessageCircle,
  ShieldCheck,
  Unlock,
  X,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { MagneticButton } from '../components/ui/MagneticButton'
import { OUTBOUND_LINKS } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'
import { dataService } from '../services/dataService'

export default function CommitteeBenefitsPage() {
  usePageMeta(
    'National Core Committee Benefits Vault | InteractUp',
    'Explore the official Core Committee charter privileges — offer letter, certificate of tenure, LOR, Executive Alum Guild, endowment charter, community fund — and apply to volunteer.',
  )

  const benefits = dataService.getCommitteeBenefits()
  const volunteer = dataService.getVolunteerFlow()
  const [unlockedIds, setUnlockedIds] = useState<string[]>([benefits[0].id, benefits[1].id])
  const [modalOpen, setModalOpen] = useState(false)

  const toggleCard = (id: string) => {
    setUnlockedIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }

  const unlockAll = () => setUnlockedIds(benefits.map((b) => b.id))
  const allUnlocked = unlockedIds.length === benefits.length

  return (
    <div className="stage-section stage-beam-gold">
      <div className="stage-container space-y-10">
        <div className="space-y-4">
          <Link
            to="/committee"
            className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-[0.14em] text-[var(--text-muted)] hover:text-[var(--accent-stage)]"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Core Committee
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-gold-soft)] border border-[var(--border-gold)] font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                Official Charter Privileges · {unlockedIds.length}/{benefits.length} Unlocked
              </span>
              <h1 className="font-display font-extrabold leading-tight" style={{ fontSize: 'var(--text-h1)' }}>
                The Core Committee Benefits Vault
              </h1>
              <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                Tap any sealed vault card to inspect the official governance, credential, and
                alumni privileges extended to National Core Committee volunteers.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {!allUnlocked && (
                <MagneticButton onClick={unlockAll} variant="outline" size="md">
                  <Unlock className="w-4 h-4" />
                  <span>Unlock All {benefits.length} Cards</span>
                </MagneticButton>
              )}
              <MagneticButton onClick={() => setModalOpen(true)} variant="gold" size="md">
                <MessageCircle className="w-4 h-4" />
                <span>Volunteer for NGO</span>
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Vault Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map((item) => {
            const isUnlocked = unlockedIds.includes(item.id)
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => toggleCard(item.id)}
                whileHover={{ y: -3 }}
                className={`text-left stage-card p-6 flex flex-col justify-between gap-5 min-h-[210px] cursor-pointer transition-all ${
                  isUnlocked
                    ? 'border-[var(--border-gold)] bg-[var(--bg-elevated)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55 hover:border-[var(--border-accent)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--accent-gold)]">
                    {item.code} · {item.category}
                  </span>
                  {isUnlocked ? (
                    <Unlock className="w-4 h-4 text-[var(--accent-gold)]" aria-hidden="true" />
                  ) : (
                    <Lock className="w-4 h-4 text-[var(--text-muted)]" aria-hidden="true" />
                  )}
                </div>

                {isUnlocked ? (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-2"
                  >
                    <h2 className="font-display font-bold text-xl text-[var(--text-primary)]">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.summary}
                    </p>
                  </motion.div>
                ) : (
                  <div className="space-y-2 py-2">
                    <div className="font-display font-bold text-lg text-[var(--text-primary)]">
                      {item.title}
                    </div>
                    <p className="font-mono-tech text-xs text-[var(--accent-stage)]">
                      Tap to unseal charter details →
                    </p>
                  </div>
                )}
              </motion.button>
            )
          })}
        </div>

        {/* Volunteer CTA Strip */}
        <div className="stage-card p-7 sm:p-9 border-[var(--border-gold)] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl">
              Want to volunteer for the NGO &amp; step into Core Committee?
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Message our selection desk on WhatsApp ({OUTBOUND_LINKS.whatsappPhoneDisplay}) to
              check open seats and receive Round 1 selection details.
            </p>
          </div>
          <MagneticButton onClick={() => setModalOpen(true)} variant="gold" size="lg">
            <span>Start Volunteer Inquiry</span>
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>
        </div>
      </div>

      {/* Volunteer Confirmation Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="volunteer-modal-title"
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-lg stage-card p-6 sm:p-8 space-y-5 border-[var(--border-gold)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                  WhatsApp Direct · {OUTBOUND_LINKS.whatsappPhoneDisplay}
                </span>
                <h2 id="volunteer-modal-title" className="font-display font-extrabold text-2xl mt-1">
                  Confirm Volunteer Inquiry
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[var(--text-secondary)]">
              This will open WhatsApp to <strong>{OUTBOUND_LINKS.whatsappPhoneDisplay}</strong> with
              the official prefilled message below:
            </p>

            <blockquote className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] italic">
              “{volunteer.message}”
            </blockquote>

            <div className="flex flex-wrap justify-end gap-3 pt-2">
              <MagneticButton onClick={() => setModalOpen(false)} variant="outline" size="md">
                Cancel
              </MagneticButton>
              <MagneticButton href={volunteer.whatsappUrl} external variant="gold" size="md">
                <span>Proceed to WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
