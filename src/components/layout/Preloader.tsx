import { useEffect, useState } from 'react'

/**
 * Non-LCP-blocking theatrical stage curtain sweep.
 * Plays once per session (380ms), skipped immediately under prefers-reduced-motion.
 */
export function Preloader() {
  const [phase, setPhase] = useState<'enter' | 'lift' | 'done'>(() => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done'
      if (sessionStorage.getItem('interactup-curtain-seen') === '1') return 'done'
      return 'enter'
    } catch {
      return 'done'
    }
  })

  useEffect(() => {
    if (phase === 'done') return
    try {
      sessionStorage.setItem('interactup-curtain-seen', '1')
    } catch {
      // ignore
    }
    const t1 = window.setTimeout(() => setPhase('lift'), 320)
    const t2 = window.setTimeout(() => setPhase('done'), 820)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [phase])

  if (phase === 'done') return null

  return (
    <div
      aria-hidden="true"
      onClick={() => setPhase('done')}
      className={`fixed inset-x-0 top-0 z-[95] pointer-events-none flex items-center justify-center transition-all duration-500 ${
        phase === 'lift' ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'
      }`}
      style={{
        height: '4px',
        background: 'linear-gradient(90deg, transparent, var(--accent-stage), var(--accent-gold), transparent)',
        boxShadow: '0 0 32px 6px var(--accent-stage-glow)',
      }}
    />
  )
}
