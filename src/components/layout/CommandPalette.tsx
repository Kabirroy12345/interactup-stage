import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ExternalLink, Search, Sparkles, X } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { OUTBOUND_LINKS, VOLUNTEER_WHATSAPP_URL } from '../../data/site'
import { soundEngine } from '../../utils/soundEngine'

interface PaletteItem {
  id: string
  label: string
  category: string
  keywords: string
  to?: string
  href?: string
}

const PALETTE_ITEMS: PaletteItem[] = [
  { id: 'home', label: 'The Stage — Home', category: 'Route', keywords: 'home stage hero story', to: '/' },
  { id: 'speak', label: '30-Second Speaker Booth', category: 'Flagship Tool', keywords: 'mic speech waveform fluency booth', to: '/speak' },
  { id: 'circles', label: 'Find Your Circle (3-Question Matcher)', category: 'Interactive', keywords: 'quiz match circle friends', to: '/circles' },
  { id: 'streak', label: 'Streak Ladder, Simulator & LinkedIn Builder', category: 'Interactive', keywords: 'certificate badge linkedin post streak', to: '/streak' },
  { id: 'committee', label: 'National Core Committee (3D Orbital)', category: 'Governance', keywords: 'team leadership 3d orbital tenure', to: '/committee' },
  { id: 'benefits', label: 'Core Committee Benefits Vault', category: 'Governance', keywords: 'offer letter lor volunteer ngo', to: '/committee/benefits' },
  { id: 'impact', label: 'Impact, Reach Simulator & Brand Partnerships', category: 'Partners', keywords: 'brands colleges sponsors reach simulator collaboration', to: '/impact' },
  { id: 'join', label: 'Unified Join Hub & Campus Chapter Request', category: 'Actions', keywords: 'join whatsapp forms volunteer college chapter', to: '/join' },
  { id: 'initiatives', label: '14+ Initiatives Explorer', category: 'Programs', keywords: 'fluency theatre casing chapters', to: '/initiatives' },
  { id: 'gallery', label: 'Live Experience Gallery', category: 'Archive', keywords: 'talks debates battles reels workshops', to: '/gallery' },
  { id: 'announcements', label: 'Announcements Feed', category: 'Updates', keywords: 'shweta shukla bangalore meetup 5000', to: '/announcements' },
  { id: 'immersion', label: 'University Immersion Program (New Delhi)', category: 'Colleges', keywords: 'delhi immersion mind games budget itinerary', to: '/immersion' },
  { id: 'launchpad', label: 'Startup Launchpad, Mind Nutrients & Competitions', category: 'Founders', keywords: 'startup cofounder pitch mind nutrients competitions', to: '/launchpad' },
  { id: 'portal', label: 'Member Portal Preview', category: 'Preview', keywords: 'leaderboard member preview', to: '/portal-preview' },
  { id: 'wa-community', label: 'Open Official WhatsApp Community', category: 'External', keywords: 'whatsapp chat join group', href: OUTBOUND_LINKS.whatsappCommunity },
  { id: 'wa-volunteer', label: 'Volunteer for NGO (Prefilled WhatsApp)', category: 'External', keywords: 'volunteer round 1 selection', href: VOLUNTEER_WHATSAPP_URL },
  { id: 'form-cofounder', label: 'Submit Co-Founder Pitch Form', category: 'External', keywords: 'cofounder pitch google form', href: OUTBOUND_LINKS.cofounderPitchForm },
  { id: 'form-nutrients', label: 'Apply for Mind Nutrients Invite', category: 'External', keywords: 'mind nutrients form invite', href: OUTBOUND_LINKS.mindNutrientsForm },
]

interface ConciergeAnswer {
  prompt: string
  keywords: string[]
  answer: string
  actionLabel: string
  actionTo?: string
  actionHref?: string
}

