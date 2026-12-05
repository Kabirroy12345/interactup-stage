import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { soundEngine, triggerHaptic } from '../../utils/soundEngine'

/**
 * Circular Stage-Clock Scroll Progress Ring (bottom-right)
 * Replaces a plain bar with a live stage-clock timer ring + click-to-top.
 */
export function StageClockProgress() {
  const [pct, setPct] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const total = doc.scrollHeight - doc.clientHeight
      const ratio = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0
      setPct(Math.round(ratio * 100))
      setVisible(window.scrollY > 220)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  const r = 20
  const circ = 2 * Math.PI * r
  const offset = circ * (1 - pct / 100)

  return (
    <button
      type="button"
      onClick={() => {
        soundEngine.playPop()
        triggerHaptic(10)
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }}
      data-cursor="TOP"
      aria-label={`Scroll progress ${pct}%. Click to return to top of stage`}
      title={`Stage progress: ${pct}% — Back to top`}
      className="fixed bottom-5 right-5 z-[70] w-12 h-12 rounded-full bg-[var(--bg-glass-strong)] backdrop-blur-xl border border-[var(--border-strong)] shadow-xl flex items-center justify-center group cursor-pointer hover:border-[var(--accent-stage)] transition-all"
    >
      <svg width="48" height="48" viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle
          cx="24"
          cy="24"
          r={r}
          fill="none"
          stroke="var(--border-hairline)"
          strokeWidth="2.5"
        />
        <circle
          cx="24"
          cy="24"
          r={r}
          fill="none"
          stroke={pct >= 88 ? 'var(--accent-gold)' : 'var(--accent-stage)'}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="font-mono-tech text-[10px] font-bold text-[var(--text-primary)] group-hover:hidden">
        {String(pct).padStart(2, '0')}
      </span>
      <ArrowUp className="w-4 h-4 text-[var(--accent-stage)] hidden group-hover:block" aria-hidden="true" />
    </button>
  )
}
