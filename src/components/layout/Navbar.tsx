import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  ChevronDown,
  Command,
  Globe,
  Menu,
  Mic,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { soundEngine } from '../../utils/soundEngine'
import { BrandMark } from '../ui/BrandMark'
import { MagneticButton } from '../ui/MagneticButton'

const EXPLORE_LINKS = [
  { to: '/initiatives', label: '14+ Initiatives Explorer', desc: 'Filterable map of every program' },
  { to: '/gallery', label: 'Live Experience Gallery', desc: 'Talks, battles, reels & meetups' },
  { to: '/announcements', label: 'Announcements Feed', desc: 'Fluency chapters & city meetups' },
  { to: '/immersion', label: 'University Immersion (New Delhi)', desc: '2–7 day institutional curriculum' },
  { to: '/launchpad', label: 'Startup Launchpad & Mind Nutrients', desc: 'Co-founder matching & 10-min rooms' },
  { to: '/portal-preview', label: 'Member Portal Preview', desc: 'Preview leaderboard & badges' },
]

export function Navbar() {
  const { theme, toggleTheme, locale, toggleLocale, t, setCommandOpen, soundEnabled, toggleSound } =
    useApp()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [exploreOpen, setExploreOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const logoClicksRef = useRef<{ count: number; last: number }>({ count: 0, last: 0 })

  const [prevPath, setPrevPath] = useState(location.pathname)
  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname)
    setMobileOpen(false)
    setExploreOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  const handleLogoClick = () => {
    const now = Date.now()
    if (now - logoClicksRef.current.last < 650) {
      logoClicksRef.current.count += 1
    } else {
      logoClicksRef.current.count = 1
    }
    logoClicksRef.current.last = now
    if (logoClicksRef.current.count >= 3) {
      logoClicksRef.current.count = 0
      window.dispatchEvent(new CustomEvent('interactup:encore'))
    }
  }

  const primaryLinks = [
    { to: '/', label: t.nav.home },
    { to: '/speak', label: t.nav.speak },
    { to: '/circles', label: t.nav.circles },
    { to: '/streak', label: t.nav.streak },
    { to: '/committee', label: t.nav.committee },
    { to: '/impact', label: t.nav.impact },
  ]

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--bg-glass-strong)] backdrop-blur-xl border-b border-[var(--border-hairline)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="stage-container flex items-center justify-between h-16 sm:h-[72px] gap-2 min-w-0">
        <Link
          to="/"
          onClick={handleLogoClick}
          aria-label="InteractUp Home (triple-click for backstage encore)"
          title="InteractUp Home (psst: triple-click for a surprise)"
          className="shrink-0 min-w-0"
        >
          <BrandMark size={32} />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {primaryLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onMouseEnter={() => soundEngine.playTick()}
              className={({ isActive }) =>
                `px-3 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[var(--accent-stage-soft)] text-[var(--accent-stage)] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          {/* Explore dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                soundEngine.playTick()
                setExploreOpen((v) => !v)
              }}
              aria-expanded={exploreOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer transition-colors"
            >
              {t.nav.explore}
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${exploreOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {exploreOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setExploreOpen(false)}
                  aria-hidden="true"
                />
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-80 p-2 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] shadow-2xl z-50"
                >
                  {EXPLORE_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      onClick={() => setExploreOpen(false)}
                      className="block px-3.5 py-2.5 rounded-xl hover:bg-[var(--bg-subtle)] transition-colors"
                    >
                      <div className="text-sm font-semibold text-[var(--text-primary)]">{item.label}</div>
                      <div className="text-xs text-[var(--text-muted)] mt-0.5">{item.desc}</div>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </nav>

        {/* Right Utility Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              soundEngine.playPop()
              setCommandOpen(true)
            }}
            data-cursor="ASK"
            aria-label="Open command palette and Stage Concierge (Ctrl+K)"
            title="Quick jump & Stage Concierge (Ctrl+K)"
            className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-mono-tech text-[var(--text-muted)] bg-[var(--bg-elevated)] border border-[var(--border-hairline)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)] cursor-pointer transition-colors"
          >
            <Command className="w-3.5 h-3.5" aria-hidden="true" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? 'Mute UI micro-sounds' : 'Enable subtle UI micro-sounds'}
            title={soundEnabled ? 'Sound FX: ON (Click to mute)' : 'Sound FX: Muted (Click to enable)'}
            className={`hidden md:inline-flex items-center justify-center w-9 h-9 rounded-full border cursor-pointer transition-colors ${
              soundEnabled
                ? 'bg-[var(--accent-stage-soft)] border-[var(--border-accent)] text-[var(--accent-stage)]'
                : 'bg-[var(--bg-elevated)] border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleLocale}
            aria-label={`Switch language to ${locale === 'en' ? 'Hindi' : 'English'}`}
            title={locale === 'en' ? 'Switch UI to Hindi' : 'Switch UI to English'}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold text-[var(--text-secondary)] bg-[var(--bg-elevated)] border border-[var(--border-hairline)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)] cursor-pointer transition-colors"
          >
            <Globe className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{locale === 'en' ? 'EN' : 'हिं'}</span>
          </button>

          <button
            type="button"
            onClick={(e) => toggleTheme(e)}
            data-cursor="MODE"
            aria-label={theme === 'dark' ? 'Switch to Daybreak light theme' : 'Switch to Midnight Neon dark theme'}
            title={theme === 'dark' ? 'Daybreak Light Theme (Circular Reveal)' : 'Midnight Neon Dark Theme'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] hover:border-[var(--border-accent)] text-[var(--text-primary)] cursor-pointer transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[var(--accent-gold)]" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-[var(--accent-stage)]" aria-hidden="true" />
            )}
          </button>

          <MagneticButton to="/join" variant="primary" size="sm" className="hidden sm:inline-flex">
            <Mic className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.nav.join}</span>
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-[var(--text-primary)] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 pb-6 pt-4 max-h-[82dvh] overflow-y-auto"
        >
          <div className="grid grid-cols-2 gap-2">
            {primaryLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                    isActive
                      ? 'bg-[var(--accent-stage-soft)] border-[var(--border-accent)] text-[var(--accent-stage)]'
                      : 'bg-[var(--bg-elevated)] border-[var(--border-hairline)] text-[var(--text-primary)]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] mt-5 mb-2">
            More Programs &amp; Hub
          </p>
          <div className="flex flex-col gap-1.5">
            {EXPLORE_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="px-3.5 py-2.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-sm font-medium text-[var(--text-primary)]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mt-5 flex gap-2">
            <MagneticButton to="/join" variant="primary" size="md" className="w-full">
              {t.nav.join}
            </MagneticButton>
          </div>
        </div>
      )}
    </header>
  )
}