const CONCIERGE_KB: ConciergeAnswer[] = [
  {
    prompt: 'How does the 30s Speaker Booth protect my privacy?',
    keywords: ['privacy', 'audio', 'booth', 'mic', 'record', 'device', 'speak'],
    answer:
      'Your audio never leaves your device. The 30-Second Speaker Booth processes waveforms with the browser Web Audio API and computes WPM, filler words, and topic relevance 100% locally — with zero uploads, zero API keys, and a Typed Fallback Mode if mic access is declined.',
    actionLabel: 'Open 30s Speaker Booth',
    actionTo: '/speak',
  },
  {
    prompt: 'What happens if I lose a Streak match?',
    keywords: ['streak', 'lose', 'loss', 'pause', 'reset', 'certificate', 'badge'],
    answer:
      'InteractUp never punishes a tough round by wiping you to zero. A loss pauses your streak instead of resetting it, preserving your tier (Bronze II through Gold I) with a LinkedIn-verifiable Certificate ID so you can resume anytime.',
    actionLabel: 'Test Streak Simulator',
    actionTo: '/streak',
  },
  {
    prompt: "Tell me about Mrs. Shweta Shukla's Fluency Chapters",
    keywords: ['shweta', 'shukla', 'fluency', 'batch', '4', 'stage fear', 'anxiety'],
    answer:
      "Mrs. Shweta Shukla's Fluency Chapters are strictly capped at 4 students per batch so every participant gets real mic time and supportive feedback to overcome stage anxiety — 100% free for InteractUp members.",
    actionLabel: 'Register for Fluency Slot',
    actionHref: OUTBOUND_LINKS.fluencyRegisterForm,
  },
  {
    prompt: 'How do I volunteer for the NGO / Core Committee?',
    keywords: ['volunteer', 'committee', 'round 1', 'selection', 'benefits', 'lor', 'offer'],
    answer:
      'Volunteering opens WhatsApp to +91 83838 48516 with the official Round 1 inquiry message. Core Committee charter privileges include an Official Offer Letter, Certificate of Tenure, LOR, Executive Alum Guild, Board Share/Endowment Charter, and Community Fund access.',
    actionLabel: 'Open Benefits Vault',
    actionTo: '/committee/benefits',
  },
  {
    prompt: 'What is Mind Nutrients & Startup Launchpad?',
    keywords: ['mind', 'nutrients', 'startup', 'cofounder', 'founder', '10 minutes', 'pitch'],
    answer:
      'Mind Nutrients is an invite-only room of 6–7 builders where every person teaches one sharp topic in 10 minutes. Startup Launchpad adds MVP testing, co-founder matching, and venture pitch check-ins across 45+ institutions.',
    actionLabel: 'Explore Launchpad & Mind Nutrients',
    actionTo: '/launchpad',
  },
  {
    prompt: 'How does University Immersion (New Delhi) work?',
    keywords: ['immersion', 'delhi', 'college', 'university', 'budget', 'mind games', 'cost'],
    answer:
      'University Immersion is a customizable 2–7 day New Delhi experiential program for cohorts of 20+ students (starting from ₹3,000/student/day), featuring The Real Delhi Market Challenge, 10 strategic mind games, workshops, and faculty debriefs.',
    actionLabel: 'Open Immersion & Estimator',
    actionTo: '/immersion',
  },
]

function resolveConcierge(input: string): ConciergeAnswer {
  const q = input.toLowerCase()
  let best = CONCIERGE_KB[0]
  let bestScore = -1
  for (const entry of CONCIERGE_KB) {
    let score = 0
    for (const kw of entry.keywords) {
      if (q.includes(kw)) score += 2
    }
    if (score > bestScore) {
      bestScore = score
      best = entry
    }
  }
  if (bestScore <= 0) {
    return {
      prompt: input,
      keywords: [],
      answer:
        'InteractUp is a registered national-level NGO and 100% free student-led public-speaking & leadership movement (5,000+ members, 45+ institutions, 14+ initiatives, 400+ casing outlines solved, 300+ students helped past stage anxiety). Try the 30s Speaker Booth, Find Your Circle, or Join our official WhatsApp community.',
      actionLabel: 'Open Unified Join Hub',
      actionTo: '/join',
    }
  }
  return best
}

