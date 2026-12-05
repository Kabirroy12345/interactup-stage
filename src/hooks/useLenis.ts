import { useEffect } from 'react'

export function useLenis(disabled: boolean) {
  useEffect(() => {
    if (disabled) return
    let rafId = 0
    let lenisInstance: { raf: (t: number) => void; destroy: () => void } | null = null
    let cancelled = false

    void import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return
      const lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      })
      lenisInstance = lenis
      const raf = (time: number) => {
        lenis.raf(time)
        rafId = requestAnimationFrame(raf)
      }
      rafId = requestAnimationFrame(raf)
    })

    return () => {
      cancelled = true
      if (rafId) cancelAnimationFrame(rafId)
      lenisInstance?.destroy()
    }
  }, [disabled])
}
