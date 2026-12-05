import { useEffect, useState } from 'react'

export function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const total = doc.scrollHeight - doc.clientHeight
      if (total <= 0) {
        setProgress(0)
        return
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / total)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] z-[80] pointer-events-none bg-transparent"
    >
      <div
        className="h-full origin-left transition-transform duration-75"
        style={{
          transform: `scaleX(${progress})`,
          background: 'linear-gradient(90deg, var(--accent-stage) 0%, var(--accent-gold) 100%)',
        }}
      />
    </div>
  )
}
