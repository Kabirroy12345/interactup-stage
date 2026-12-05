import { useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight, Layers, Search } from 'lucide-react'
import { MagneticButton } from '../components/ui/MagneticButton'
import type { InitiativeCategory } from '../data/initiatives'
import { usePageMeta } from '../hooks/usePageMeta'
import { dataService } from '../services/dataService'

const CATEGORIES: Array<'All' | InitiativeCategory> = [
  'All',
  'Speaking',
  'Wellness',
  'Leadership',
  'Founders',
  'Campus',
]

export default function InitiativesPage() {
  usePageMeta(
    '14+ Active Initiatives Explorer | InteractUp',
    'Browse all InteractUp student initiatives across public speaking, wellness circles, leadership, founders, and campus programs.',
  )

  const items = dataService.getInitiatives()
  const [category, setCategory] = useState<'All' | InitiativeCategory>('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((item) => {
      const catMatch = category === 'All' || item.category === category
      const textMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.highlight.toLowerCase().includes(q)
      return catMatch && textMatch
    })
  }, [items, category, query])

  return (
    <div className="stage-section stage-beam">
      <div className="stage-container space-y-10">
        <div className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-stage-soft)] border border-[var(--border-accent)] font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-stage)]">
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            14+ Active Initiatives · Ecosystem Constellation
          </span>
          <h1 className="font-display font-extrabold leading-tight" style={{ fontSize: 'var(--text-h1)' }}>
            Explore Every InteractUp Initiative
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Filter across speaking, wellness, leadership, founders, and campus programs. Verified
            initiatives are live today; slots 13–14 are clearly marked placeholders ready for CMS
            expansion.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold border cursor-pointer transition-colors ${
                  category === cat
                    ? 'bg-[var(--accent-stage)] text-[var(--text-inverse)] border-transparent'
                    : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:border-[var(--border-accent)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search initiatives..."
              aria-label="Search initiatives"
              className="w-full pl-10 pr-4 py-2 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent-stage)]"
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <article
              key={item.id}
              className={`stage-card stage-card-interactive p-6 flex flex-col justify-between gap-5 ${
                item.isPlaceholder ? 'border-dashed opacity-85' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    #{item.index} · {item.category}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-mono-tech text-[10px] uppercase tracking-[0.12em] ${
                      item.isPlaceholder
                        ? 'bg-[var(--bg-subtle)] text-[var(--text-muted)]'
                        : item.status === 'Invite-Only'
                          ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                          : 'bg-[var(--accent-stage-soft)] text-[var(--accent-stage)]'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <h2 className="font-display font-bold text-xl">{item.name}</h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.summary}</p>
                <p className="font-mono-tech text-xs text-[var(--accent-gold)]">{item.highlight}</p>
              </div>

              <MagneticButton
                href={item.isExternal ? item.ctaHref : undefined}
                to={!item.isExternal ? item.ctaHref : undefined}
                external={item.isExternal}
                variant={item.isPlaceholder ? 'ghost' : 'outline'}
                size="sm"
                className="w-full"
              >
                <span>{item.ctaLabel}</span>
                {item.isExternal ? (
                  <ArrowUpRight className="w-3.5 h-3.5" />
                ) : (
                  <ArrowRight className="w-3.5 h-3.5" />
                )}
              </MagneticButton>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
