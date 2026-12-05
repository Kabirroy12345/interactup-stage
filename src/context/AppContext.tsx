import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react'
import type { AudienceId } from '../data/audiences'
import { UI_STRINGS, type Locale } from '../data/i18n'
import { soundEngine, triggerHaptic } from '../utils/soundEngine'

export type ThemeMode = 'dark' | 'light'

interface AppContextValue {
  theme: ThemeMode
  toggleTheme: (e?: ReactMouseEvent<HTMLElement>) => void
  setTheme: (t: ThemeMode) => void
  audience: AudienceId
  setAudience: (a: AudienceId) => void
  locale: Locale
  toggleLocale: () => void
  t: (typeof UI_STRINGS)['en']
  commandOpen: boolean
  setCommandOpen: (v: boolean) => void
  soundEnabled: boolean
  toggleSound: () => void
}

const AppContext = createContext<AppContextValue | null>(null)

const VALID_AUDIENCES: AudienceId[] = ['student', 'college', 'brand', 'founder', 'curious']

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('interactup-theme')
      return saved === 'light' || saved === 'dark' ? saved : 'dark'
    } catch {
      return 'dark'
    }
  })

  const [audience, setAudienceState] = useState<AudienceId>(() => {
    try {
      const saved = sessionStorage.getItem('interactup-audience') as AudienceId | null
      return saved && VALID_AUDIENCES.includes(saved) ? saved : 'student'
    } catch {
      return 'student'
    }
  })

  const [locale, setLocaleState] = useState<Locale>(() => {
    try {
      const saved = localStorage.getItem('interactup-locale')
      return saved === 'hi' ? 'hi' : 'en'
    } catch {
      return 'en'
    }
  })

  const [commandOpen, setCommandOpen] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(() => soundEngine.isEnabled())

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('interactup-theme', theme)
    } catch {
      // ignore
    }
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'light' ? '#F7F5F0' : '#060911')
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = locale
    try {
      localStorage.setItem('interactup-locale', locale)
    } catch {
      // ignore
    }
  }, [locale])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCommandOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const setTheme = useCallback((t: ThemeMode) => setThemeState(t), [])

  // Circular View-Transition reveal expanding from the exact click coordinates
  const toggleTheme = useCallback(
    (e?: ReactMouseEvent<HTMLElement>) => {
      const nextTheme: ThemeMode = theme === 'dark' ? 'light' : 'dark'
      soundEngine.playSwell()
      triggerHaptic(12)

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> }
      }

      if (reduced || !doc.startViewTransition) {
        setThemeState(nextTheme)
        return
      }

      const x = e?.clientX ?? window.innerWidth / 2
      const y = e?.clientY ?? 36
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      )

      const transition = doc.startViewTransition(() => {
        document.documentElement.setAttribute('data-theme', nextTheme)
        setThemeState(nextTheme)
      })

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 520,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            },
          )
        })
        .catch(() => {
          // ignore animation interruptions
        })
    },
    [theme],
  )

  const setAudience = useCallback((next: AudienceId) => {
    soundEngine.playPop()
    triggerHaptic(8)
    setAudienceState(next)
    try {
      sessionStorage.setItem('interactup-audience', next)
    } catch {
      // ignore
    }
  }, [])

  const toggleLocale = useCallback(() => {
    soundEngine.playPop()
    setLocaleState((prev) => (prev === 'en' ? 'hi' : 'en'))
  }, [])

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev
      soundEngine.setEnabled(next)
      return next
    })
  }, [])

  const value = useMemo<AppContextValue>(
    () => ({
      theme,
      toggleTheme,
      setTheme,
      audience,
      setAudience,
      locale,
      toggleLocale,
      t: UI_STRINGS[locale],
      commandOpen,
      setCommandOpen,
      soundEnabled,
      toggleSound,
    }),
    [
      theme,
      toggleTheme,
      setTheme,
      audience,
      setAudience,
      locale,
      toggleLocale,
      commandOpen,
      soundEnabled,
      toggleSound,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
