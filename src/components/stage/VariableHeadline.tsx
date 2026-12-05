import { useEffect, useRef } from 'react'

/**
 * Variable-Font Kinetic Hero Headline
 * Dynamically modulates Bricolage Variable `wght` (620–800) & `wdth` (88–100)
 * in response to cursor proximity and scroll velocity on desktop fine-pointer devices,
 * while staying rock-solid zero-CLS on mobile and reduced-motion.
 */
export function VariableHeadline({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(pointer: fine)').matches
    if (reduced || !fine || window.innerWidth < 1024) return

    let lastY = window.scrollY
    let lastT = performance.now()
    let targetWght = 780
    let targetWdth = 100
    let curWght = 780
    let curWdth = 100
    let rafId = 0

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy)
      const prox = Math.max(0, 1 - dist / 620)
      targetWght = 680 + prox * 120
      targetWdth = 90 + prox * 10
    }

    const onScroll = () => {
      const now = performance.now()
      const dt = Math.max(16, now - lastT)
      const vel = Math.min(1, Math.abs(window.scrollY - lastY) / (dt * 1.4))
      lastY = window.scrollY
      lastT = now
      targetWdth = Math.max(82, 100 - vel * 16)
    }

    const tick = () => {
      curWght += (targetWght - curWght) * 0.1
      curWdth += (targetWdth - curWdth) * 0.1
      el.style.fontVariationSettings = `"wght" ${curWght.toFixed(0)}, "wdth" ${curWdth.toFixed(1)}`
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <h1
      ref={ref}
      className="font-display font-extrabold leading-[1.03] tracking-tight stage-chroma-hover"
      style={{
        fontSize: 'var(--text-hero)',
        fontFamily: "'Bricolage Variable', var(--font-display)",
      }}
    >
      {text}
    </h1>
  )
}
