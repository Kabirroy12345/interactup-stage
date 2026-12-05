import { useEffect, useRef, useState } from 'react'

/**
 * Context-aware ambient cursor badge (Desktop fine-pointer + non-reduced-motion only).
 * Enhances native cursor without hiding it so accessibility and click precision stay 100%.
 */
export function ContextCursor() {
  const [label, setLabel] = useState<string | null>(null)
  const [visible, setVisible] = useState(false)
  const elRef = useRef<HTMLDivElement | null>(null)
  const targetRef = useRef({ x: -100, y: -100 })
  const currentRef = useRef({ x: -100, y: -100 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced || window.innerWidth < 1024) return

    let rafId = 0
    const onMove = (e: MouseEvent) => {
      targetRef.current.x = e.clientX
      targetRef.current.y = e.clientY
      setVisible(true)
      const target = e.target as HTMLElement | null
      const cursorEl = target?.closest<HTMLElement>('[data-cursor]')
      setLabel(cursorEl?.getAttribute('data-cursor') ?? null)
    }

    const onLeave = () => setVisible(false)

    const tick = () => {
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.22
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.22
      if (elRef.current) {
        elRef.current.style.transform = `translate3d(${currentRef.current.x + 14}px, ${currentRef.current.y + 14}px, 0)`
      }
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      ref={elRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[95] pointer-events-none select-none will-change-transform"
    >
      {label ? (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-stage)] text-[var(--text-inverse)] font-mono-tech text-[10px] font-bold uppercase tracking-[0.14em] shadow-[0_8px_24px_-6px_var(--accent-stage-glow)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-inverse)]" />
          {label}
        </span>
      ) : (
        <span className="block w-2.5 h-2.5 rounded-full border border-[var(--accent-stage)] bg-[var(--accent-stage-soft)] opacity-75" />
      )}
    </div>
  )
}
