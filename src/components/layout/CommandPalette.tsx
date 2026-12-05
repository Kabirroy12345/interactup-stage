import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ExternalLink, Search, X } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { OUTBOUND_LINKS, VOLUNTEER_WHATSAPP_URL } from '../../data/site'

interface PaletteItem {
  id: string
  label: string
  category: string
  keywords: string
  to?: string
  href?: string
}

const PALETTE_ITEMS: PaletteItem[] = [
  { id: 'home', label: 'The Stage — Home', category: 'Route', keywords: 'home stage hero story', to: '/' },
  { id: 'speak', label: '30-Second Speaker Booth', category: 'Flagship Tool', keywords: 'mic speech waveform fluency booth', to: '/speak' },
  { id: 'circles', label: 'Find Your Circle (3-Question Matcher)', category: 'Interactive', keywords: 'quiz match circle friends', to: '/circles' },
  { id: 'streak', label: 'Streak Ladder, Simulator & LinkedIn Builder', category: 'Interactive', keywords: 'certificate badge linkedin post streak', to: '/streak' },
  { id: 'committee', label: 'National Core Committee (3D Orbital)', category: 'Governance', keywords: 'team leadership 3d orbital tenure', to: '/committee' },
  { id: 'benefits', label: 'Core Committee Benefits Vault', category: 'Governance', keywords: 'offer letter lor volunteer ngo', to: '/committee/benefits' },
  { id: 'impact', label: 'Impact & Brand Partnerships', category: 'Partners', keywords: 'brands colleges sponsors reach collaboration', to: '/impact' },
  { id: 'join', label: 'Unified Join Hub & Campus Chapter Request', category: 'Actions', keywords: 'join whatsapp forms volunteer college chapter', to: '/join' },
  { id: 'initiatives', label: '14+ Initiatives Explorer', category: 'Programs', keywords: 'fluency theatre casing chapters', to: '/initiatives' },
  { id: 'gallery', label: 'Live Experience Gallery', category: 'Archive', keywords: 'talks debates battles reels workshops', to: '/gallery' },
  { id: 'announcements', label: 'Announcements Feed', category: 'Updates', keywords: 'shweta shukla bangalore meetup 5000', to: '/announcements' },
  { id: 'immersion', label: 'University Immersion Program (New Delhi)', category: 'Colleges', keywords: 'delhi immersion mind games budget itinerary', to: '/immersion' },
  { id: 'launchpad', label: 'Startup Launchpad, Mind Nutrients & Competitions', category: 'Founders', keywords: 'startup cofounder pitch mind nutrients competitions', to: '/launchpad' },
  { id: 'portal', label: 'Member Portal Preview', category: 'Preview', keywords: 'leaderboard member preview', to: '/portal-preview' },
  { id: 'wa-community', label: 'Open Official WhatsApp Community', category: 'External', keywords: 'whatsapp chat join group', href: OUTBOUND_LINKS.whatsappCommunity },
  { id: 'wa-volunteer', label: 'Volunteer for NGO (Prefilled WhatsApp)', category: 'External', keywords: 'volunteer round 1 selection', href: VOLUNTEER_WHATSAPP_URL },
  { id: 'form-cofounder', label: 'Submit Co-Founder Pitch Form', category: 'External', keywords: 'cofounder pitch google form', href: OUTBOUND_LINKS.cofounderPitchForm },
  { id: 'form-nutrients', label: 'Apply for Mind Nutrients Invite', category: 'External', keywords: 'mind nutrients form invite', href: OUTBOUND_LINKS.mindNutrientsForm },
]

export function CommandPalette() {
  const { commandOpen, setCommandOpen } = useApp()
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const navigate = useNavigate()

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return PALETTE_ITEMS
    return PALETTE_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q),
    )
  }, [query])

  useEffect(() => {
    if (commandOpen) {
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [commandOpen])

  const safeSelected = filtered.length > 0 ? Math.min(selected, filtered.length - 1) : 0

  if (!commandOpen) return null

  const closePalette = () => {
    setQuery('')
    setSelected(0)
    setCommandOpen(false)
  }

  const execute = (item: PaletteItem) => {
    closePalette()
    if (item.to) {
      navigate(item.to)
    } else if (item.href) {
      window.open(item.href, '_blank', 'noopener,noreferrer')
    }
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      closePalette()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelected((s) => (filtered.length ? (s + 1) % filtered.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelected((s) => (filtered.length ? (s - 1 + filtered.length) % filtered.length : 0))
    } else if (e.key === 'Enter' && filtered[safeSelected]) {
      e.preventDefault()
      execute(filtered[safeSelected])
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command palette"
      className="fixed inset-0 z-[90] flex items-start justify-center pt-[12vh] px-4 bg-black/70 backdrop-blur-sm"
      onClick={closePalette}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-hairline)]">
          <Search className="w-4 h-4 text-[var(--accent-stage)] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setSelected(0)
            }}
            placeholder="Jump to Speaker Booth, Immersion, Volunteer, Circles..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none"
          />
          <button
            type="button"
            onClick={closePalette}
            aria-label="Close command palette"
            className="p-1 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <ul role="listbox" className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
              No matching stages or actions found.
            </li>
          ) : (
            filtered.map((item, idx) => (
              <li key={item.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={idx === safeSelected}
                  onMouseEnter={() => setSelected(idx)}
                  onClick={() => execute(item)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                    idx === safeSelected
                      ? 'bg-[var(--accent-stage-soft)] text-[var(--accent-stage)]'
                      : 'text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <div>
                    <div className="text-sm font-semibold">{item.label}</div>
                    <div className="font-mono-tech text-[11px] text-[var(--text-muted)]">{item.category}</div>
                  </div>
                  {item.href ? (
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  )
}
