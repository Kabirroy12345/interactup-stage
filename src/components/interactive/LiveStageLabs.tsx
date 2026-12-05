import { useEffect, useState } from 'react'
import { ArrowRight, CheckCircle2, Flame, Mic, Radio, RotateCcw, Smartphone, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { soundEngine, triggerHaptic } from '../../utils/soundEngine'
import { MagneticButton } from '../ui/MagneticButton'

const POLL_OPTIONS = [
  { id: 'blanking', label: 'Blanking out mid-sentence under pressure' },
  { id: 'fillers', label: 'Saying "um", "uh", or "like" too often' },
  { id: 'speed', label: 'Speaking too fast when nervous' },
  { id: 'judgment', label: 'Worrying about being judged by peers' },
] as const

const REACTIONS = [
  { id: 'mic', emoji: '🎙️', label: 'Mic Drop' },
  { id: 'fire', emoji: '🔥', label: 'Brave Take' },
  { id: 'clap', emoji: '👏', label: 'Applause' },
  { id: 'star', emoji: '✨', label: 'Spotlight' },
] as const

interface FloatingBurst {
  uid: number
  emoji: string
  leftPct: number
  driftPx: number
}

const PHONE_QUIZ = [
  {
    q: 'Someone hands you a mic for 30 seconds. First instinct?',
    a: [
      { label: 'Heart races — I overthink the opener', trait: 'quiet' },
      { label: 'I jump in fast and run out of breath', trait: 'rapid' },
      { label: 'I love sharing ideas with a warm room', trait: 'catalyst' },
    ],
  },
  {
    q: 'Which InteractUp room sounds most exciting right now?',
    a: [
      { label: '4-seat Fluency Chapter (zero judgment)', trait: 'quiet' },
      { label: '2-minute Impromptu Debate Clash', trait: 'rapid' },
      { label: 'Connect Circle or Mind Nutrients', trait: 'catalyst' },
    ],
  },
  {
    q: 'What proof of progress motivates you most?',
    a: [
      { label: 'Hearing myself speak calmly on playback', trait: 'quiet' },
      { label: 'Pause-safe Streak Badges & LinkedIn proof', trait: 'rapid' },
      { label: 'Leading a campus chapter or startup pitch', trait: 'catalyst' },
    ],
  },
] as const

const ARCHETYPES = {
  quiet: {
    title: 'The Quiet Strategist',
    note: 'Deep thinker who shines once the first 10 seconds of stage jitters melt away.',
    to: '/speak',
    cta: 'Warm Up in 30s Booth',
  },
  rapid: {
    title: 'The High-Energy Sprinter',
    note: 'Full of ideas — pacing drills and filler awareness will make your delivery magnetic.',
    to: '/speak',
    cta: 'Check Your WPM Now',
  },
  catalyst: {
    title: 'The Room Catalyst',
    note: 'You bring warmth and momentum — ideal for Connect Circles, Mind Nutrients & Core Committee.',
    to: '/circles',
    cta: 'Match Into Your Circle',
  },
} as const

/**
 * Real-Time Interactive Stage Labs:
 * 1. Live Poll with BroadcastChannel cross-tab sync + canvas-confetti burst
 * 2. Synced Stage Reaction Bursts (zero fake bots)
 * 3. Working Interactive Phone Mockup running a real 3-step Stage Readiness Mini-Quiz
 */
export function LiveStageLabs() {
  // Poll state persisted locally + synced across open tabs via BroadcastChannel
  const [votes, setVotes] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem('interactup-stage-poll-v1')
      if (raw) return JSON.parse(raw) as Record<string, number>
    } catch {
      // ignore
    }
    return { blanking: 0, fillers: 0, speed: 0, judgment: 0 }
  })

  const [myVote, setMyVote] = useState<string | null>(() => {
    try {
      return localStorage.getItem('interactup-stage-my-vote')
    } catch {
      return null
    }
  })

  const [bursts, setBursts] = useState<FloatingBurst[]>([])
  const [reactionCount, setReactionCount] = useState(0)

  // Phone Mockup Quiz state
  const [quizStep, setQuizStep] = useState(0)
  const [traits, setTraits] = useState<Array<'quiet' | 'rapid' | 'catalyst'>>([])

  const spawnBurst = (emoji: string) => {
    const uid = Date.now() + Math.random()
    const leftPct = 15 + Math.random() * 70
    const driftPx = (Math.random() - 0.5) * 60
    setBursts((prev) => [...prev.slice(-14), { uid, emoji, leftPct, driftPx }])
    setReactionCount((c) => c + 1)
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.uid !== uid))
    }, 2200)
  }

  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return
    const ch = new BroadcastChannel('interactup-stage-live')
    ch.onmessage = (ev) => {
      const msg = ev.data
      if (msg?.type === 'poll' && msg.votes) {
        setVotes(msg.votes)
      } else if (msg?.type === 'reaction' && msg.emoji) {
        spawnBurst(msg.emoji)
      }
    }
    return () => ch.close()
  }, [])

  const submitVote = async (optionId: string) => {
    const next = { ...votes, [optionId]: (votes[optionId] ?? 0) + 1 }
    setVotes(next)
    setMyVote(optionId)
    soundEngine.playChime()
    triggerHaptic(15)

    try {
      localStorage.setItem('interactup-stage-poll-v1', JSON.stringify(next))
      localStorage.setItem('interactup-stage-my-vote', optionId)
      if (typeof BroadcastChannel !== 'undefined') {
        const ch = new BroadcastChannel('interactup-stage-live')
        ch.postMessage({ type: 'poll', votes: next })
        ch.close()
      }
    } catch {
      // ignore
    }

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const { default: confetti } = await import('canvas-confetti')
      confetti({
        particleCount: 42,
        spread: 62,
        origin: { y: 0.72 },
        colors: ['#00E5FF', '#F5B73B', '#F4F7FB'],
      })
    }
  }

  const triggerReaction = (emoji: string) => {
    soundEngine.playPop()
    triggerHaptic(8)
    spawnBurst(emoji)
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        const ch = new BroadcastChannel('interactup-stage-live')
        ch.postMessage({ type: 'reaction', emoji })
        ch.close()
      }
    } catch {
      // ignore
    }
  }

  const totalVotes = Object.values(votes).reduce((acc, n) => acc + n, 0)

  const quizDone = quizStep >= PHONE_QUIZ.length
  const dominantTrait: 'quiet' | 'rapid' | 'catalyst' = (() => {
    const counts = { quiet: 0, rapid: 0, catalyst: 0 }
    traits.forEach((tr) => {
      counts[tr] += 1
    })
    if (counts.rapid >= counts.quiet && counts.rapid >= counts.catalyst) return 'rapid'
    if (counts.catalyst >= counts.quiet) return 'catalyst'
    return 'quiet'
  })()
  const quizResult = ARCHETYPES[dominantTrait]

  return (
    <section
      aria-labelledby="stage-labs-heading"
      className="stage-section relative overflow-hidden border-t border-[var(--border-hairline)]"
    >
      {/* Floating Synced Reaction Layer */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 bottom-0 h-64 z-[75] overflow-hidden">
        {bursts.map((b) => (
          <span
            key={b.uid}
            className="absolute bottom-8 text-2xl sm:text-3xl animate-reaction-float select-none"
            style={
              {
                left: `${b.leftPct}%`,
                '--drift-x': `${b.driftPx}px`,
              } as React.CSSProperties
            }
          >
            {b.emoji}
          </span>
        ))}
      </div>

      <div className="stage-container space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-stage)]">
            <Radio className="w-3.5 h-3.5 animate-pulse-live" aria-hidden="true" />
            Interactive Stage Pulse · Live Browser Sync
          </span>
          <h2
            id="stage-labs-heading"
            className="font-display font-extrabold"
            style={{ fontSize: 'var(--text-h2)' }}
          >
            Interact live — right on the stage.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 cols: Live Poll + Synced Stage Reaction Bar */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Live Poll Card */}
            <div className="stage-card p-6 sm:p-7 space-y-5 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-stage-soft)] text-[var(--accent-stage)] font-mono-tech text-[11px] uppercase tracking-[0.12em]">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  Live Stage Poll
                </span>
                <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                  {totalVotes} local session {totalVotes === 1 ? 'vote' : 'votes'} · Syncs across tabs
                </span>
              </div>

              <h3 className="font-display font-bold text-xl sm:text-2xl">
                What hits hardest right before you hold a mic?
              </h3>

              <div className="space-y-2.5">
                {POLL_OPTIONS.map((opt) => {
                  const count = votes[opt.id] ?? 0
                  const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0
                  const picked = myVote === opt.id
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      data-cursor="VOTE"
                      onClick={() => void submitVote(opt.id)}
                      className={`relative w-full text-left p-3.5 sm:p-4 rounded-xl border overflow-hidden cursor-pointer transition-all ${
                        picked
                          ? 'border-[var(--border-accent)] bg-[var(--bg-subtle)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {/* Animated bar */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 transition-all duration-500 pointer-events-none"
                        style={{
                          width: `${pct}%`,
                          background: picked
                            ? 'var(--accent-stage-soft)'
                            : 'rgba(182, 196, 220, 0.08)',
                        }}
                      />
                      <div className="relative z-10 flex items-center justify-between gap-3">
                        <span className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2">
                          {picked && <CheckCircle2 className="w-4 h-4 text-[var(--accent-stage)] shrink-0" />}
                          {opt.label}
                        </span>
                        <span className="font-mono-tech text-xs font-bold text-[var(--accent-gold)] shrink-0">
                          {totalVotes > 0 ? `${pct}%` : 'Vote'}
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>

              <p className="text-xs text-[var(--text-muted)]">
                Tip: Open this page in two tabs to watch votes &amp; reactions sync in real time via
                BroadcastChannel — ready for Supabase Realtime / PartyKit.
              </p>
            </div>

            {/* Live Stage Reaction Dock */}
            <div className="stage-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-gold)] flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                  Stage Reaction Bursts
                </div>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                  Send applause across the auditorium ({reactionCount} fired this session).
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {REACTIONS.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    data-cursor="CHEER"
                    onClick={() => triggerReaction(r.emoji)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-hairline)] hover:border-[var(--border-gold)] hover:scale-105 active:scale-95 text-xs font-semibold text-[var(--text-primary)] cursor-pointer transition-all"
                  >
                    <span aria-hidden="true">{r.emoji}</span>
                    <span>{r.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right 5 cols: Working Interactive Phone Mockup (Mini-Quiz) */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="w-full max-w-[340px] rounded-[38px] p-3 bg-[var(--bg-elevated)] border-2 border-[var(--border-strong)] shadow-2xl">
              {/* Phone Notch */}
              <div className="w-24 h-5 mx-auto mb-3 rounded-full bg-[var(--bg-canvas)] border border-[var(--border-hairline)] flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-[var(--accent-stage)]" />
              </div>

              {/* Phone Screen */}
              <div className="rounded-[28px] bg-[var(--bg-canvas)] border border-[var(--border-hairline)] p-5 min-h-[400px] flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between text-[11px] font-mono-tech text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1 text-[var(--accent-stage)]">
                    <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                    STAGE CHECK
                  </span>
                  <span>{quizDone ? 'DONE' : `${quizStep + 1} / ${PHONE_QUIZ.length}`}</span>
                </div>

                {!quizDone ? (
                  <div className="space-y-4 my-auto">
                    <div className="h-1 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                      <div
                        className="h-full bg-[var(--accent-stage)] transition-all duration-300"
                        style={{ width: `${((quizStep + 1) / PHONE_QUIZ.length) * 100}%` }}
                      />
                    </div>
                    <h3 className="font-display font-bold text-lg leading-snug text-[var(--text-primary)]">
                      {PHONE_QUIZ[quizStep].q}
                    </h3>
                    <div className="space-y-2">
                      {PHONE_QUIZ[quizStep].a.map((ans) => (
                        <button
                          key={ans.label}
                          type="button"
                          onClick={() => {
                            soundEngine.playPop()
                            triggerHaptic(10)
                            setTraits((prev) => [...prev, ans.trait])
                            setQuizStep((s) => s + 1)
                          }}
                          className="w-full text-left px-3.5 py-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-hairline)] hover:border-[var(--border-accent)] text-xs font-medium text-[var(--text-primary)] cursor-pointer transition-colors"
                        >
                          {ans.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 my-auto text-center">
                    <div className="w-12 h-12 mx-auto rounded-2xl bg-[var(--accent-gold-soft)] border border-[var(--border-gold)] flex items-center justify-center text-[var(--accent-gold)]">
                      <Mic className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                      Your Stage Archetype
                    </div>
                    <h3 className="font-display font-extrabold text-xl text-[var(--text-primary)]">
                      {quizResult.title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {quizResult.note}
                    </p>
                    <div className="space-y-2 pt-1">
                      <MagneticButton to={quizResult.to} variant="primary" size="sm" className="w-full">
                        <span>{quizResult.cta}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </MagneticButton>
                      <button
                        type="button"
                        onClick={() => {
                          setQuizStep(0)
                          setTraits([])
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-mono-tech text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" /> Retake Mini-Quiz
                      </button>
                    </div>
                  </div>
                )}

                <div className="pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between text-[10px] font-mono-tech text-[var(--text-muted)]">
                  <span>INTERACTUP MINI-LAB</span>
                  <Link to="/circles" className="text-[var(--accent-stage)] hover:underline">
                    Full Matcher →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
