import { useEffect, useState } from 'react'

/**
 * Preloader as Product: Stage Mic-Check Countdown ("03 → 02 → 01 → ON AIR")
 * Runs once per session (1.4s total), never blocks LCP, skipped under prefers-reduced-motion.
 */
export function Preloader() {
  const [step, setStep] = useState<'3' | '2' | '1' | 'live' | 'done'>(() => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done'
      if (sessionStorage.getItem('interactup-miccheck-seen') === '1') return 'done'
      return '3'
    } catch {
      return 'done'
    }
  })

  useEffect(() => {
    if (step === 'done') return
    try {
      sessionStorage.setItem('interactup-miccheck-seen', '1')
    } catch {
      // ignore
    }
    const t1 = window.setTimeout(() => setStep('2'), 240)
    const t2 = window.setTimeout(() => setStep('1'), 480)
    const t3 = window.setTimeout(() => setStep('live'), 720)
    const t4 = window.setTimeout(() => setStep('done'), 1350)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
      window.clearTimeout(t4)
    }
    // Run countdown timers strictly once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (step === 'done') return null

  const isLive = step === 'live'

  return (
    <div
      aria-hidden="true"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[88] pointer-events-none"
    >
      <div
        className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border backdrop-blur-xl shadow-2xl transition-all duration-300 ${
          isLive
            ? 'bg-[var(--accent-stage)] text-[var(--text-inverse)] border-transparent scale-105'
            : 'bg-[var(--bg-glass-strong)] text-[var(--text-primary)] border-[var(--border-accent)]'
        }`}
      >
        <span
          className={`w-2 h-2 rounded-full ${
            isLive ? 'bg-[var(--text-inverse)]' : 'bg-[var(--accent-live)] animate-pulse-live'
          }`}
        />
        <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.18em] whitespace-nowrap">
          {isLive ? 'ON AIR · THE STAGE IS YOURS' : `STAGE MIC CHECK · 0${step}`}
        </span>
      </div>
    </div>
  )
}