export function CommandPalette() {
  const { commandOpen, setCommandOpen } = useApp()
  const [mode, setMode] = useState<'jump' | 'concierge'>('jump')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)

  // Streaming Stage Concierge state
  const [conciergeResult, setConciergeResult] = useState<ConciergeAnswer | null>(null)
  const [streamedText, setStreamedText] = useState('')
  const streamTimerRef = useRef<number | null>(null)

  const inputRef = useRef<HTMLInputElement | null>(null)
  const navigate = useNavigate()

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return PALETTE_ITEMS
    return PALETTE_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q),
    )
  }, [query])

  useEffect(() => {
    if (commandOpen) {
      requestAnimationFrame(() => inputRef.current?.focus())
    }
    return () => {
      if (streamTimerRef.current) window.clearInterval(streamTimerRef.current)
    }
  }, [commandOpen])

  const safeSelected = filtered.length > 0 ? Math.min(selected, filtered.length - 1) : 0

  if (!commandOpen) return null

  const closePalette = () => {
    if (streamTimerRef.current) window.clearInterval(streamTimerRef.current)
    setQuery('')
    setSelected(0)
    setCommandOpen(false)
  }

  const execute = (item: PaletteItem) => {
    soundEngine.playPop()
    closePalette()
    if (item.to) navigate(item.to)
    else if (item.href) window.open(item.href, '_blank', 'noopener,noreferrer')
  }

  const askConcierge = (questionText: string) => {
    if (!questionText.trim()) return
    soundEngine.playPop()
    if (streamTimerRef.current) window.clearInterval(streamTimerRef.current)
    const matched = resolveConcierge(questionText)
    setConciergeResult(matched)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStreamedText(matched.answer)
      return
    }

    const words = matched.answer.split(' ')
    let idx = 0
    setStreamedText('')
    streamTimerRef.current = window.setInterval(() => {
      idx += 2
      setStreamedText(words.slice(0, idx).join(' '))
      if (idx >= words.length && streamTimerRef.current) {
        window.clearInterval(streamTimerRef.current)
        streamTimerRef.current = null
      }
    }, 34)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      closePalette()
      return
    }
    if (mode === 'concierge') {
      if (e.key === 'Enter' && query.trim()) {
        e.preventDefault()
        askConcierge(query)
      }
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelected((s) => (filtered.length ? (s + 1) % filtered.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelected((s) => (filtered.length ? (s - 1 + filtered.length) % filtered.length : 0))
    } else if (e.key === 'Enter' && filtered[safeSelected]) {
      e.preventDefault()
      execute(filtered[safeSelected])
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation and Stage Concierge"
      className="fixed inset-0 z-[90] flex items-start justify-center pt-[10vh] px-4 bg-black/75 backdrop-blur-sm"
      onClick={closePalette}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        {/* Mode Tabs */}
        <div className="flex items-center justify-between px-4 pt-3 pb-2 border-b border-[var(--border-hairline)]">
          <div className="inline-flex gap-1 p-1 rounded-full bg-[var(--bg-subtle)]">
            <button
              type="button"
              onClick={() => {
                setMode('jump')
                requestAnimationFrame(() => inputRef.current?.focus())
              }}
              className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                mode === 'jump'
                  ? 'bg-[var(--accent-stage)] text-[var(--text-inverse)]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              Quick Jump
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('concierge')
                requestAnimationFrame(() => inputRef.current?.focus())
              }}
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                mode === 'concierge'
                  ? 'bg-[var(--accent-gold)] text-[#060911]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              <Sparkles className="w-3 h-3" aria-hidden="true" />
              Stage Concierge
            </button>
          </div>

          <button
            type="button"
            onClick={closePalette}
            aria-label="Close command palette"
            className="p-1 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Input Row */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-hairline)]">
          {mode === 'concierge' ? (
            <Sparkles className="w-4 h-4 text-[var(--accent-gold)] shrink-0" aria-hidden="true" />
          ) : (
            <Search className="w-4 h-4 text-[var(--accent-stage)] shrink-0" aria-hidden="true" />
          )}
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setSelected(0)
            }}
            placeholder={
              mode === 'concierge'
                ? 'Ask anything about InteractUp (press Enter)...'
                : 'Jump to Speaker Booth, Immersion, Volunteer, Circles...'
            }
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none"
          />
          {mode === 'concierge' && query.trim() && (
            <button
              type="button"
              onClick={() => askConcierge(query)}
              className="px-3 py-1 rounded-full bg-[var(--accent-gold)] text-[#060911] text-xs font-bold cursor-pointer shrink-0"
            >
              Ask
            </button>
          )}
        </div>

        {/* Body */}
        {mode === 'jump' ? (
          <ul role="listbox" className="max-h-80 overflow-y-auto p-2 space-y-1">
            {filtered.length === 0 ? (
              <li className="px-4 py-8 text-center text-sm text-[var(--text-muted)] space-y-2">
                <p>No direct route match for “{query}”.</p>
                <button
                  type="button"
                  onClick={() => {
                    setMode('concierge')
                    askConcierge(query)
                  }}
                  className="text-xs font-bold text-[var(--accent-gold)] hover:underline cursor-pointer"
                >
                  Ask Stage Concierge instead →
                </button>
              </li>
            ) : (
              filtered.map((item, idx) => (
                <li key={item.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={idx === safeSelected}
                    onMouseEnter={() => setSelected(idx)}
                    onClick={() => execute(item)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                      idx === safeSelected
                        ? 'bg-[var(--accent-stage-soft)] text-[var(--accent-stage)]'
                        : 'text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-semibold">{item.label}</div>
                      <div className="font-mono-tech text-[11px] text-[var(--text-muted)]">{item.category}</div>
                    </div>
                    {item.href ? (
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                </li>
              ))
            )}
          </ul>
        ) : (
          <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
            <div className="space-y-2">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Instant Ground-Truth Stage Guide (Zero API Keys)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CONCIERGE_KB.map((entry) => (
                  <button
                    key={entry.prompt}
                    type="button"
                    onClick={() => {
                      setQuery(entry.prompt)
                      askConcierge(entry.prompt)
                    }}
                    className="px-3 py-1.5 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-hairline)] hover:border-[var(--border-gold)] text-xs text-[var(--text-primary)] cursor-pointer transition-colors"
                  >
                    {entry.prompt}
                  </button>
                ))}
              </div>
            </div>

            {conciergeResult && (
              <div className="p-4 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-gold)] space-y-3">
                <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  Stage Concierge · Verified Answer
                </div>
                <p className="text-sm text-[var(--text-primary)] leading-relaxed min-h-[3rem]">
                  {streamedText}
                  {streamedText.length < conciergeResult.answer.length && (
                    <span className="inline-block w-1.5 h-4 ml-1 bg-[var(--accent-stage)] animate-pulse align-middle" />
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    closePalette()
                    if (conciergeResult.actionTo) navigate(conciergeResult.actionTo)
                    else if (conciergeResult.actionHref) {
                      window.open(conciergeResult.actionHref, '_blank', 'noopener,noreferrer')
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--accent-stage)] text-[var(--text-inverse)] text-xs font-bold cursor-pointer"
                >
                  <span>{conciergeResult.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
