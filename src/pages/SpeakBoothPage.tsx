import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Check,
  Copy,
  Download,
  Eye,
  Keyboard,
  Lock,
  Mic,
  RefreshCw,
  Share2,
  Sparkles,
  Square,
  TrendingUp,
  Volume2,
} from 'lucide-react'
import { WaveformCanvas } from '../components/booth/WaveformCanvas'
import { renderScorecardPng } from '../components/booth/ResultCardExporter'
import { MagneticButton } from '../components/ui/MagneticButton'
import { useApp } from '../context/AppContext'
import { analyzeSpeech, FILLER_PATTERNS, type BoothScorecard, type BoothTopic } from '../data/booth'
import { OUTBOUND_LINKS } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'
import { dataService } from '../services/dataService'

interface BrowserSpeechRecognition extends EventTarget {
  continuous: boolean
  interimResults: boolean
  lang: string
  onresult: ((event: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null
  onerror: ((event: { error: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

type BoothMode = 'voice' | 'typed'
type TopicCategoryFilter = 'All' | BoothTopic['category']

interface LocalBoothRun {
  id: number
  score: number
  wpm: number
  fillers: number
  category: string
}

const TOPIC_CATEGORIES: TopicCategoryFilter[] = [
  'All',
  'Stage & Confidence',
  'Debate Clash',
  'Founder Pitch',
  'Campus & Life',
]

const DURATION_SECONDS = 30

function highlightFillers(text: string): Array<{ text: string; isFiller: boolean }> {
  if (!text) return []
  const combined = new RegExp(
    FILLER_PATTERNS.map((f) => `(?:${f.regex.source})`).join('|'),
    'gi',
  )
  const parts: Array<{ text: string; isFiller: boolean }> = []
  let lastIndex = 0

  for (const match of text.matchAll(combined)) {
    const start = match.index ?? 0
    if (start > lastIndex) {
      parts.push({ text: text.slice(lastIndex, start), isFiller: false })
    }
    if (match[0]) {
      parts.push({ text: match[0], isFiller: true })
    }
    lastIndex = start + match[0].length
  }

  if (lastIndex < text.length) {
    parts.push({ text: text.slice(lastIndex), isFiller: false })
  }

  return parts
}

const SAMPLE_TAKES: Record<string, string> = {
  'first-step':
    'Most students wait until they feel 100 percent ready before holding a mic, um, and that moment almost never comes. When you start imperfectly, like, even with a shaky voice, your confidence builds through real action and practice. Every great speaker began with a nervous first round.',
  default:
    'I used to overthink every single sentence before speaking in college, um, afraid of sounding nervous. Stepping up for thirty seconds taught me that clarity comes from action, not waiting. With supportive peers and honest practice, stage fear shrinks fast and real confidence takes over.',
}

export default function SpeakBoothPage() {
  usePageMeta(
    '30-Second Speaker Booth — On-Device Voice Practice | InteractUp',
    'Conquer stage anxiety in 30 seconds. Live audio waveform, on-device transcription, fluency scorecard, filler word detector, and shareable result card.',
  )

  const { theme } = useApp()
  const topics = useMemo(() => dataService.getBoothTopics(), [])
  const [topicCategory, setTopicCategory] = useState<TopicCategoryFilter>('All')
  const [topic, setTopic] = useState<BoothTopic>(() => topics[0])
  const [cardPreviewUrl, setCardPreviewUrl] = useState<string | null>(null)
  const [history, setHistory] = useState<LocalBoothRun[]>(() => {
    try {
      const raw = localStorage.getItem('interactup-booth-history-v1')
      return raw ? (JSON.parse(raw) as LocalBoothRun[]) : []
    } catch {
      return []
    }
  })

  const logRun = useCallback((result: BoothScorecard) => {
    if (result.wordCount <= 0) return
    setHistory((prev) => {
      const next: LocalBoothRun[] = [
        ...prev.slice(-4),
        {
          id: Date.now(),
          score: result.fluencyScore,
          wpm: result.wpm,
          fillers: result.fillerCount,
          category: result.topic.category,
        },
      ]
      try {
        localStorage.setItem('interactup-booth-history-v1', JSON.stringify(next))
      } catch {
        // ignore
      }
      return next
    })
  }, [])

  const speechApiSupported = useMemo(() => {
    if (typeof window === 'undefined') return false
    const w = window as unknown as {
      SpeechRecognition?: new () => BrowserSpeechRecognition
      webkitSpeechRecognition?: new () => BrowserSpeechRecognition
    }
    return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition)
  }, [])

  const [mode, setMode] = useState<BoothMode>(() => (speechApiSupported ? 'voice' : 'typed'))
  const [isRecording, setIsRecording] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(DURATION_SECONDS)
  const [finalTranscript, setFinalTranscript] = useState('')
  const [interimTranscript, setInterimTranscript] = useState('')
  const [typedText, setTypedText] = useState('')
  const [statusMessage, setStatusMessage] = useState<string>(
    speechApiSupported
      ? 'Mic ready. Click Start 30s Challenge or switch to Typed Mode anytime.'
      : 'Web Speech API is not available in this browser — Typed / Pasted Practice Mode is ready with full on-device scoring.',
  )
  const [scorecard, setScorecard] = useState<BoothScorecard | null>(null)
  const [copiedSummary, setCopiedSummary] = useState(false)
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null)

  const streamRef = useRef<MediaStream | null>(null)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null)
  const timerRef = useRef<number | null>(null)
  const startTimeRef = useRef<number>(0)
  const finalRef = useRef('')
  const interimRef = useRef('')
  const typedRef = useRef('')

  useEffect(() => {
    typedRef.current = typedText
  }, [typedText])

  const teardownMedia = useCallback(() => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onend = null
        recognitionRef.current.stop()
      } catch {
        // ignore
      }
      recognitionRef.current = null
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
    if (audioCtxRef.current) {
      void audioCtxRef.current.close()
      audioCtxRef.current = null
    }
    setAnalyser(null)
  }, [])

  const finishSession = useCallback(
    (activeMode: BoothMode) => {
      const elapsed = Math.max(1, Math.min(DURATION_SECONDS, (Date.now() - startTimeRef.current) / 1000))
      teardownMedia()
      setIsRecording(false)

      const combinedTranscript =
        activeMode === 'typed'
          ? typedRef.current.trim()
          : `${finalRef.current} ${interimRef.current}`.trim()

      const result = analyzeSpeech(combinedTranscript, topic, elapsed)
      setScorecard(result)
      setCardPreviewUrl(null)
      logRun(result)
      setStatusMessage(
        combinedTranscript
          ? 'Round complete! Inspect your on-device diagnostic scorecard below.'
          : 'No words were captured. Try speaking closer to your mic or use Typed Practice Mode.',
      )
    },
    [logRun, teardownMedia, topic],
  )

  useEffect(() => {
    return () => teardownMedia()
  }, [teardownMedia])

  const pickRandomTopic = (forcedCategory?: TopicCategoryFilter) => {
    const activeCat = forcedCategory ?? topicCategory
    const pool = activeCat === 'All' ? topics : topics.filter((t) => t.category === activeCat)
    const others = pool.filter((t) => t.id !== topic.id)
    const next = others[Math.floor(Math.random() * others.length)] ?? pool[0] ?? topics[0]
    setTopic(next)
    setScorecard(null)
    setCardPreviewUrl(null)
  }

  const startChallenge = async () => {
    setScorecard(null)
    setFinalTranscript('')
    setInterimTranscript('')
    finalRef.current = ''
    interimRef.current = ''
    setSecondsLeft(DURATION_SECONDS)
    startTimeRef.current = Date.now()

    if (mode === 'typed') {
      setIsRecording(true)
      setStatusMessage('30s timer running — type or paste your impromptu take below, then click Finish & Score.')
      timerRef.current = window.setInterval(() => {
        const elapsed = (Date.now() - startTimeRef.current) / 1000
        const rem = Math.max(0, DURATION_SECONDS - elapsed)
        setSecondsLeft(Math.ceil(rem))
        if (rem <= 0) finishSession('typed')
      }, 200)
      return
    }

    // Voice mode: acquire Web Audio AnalyserNode + Web Speech Recognition
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('no-media')
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream
      const audioCtx = new AudioContext()
      audioCtxRef.current = audioCtx
      const source = audioCtx.createMediaStreamSource(stream)
      const node = audioCtx.createAnalyser()
      node.fftSize = 256
      node.smoothingTimeConstant = 0.8
      source.connect(node)
      setAnalyser(node)
    } catch {
      teardownMedia()
      setMode('typed')
      setStatusMessage(
        'Microphone permission was denied or unavailable — switched smoothly to Typed Practice Mode so you can still get a full scorecard.',
      )
      return
    }

    // Start Web Speech API if supported
    const w = window as unknown as {
      SpeechRecognition?: new () => BrowserSpeechRecognition
      webkitSpeechRecognition?: new () => BrowserSpeechRecognition
    }
    const SpeechCtor = w.SpeechRecognition || w.webkitSpeechRecognition
    if (SpeechCtor) {
      const rec = new SpeechCtor()
      rec.continuous = true
      rec.interimResults = true
      rec.lang = 'en-IN'
      rec.onresult = (event) => {
        let finalChunk = ''
        let interimChunk = ''
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i]
          if (res.isFinal) {
            finalChunk += `${res[0].transcript} `
          } else {
            interimChunk += res[0].transcript
          }
        }
        if (finalChunk) {
          finalRef.current = `${finalRef.current} ${finalChunk}`.trim()
          setFinalTranscript(finalRef.current)
        }
        interimRef.current = interimChunk
        setInterimTranscript(interimChunk)
      }
      rec.onerror = (ev) => {
        if (ev.error === 'not-allowed') {
          setStatusMessage('Speech recognition blocked — switch to Typed Mode to score any text.')
        }
      }
      try {
        rec.start()
        recognitionRef.current = rec
      } catch {
        // continue with waveform even if speech API fails to start
      }
    }

    setIsRecording(true)
    setStatusMessage('ON AIR — speak naturally for 30 seconds. Your audio never leaves your device.')
    timerRef.current = window.setInterval(() => {
      const elapsed = (Date.now() - startTimeRef.current) / 1000
      const rem = Math.max(0, DURATION_SECONDS - elapsed)
      setSecondsLeft(Math.ceil(rem))
      if (rem <= 0) finishSession('voice')
    }, 200)
  }

  const scoreTypedImmediately = () => {
    const text = typedText.trim()
    if (!text) return
    const elapsed = isRecording
      ? Math.max(5, Math.min(DURATION_SECONDS, (Date.now() - startTimeRef.current) / 1000))
      : 28
    teardownMedia()
    setIsRecording(false)
    const result = analyzeSpeech(text, topic, elapsed)
    setScorecard(result)
    setCardPreviewUrl(null)
    logRun(result)
    setStatusMessage('Typed take analyzed on-device! Review your fluency breakdown below.')
  }

  const handleTogglePreview = () => {
    if (!scorecard) return
    if (cardPreviewUrl) {
      setCardPreviewUrl(null)
      return
    }
    const url = renderScorecardPng(scorecard)
    if (url) setCardPreviewUrl(url)
  }

  const handleDownloadCard = () => {
    if (!scorecard) return
    const dataUrl = renderScorecardPng(scorecard)
    if (!dataUrl) return
    const a = document.createElement('a')
    a.href = dataUrl
    a.download = `interactup-booth-score-${scorecard.fluencyScore}.png`
    a.click()
  }

  const handleCopySummary = async () => {
    if (!scorecard) return
    const summary = [
      `🎙️ InteractUp 30-Second Speaker Booth Scorecard`,
      `Topic: "${scorecard.topic.prompt}"`,
      `Fluency Score: ${scorecard.fluencyScore}/100 · Pace: ${scorecard.wpm} WPM (${scorecard.paceBand})`,
      `Filler Words: ${scorecard.fillerCount} · Topic Relevance: ${scorecard.relevanceScore}%`,
      `Try yours free at interactup.in/speak`,
    ].join('\n')
    try {
      await navigator.clipboard.writeText(summary)
      setCopiedSummary(true)
      window.setTimeout(() => setCopiedSummary(false), 2000)
    } catch {
      // ignore
    }
  }

  const highlightedParts = useMemo(
    () => (scorecard?.transcript ? highlightFillers(scorecard.transcript) : []),
    [scorecard],
  )

  return (
    <div className="stage-section stage-beam">
      <div className="stage-container space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-live-soft)] border border-[var(--accent-live)]/40 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-live)]">
                <span className="w-2 h-2 rounded-full bg-[var(--accent-live)] animate-pulse-live" />
                Flagship Interactive Studio
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-ok-soft)] text-[var(--accent-ok)] text-xs font-semibold">
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                Your audio never leaves your device.
              </span>
            </div>

            <h1 className="font-display font-extrabold leading-tight" style={{ fontSize: 'var(--text-h1)' }}>
              The 30-Second Speaker Booth
            </h1>
            <p className="text-[var(--text-secondary)] text-sm sm:text-base">
              Spin a spontaneous prompt, watch your live voice waveform, and get an instant on-device
              fluency scorecard — WPM, filler words highlighted, topic relevance, and a shareable card.
            </p>
          </div>

          {/* Mode Toggle */}
          <div
            role="tablist"
            aria-label="Practice input mode"
            className="inline-flex p-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'voice'}
              onClick={() => {
                if (isRecording) return
                setMode('voice')
              }}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                mode === 'voice'
                  ? 'bg-[var(--accent-stage)] text-[var(--text-inverse)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Mic className="w-3.5 h-3.5" aria-hidden="true" />
              Live Mic Mode
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'typed'}
              onClick={() => {
                if (isRecording) return
                setMode('typed')
              }}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                mode === 'typed'
                  ? 'bg-[var(--accent-stage)] text-[var(--text-inverse)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Keyboard className="w-3.5 h-3.5" aria-hidden="true" />
              Typed / Fallback Mode
            </button>
          </div>
        </div>

        {/* Main Studio Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Console: Prompt + Waveform + Controls */}
          <div className="lg:col-span-7 stage-card p-6 sm:p-8 space-y-6">
            {/* Prompt Category Filter Chips */}
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter prompt category">
              {TOPIC_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  disabled={isRecording}
                  onClick={() => {
                    setTopicCategory(cat)
                    pickRandomTopic(cat)
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer disabled:opacity-40 ${
                    topicCategory === cat
                      ? 'bg-[var(--accent-gold-soft)] border-[var(--border-gold)] text-[var(--accent-gold)]'
                      : 'bg-[var(--bg-canvas)] border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Prompt Bar */}
            <div className="p-5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.15em] text-[var(--accent-gold)]">
                  Prompt · {topic.category}
                </span>
                <button
                  type="button"
                  disabled={isRecording}
                  onClick={() => pickRandomTopic()}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-accent)] disabled:opacity-40 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  New Random Topic
                </button>
              </div>
              <p className="font-display font-bold text-xl sm:text-2xl leading-snug text-[var(--text-primary)]">
                “{topic.prompt}”
              </p>
            </div>

            {/* Studio Timer + Waveform */}
            <div className="rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.14em]">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      isRecording
                        ? 'bg-[var(--accent-live)] animate-pulse-live'
                        : 'bg-[var(--accent-stage)]'
                    }`}
                  />
                  <span className={isRecording ? 'text-[var(--accent-live)]' : 'text-[var(--text-muted)]'}>
                    {isRecording ? 'ON AIR · LOCAL ONLY' : 'STUDIO STANDBY'}
                  </span>
                </div>
                <div
                  aria-live="off"
                  className="font-mono-tech font-bold text-2xl sm:text-3xl text-[var(--text-primary)]"
                >
                  00:{String(secondsLeft).padStart(2, '0')}
                </div>
              </div>

              {/* Countdown Bar */}
              <div className="h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                <div
                  className="h-full transition-all duration-200"
                  style={{
                    width: `${(secondsLeft / DURATION_SECONDS) * 100}%`,
                    background:
                      secondsLeft <= 7
                        ? 'var(--accent-live)'
                        : 'linear-gradient(90deg, var(--accent-stage), var(--accent-gold))',
                  }}
                />
              </div>

              <WaveformCanvas analyser={analyser} isRecording={isRecording} isLight={theme === 'light'} />
            </div>

            {/* Live Transcript or Typed Fallback Area */}
            {mode === 'voice' ? (
              <div className="rounded-2xl bg-[var(--bg-subtle)]/70 border border-[var(--border-hairline)] p-4 min-h-[112px]">
                <div className="flex items-center justify-between text-xs font-mono-tech uppercase tracking-[0.12em] text-[var(--text-muted)] mb-2">
                  <span className="inline-flex items-center gap-1.5">
                    <Volume2 className="w-3.5 h-3.5 text-[var(--accent-stage)]" /> Live Captions (On-Device)
                  </span>
                  {!speechApiSupported && (
                    <span className="text-[var(--accent-gold)]">Speech API limited — try Typed Mode</span>
                  )}
                </div>
                <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                  {finalTranscript || interimTranscript ? (
                    <>
                      <span>{finalTranscript}</span>{' '}
                      <span className="text-[var(--text-muted)] italic">{interimTranscript}</span>
                    </>
                  ) : (
                    <span className="text-[var(--text-muted)]">
                      Your live transcript appears here as soon as you start speaking…
                    </span>
                  )}
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="typed-speech" className="text-xs font-mono-tech uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Typed / Pasted Speech Practice
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setTypedText(SAMPLE_TAKES[topic.id] ?? SAMPLE_TAKES.default)
                    }
                    className="text-xs font-semibold text-[var(--accent-stage)] hover:underline cursor-pointer"
                  >
                    Load sample 30s take →
                  </button>
                </div>
                <textarea
                  id="typed-speech"
                  rows={4}
                  value={typedText}
                  onChange={(e) => setTypedText(e.target.value)}
                  placeholder="Type or paste what you would say in 30 seconds — we'll compute WPM, highlight fillers, check topic relevance, and generate your scorecard..."
                  className="w-full rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-strong)] p-4 text-sm sm:text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-stage)] outline-none"
                />
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              {!isRecording ? (
                <MagneticButton onClick={startChallenge} variant="primary" size="lg">
                  <Mic className="w-4 h-4" />
                  <span>{mode === 'voice' ? 'Start 30s Challenge' : 'Start 30s Typed Timer'}</span>
                </MagneticButton>
              ) : (
                <MagneticButton onClick={() => finishSession(mode)} variant="gold" size="lg">
                  <Square className="w-4 h-4" />
                  <span>Finish &amp; Compute Scorecard</span>
                </MagneticButton>
              )}

              {mode === 'typed' && typedText.trim().length > 0 && !isRecording && (
                <MagneticButton onClick={scoreTypedImmediately} variant="gold" size="lg">
                  <Sparkles className="w-4 h-4" />
                  <span>Analyze Now</span>
                </MagneticButton>
              )}
            </div>

            <p role="status" className="text-xs text-[var(--text-muted)]">
              {statusMessage}
            </p>

            {/* On-Device Personal Practice History Strip */}
            {history.length > 0 && (
              <div className="pt-4 border-t border-[var(--border-hairline)] space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono-tech">
                  <span className="inline-flex items-center gap-1.5 uppercase tracking-[0.12em] text-[var(--accent-stage)]">
                    <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
                    Your Local Progress ({history.length} {history.length === 1 ? 'round' : 'rounds'})
                  </span>
                  <span className="text-[var(--accent-gold)]">
                    Best: {Math.max(...history.map((h) => h.score))}/100
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {history.map((run, idx) => (
                    <div
                      key={run.id}
                      className="p-2.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-center"
                    >
                      <div className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                        RUN #{idx + 1}
                      </div>
                      <div className="font-display font-extrabold text-base text-[var(--accent-stage)]">
                        {run.score}
                      </div>
                      <div className="font-mono-tech text-[10px] text-[var(--text-secondary)]">
                        {run.wpm} wpm
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Panel: Diagnostic Scorecard & Shareable Exporter */}
          <div className="lg:col-span-5 space-y-5">
            {scorecard ? (
              <div className="stage-card p-6 sm:p-7 space-y-6 border-[var(--border-accent)] shadow-[var(--shadow-glow)]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                      Diagnostic Scorecard
                    </span>
                    <h2 className="font-display font-extrabold text-2xl mt-1">
                      Fluency Score: {scorecard.fluencyScore}
                      <span className="text-base text-[var(--text-muted)] font-normal">/100</span>
                    </h2>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[var(--accent-stage-soft)] text-[var(--accent-stage)] font-mono-tech text-xs font-bold">
                    {scorecard.paceBand}
                  </span>
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {scorecard.verdict}
                </p>

                {/* 4 Diagnostic KPIs */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
                    <div className="font-mono-tech text-[11px] uppercase text-[var(--text-muted)]">Pace</div>
                    <div className="font-display font-extrabold text-2xl text-[var(--accent-stage)] mt-0.5">
                      {scorecard.wpm} <span className="text-xs font-normal">WPM</span>
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">Ideal: 110–160 WPM</div>
                  </div>
                  <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
                    <div className="font-mono-tech text-[11px] uppercase text-[var(--text-muted)]">Filler Words</div>
                    <div
                      className="font-display font-extrabold text-2xl mt-0.5"
                      style={{
                        color: scorecard.fillerCount <= 2 ? 'var(--accent-ok)' : 'var(--accent-live)',
                      }}
                    >
                      {scorecard.fillerCount}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      {scorecard.fillerCleanlinessScore}% cleanliness
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
                    <div className="font-mono-tech text-[11px] uppercase text-[var(--text-muted)]">Topic Relevance</div>
                    <div className="font-display font-extrabold text-2xl text-[var(--accent-gold)] mt-0.5">
                      {scorecard.relevanceScore}%
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      {scorecard.matchedKeywords.length} keyword links
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
                    <div className="font-mono-tech text-[11px] uppercase text-[var(--text-muted)]">Output</div>
                    <div className="font-display font-extrabold text-2xl text-[var(--text-primary)] mt-0.5">
                      {scorecard.wordCount} <span className="text-xs font-normal">words</span>
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">in {scorecard.elapsedSeconds}s</div>
                  </div>
                </div>

                {/* Transparent Formula */}
                <div className="p-3.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-xs text-[var(--text-secondary)] space-y-1">
                  <div className="font-mono-tech uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Transparent On-Device Formula
                  </div>
                  <p>
                    Fluency = <strong>40% Pace</strong> ({scorecard.paceScore}) +{' '}
                    <strong>35% Filler Cleanliness</strong> ({scorecard.fillerCleanlinessScore}) +{' '}
                    <strong>25% Relevance</strong> ({scorecard.relevanceScore})
                  </p>
                </div>

                {/* Highlighted Transcript */}
                {highlightedParts.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-xs font-mono-tech uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      Transcript with Fillers Highlighted
                    </div>
                    <div className="p-4 rounded-xl bg-[var(--bg-subtle)] text-sm leading-relaxed text-[var(--text-primary)] max-h-40 overflow-y-auto">
                      {highlightedParts.map((part, idx) => (
                        <Fragment key={idx}>
                          {part.isFiller ? (
                            <mark className="px-1.5 py-0.5 rounded bg-[var(--accent-live-soft)] text-[var(--accent-live)] font-semibold">
                              {part.text}
                            </mark>
                          ) : (
                            part.text
                          )}
                        </Fragment>
                      ))}
                    </div>
                  </div>
                )}

                {/* Share & Export */}
                <div className="space-y-2.5 pt-1">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <MagneticButton onClick={handleDownloadCard} variant="primary" size="sm" className="w-full">
                      <Download className="w-4 h-4" />
                      <span>Download PNG</span>
                    </MagneticButton>
                    <MagneticButton onClick={handleTogglePreview} variant="outline" size="sm" className="w-full">
                      <Eye className="w-4 h-4" />
                      <span>{cardPreviewUrl ? 'Hide Card' : 'Preview Card'}</span>
                    </MagneticButton>
                    <MagneticButton onClick={handleCopySummary} variant="outline" size="sm" className="w-full">
                      {copiedSummary ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      <span>{copiedSummary ? 'Copied!' : 'Copy Score'}</span>
                    </MagneticButton>
                  </div>

                  {cardPreviewUrl && (
                    <div className="p-3 rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-gold)] space-y-2">
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                        1080×1080 Shareable PNG Preview (Generated Locally)
                      </div>
                      <img
                        src={cardPreviewUrl}
                        alt="Generated InteractUp 30-Second Speaker Booth Scorecard"
                        className="w-full rounded-xl border border-[var(--border-hairline)]"
                      />
                    </div>
                  )}

                  <MagneticButton
                    href={OUTBOUND_LINKS.speakerBoothShare}
                    external
                    variant="gold"
                    size="md"
                    className="w-full"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Share Result in WhatsApp Booth Group</span>
                  </MagneticButton>
                </div>
              </div>
            ) : (
              <div className="stage-card p-6 sm:p-7 space-y-5">
                <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-stage)]">
                  How The Booth Scores You
                </span>
                <h2 className="font-display font-bold text-xl">
                  Built to replace fear with clear, honest feedback.
                </h2>
                <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono-tech text-xs text-[var(--accent-stage)] mt-0.5">01</span>
                    <span>
                      <strong className="text-[var(--text-primary)]">Speaking Pace (40%):</strong> Targets the 110–160 WPM sweet spot where audiences lean in without feeling rushed.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono-tech text-xs text-[var(--accent-stage)] mt-0.5">02</span>
                    <span>
                      <strong className="text-[var(--text-primary)]">Filler Detector (35%):</strong> Flags “um”, “uh”, “like”, “you know”, “actually”, and “basically” directly inside your transcript.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono-tech text-xs text-[var(--accent-stage)] mt-0.5">03</span>
                    <span>
                      <strong className="text-[var(--text-primary)]">Topic Relevance (25%):</strong> Measures keyword alignment with your prompt so you stay anchored under pressure.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono-tech text-xs text-[var(--accent-gold)] mt-0.5">04</span>
                    <span>
                      <strong className="text-[var(--text-primary)]">100% On-Device Privacy:</strong> Your audio never leaves your device. No servers, no cloud recordings, zero sign-up.
                    </span>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
