import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { useDeviceTier } from '../../hooks/useDeviceTier'
import { useLenis } from '../../hooks/useLenis'
import { ContextCursor } from '../delight/ContextCursor'
import { EncoreEasterEgg } from '../delight/EncoreEasterEgg'
import { GhostCursors } from '../delight/GhostCursors'
import { StageClockProgress } from '../delight/StageClockProgress'
import { CommandPalette } from './CommandPalette'
import { Footer } from './Footer'
import { Navbar } from './Navbar'
import { Preloader } from './Preloader'
import { ScrollProgress } from './ScrollProgress'

export function AppShell({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation()
  const { reducedMotion, tier, isTouch } = useDeviceTier()

  useLenis(reducedMotion || isTouch || tier === 'lite')

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash, reducedMotion])

  return (
    <div className="min-h-dvh flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Preloader />
      <ScrollProgress />
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <CommandPalette />
      <StageClockProgress />
      <ContextCursor />
      <GhostCursors />
      <EncoreEasterEgg />
    </div>
  )
}
