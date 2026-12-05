import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Compass, RotateCcw, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { MagneticButton } from '../components/ui/MagneticButton'
import { usePageMeta } from '../hooks/usePageMeta'
import { dataService } from '../services/dataService'

export default function CirclesPage() {
  usePageMeta(
    'Find Your Circle — 3-Question Matcher | InteractUp',
    'Answer 3 honest questions to discover your ideal InteractUp speaking, wellness, casing, or startup circle — 100% free.',
  )

  const questions = dataService.getCircleQuestions()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})

  const isComplete = step >= questions.length
  const currentQuestion = questions[step]

  const selectOption = (optionId: string) => {
    const qId = currentQuestion.id
    const nextAnswers = { ...answers, [qId]: optionId }
    setAnswers(nextAnswers)
    setStep((s) => s + 1)
  }

  const recommendations = isComplete
    ? dataService.computeCircleMatches({
        profile: answers.profile ?? 'undergrad',
        priority: answers.priority ?? 'speaking',
        commitment: answers.commitment ?? 'weekly',
      })
    : []

  const restart = () => {
    setAnswers({})
    setStep(0)
  }

  return (
    <div className="stage-section stage-beam min-h-[78vh]">
      <div className="stage-container max-w-4xl">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-stage-soft)] border border-[var(--border-accent)] font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-stage)]">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            3-Question Circle Matcher
          </span>
          <h1 className="font-display font-extrabold" style={{ fontSize: 'var(--text-h1)' }}>
            Find Your Circle
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Three honest answers. Instant mapping to the InteractUp circles, chapters, and cohorts
            built for where you are right now.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8 max-w-lg mx-auto">
          <div className="flex justify-between text-xs font-mono-tech text-[var(--text-muted)] mb-2">
            <span>{isComplete ? 'MATCH READY' : `QUESTION ${step + 1} OF ${questions.length}`}</span>
            <span>{Math.round((Math.min(step, questions.length) / questions.length) * 100)}%</span>
          </div>
          <div className="h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${(Math.min(step, questions.length) / questions.length) * 100}%`,
                background: 'linear-gradient(90deg, var(--accent-stage), var(--accent-gold))',
              }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!isComplete && currentQuestion ? (
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24 }}
              className="stage-card p-6 sm:p-9 space-y-6"
            >
              <div className="space-y-2">
                <span className="font-mono-tech text-xs text-[var(--accent-gold)]">
                  STEP {currentQuestion.step}
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl">
                  {currentQuestion.question}
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">{currentQuestion.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {currentQuestion.options.map((opt) => {
                  const chosen = answers[currentQuestion.id] === opt.id
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => selectOption(opt.id)}
                      className={`group text-left p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                        chosen
                          ? 'bg-[var(--accent-stage-soft)] border-[var(--border-accent)]'
                          : 'bg-[var(--bg-subtle)]/65 border-[var(--border-hairline)] hover:border-[var(--border-accent)] hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      <div>
                        <div className="font-display font-bold text-base sm:text-lg text-[var(--text-primary)] group-hover:text-[var(--accent-stage)] transition-colors">
                          {opt.label}
                        </div>
                        <div className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
                          {opt.hint}
                        </div>
                      </div>
                      <ArrowRight
                        className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[var(--accent-stage)] group-hover:translate-x-1 transition-all shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                  )
                })}
              </div>

              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Previous Question
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="stage-card stage-beam-gold p-6 sm:p-8 border-[var(--border-gold)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                    <Sparkles className="w-3.5 h-3.5" /> Curated InteractUp Matches
                  </span>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl">
                    Here are your 3 best-fit circles.
                  </h2>
                </div>
                <MagneticButton onClick={restart} variant="outline" size="sm">
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake Matcher</span>
                </MagneticButton>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {recommendations.map((rec, idx) => (
                  <div
                    key={rec.id}
                    className={`stage-card p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6 ${
                      idx === 0 ? 'border-[var(--border-accent)] shadow-[var(--shadow-glow)]' : ''
                    }`}
                  >
                    <div className="space-y-2.5 max-w-xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono-tech text-[11px] uppercase tracking-[0.12em] ${
                            idx === 0
                              ? 'bg-[var(--accent-stage-soft)] text-[var(--accent-stage)]'
                              : 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          {rec.tag}
                        </span>
                        <span className="text-xs text-[var(--text-muted)]">{rec.format}</span>
                      </div>

                      <h3 className="font-display font-bold text-xl sm:text-2xl">{rec.name}</h3>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {rec.matchReason}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
                      <MagneticButton
                        href={rec.isExternal ? rec.actionHref : undefined}
                        to={!rec.isExternal ? rec.actionHref : undefined}
                        external={rec.isExternal}
                        variant={idx === 0 ? 'primary' : 'gold'}
                        size="md"
                      >
                        <span>{rec.actionLabel}</span>
                        {rec.isExternal ? (
                          <ArrowUpRight className="w-4 h-4" />
                        ) : (
                          <ArrowRight className="w-4 h-4" />
                        )}
                      </MagneticButton>

                      {rec.secondaryTo && (
                        <Link
                          to={rec.secondaryTo}
                          className="text-center text-xs font-semibold text-[var(--accent-stage)] hover:underline py-1"
                        >
                          Try interactive preview →
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
