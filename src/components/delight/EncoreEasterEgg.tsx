import { useCallback, useEffect, useRef, useState } from 'react'
import { Sparkles, X } from 'lucide-react'
import { soundEngine, triggerHaptic } from '../../utils/soundEngine'

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
]

export function EncoreEasterEgg() {
  const [banner, setBanner] = useState(false)
  const indexRef = useRef(0)

  const fireEncore = useCallback(async () => {
    setBanner(true)
    soundEngine.playChime()
    triggerHaptic([15, 30, 15])

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const { default: confetti } = await import('canvas-confetti')
      const colors = ['#00E5FF', '#F5B73B', '#FF3B6B', '#F4F7FB']
      confetti({ particleCount: 75, spread: 78, origin: { y: 0.65 }, colors })
      window.setTimeout(() => {
        confetti({ particleCount: 55, angle: 60, spread: 60, origin: { x: 0.1, y: 0.7 }, colors })
        confetti({ particleCount: 55, angle: 120, spread: 60, origin: { x: 0.9, y: 0.7 }, colors })
      }, 240)
    }

    window.setTimeout(() => setBanner(false), 6500)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const expected = KONAMI[indexRef.current]
      if (e.key === expected || e.key.toLowerCase() === expected) {
        indexRef.current += 1
        if (indexRef.current === KONAMI.length) {
          indexRef.current = 0
          void fireEncore()
        }
      } else {
        indexRef.current = 0
      }
    }

    const onCustomEncore = () => {
      void fireEncore()
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('interactup:encore', onCustomEncore)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('interactup:encore', onCustomEncore)
    }
  }, [fireEncore])

  if (!banner) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[96] max-w-md w-[calc(100%-2rem)] p-4 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-gold)] shadow-2xl flex items-center justify-between gap-3"
    >
      <div className="flex items-center gap-3">
        <span className="w-9 h-9 rounded-xl bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] flex items-center justify-center shrink-0">
          <Sparkles className="w-5 h-5" aria-hidden="true" />
        </span>
        <div>
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
            Encore Unlocked · Backstage Easter Egg
          </div>
          <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
            Standing ovation! You found InteractUp&apos;s secret Encore cue.
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setBanner(false)}
        aria-label="Dismiss easter egg notice"
        className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}
