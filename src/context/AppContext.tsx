import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { AudienceId } from '../data/audiences'
import { UI_STRINGS, type Locale } from '../data/i18n'

export type ThemeMode = 'dark' | 'light'

interface AppContextValue {
  theme: ThemeMode
  toggleTheme: () => void
  setTheme: (t: ThemeMode) => void
  audience: AudienceId
  setAudience: (a: AudienceId) => void
  locale: Locale
  toggleLocale: () => void
  t: (typeof UI_STRINGS)['en']
  commandOpen: boolean
  setCommandOpen: (v: boolean) => void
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

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('interactup-theme', theme)
    } catch {
      // ignore storage errors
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
  const toggleTheme = useCallback(() => setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark')), [])

  const setAudience = useCallback((next: AudienceId) => {
    setAudienceState(next)
    try {
      sessionStorage.setItem('interactup-audience', next)
    } catch {
      // ignore
    }
  }, [])

  const toggleLocale = useCallback(() => setLocaleState((prev) => (prev === 'en' ? 'hi' : 'en')), [])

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
    }),
    [theme, toggleTheme, setTheme, audience, setAudience, locale, toggleLocale, commandOpen],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
