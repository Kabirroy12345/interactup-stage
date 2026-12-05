import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Film, Play, X } from 'lucide-react'
import type { GalleryFilter, GalleryItem } from '../data/gallery'
import { usePageMeta } from '../hooks/usePageMeta'
import { dataService } from '../services/dataService'

export default function GalleryPage() {
  usePageMeta(
    'Live Experience Gallery — Talks, Debates, Reels & Meetups | InteractUp',
    'Browse InteractUp Leader Talks, Debates & Battles, Reels & Clips, and Workshops & Meetups.',
  )

  const { filters, items } = dataService.getGallery()
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('All')
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)

  const filtered =
    activeFilter === 'All' ? items : items.filter((item) => item.category === activeFilter)

  useEffect(() => {
    if (!selectedItem) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null)
      if (e.key === 'ArrowRight') {
        const idx = filtered.findIndex((i) => i.id === selectedItem.id)
        if (idx >= 0) setSelectedItem(filtered[(idx + 1) % filtered.length])
      }
      if (e.key === 'ArrowLeft') {
        const idx = filtered.findIndex((i) => i.id === selectedItem.id)
        if (idx >= 0) setSelectedItem(filtered[(idx - 1 + filtered.length) % filtered.length])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedItem, filtered])

  const accentColor = (accent: GalleryItem['accent']) =>
    accent === 'gold'
      ? 'var(--accent-gold)'
      : accent === 'live'
        ? 'var(--accent-live)'
        : 'var(--accent-stage)'

  return (
    <div className="stage-section stage-beam">
      <div className="stage-container space-y-10">
        <div className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-stage-soft)] border border-[var(--border-accent)] font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-stage)]">
            <Film className="w-3.5 h-3.5" aria-hidden="true" />
            Community Live Archive
          </span>
          <h1 className="font-display font-extrabold leading-tight" style={{ fontSize: 'var(--text-h1)' }}>
            Event &amp; Experience Gallery
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Explore moments across Leader Talks, Debates &amp; Battles, Reels &amp; Clips, and
            Workshops &amp; Meetups. Click any card to open the keyboard-accessible lightbox.
          </p>
        </div>

        {/* Filter Bar */}
        <div role="tablist" aria-label="Gallery category filter" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={activeFilter === f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border cursor-pointer transition-colors ${
                activeFilter === f
                  ? 'bg-[var(--accent-stage)] text-[var(--text-inverse)] border-transparent'
                  : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:border-[var(--border-accent)]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Gallery Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="text-left stage-card stage-card-interactive overflow-hidden flex flex-col cursor-pointer group"
            >
              {/* Theatrical Stage Poster Header */}
              <div
                className="relative h-44 p-5 flex flex-col justify-between overflow-hidden border-b border-[var(--border-hairline)]"
                style={{
                  background: `radial-gradient(ellipse 80% 70% at 25% 15%, ${accentColor(item.accent)}28, transparent 70%), var(--bg-canvas)`,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="px-2.5 py-1 rounded-full font-mono-tech text-[10px] uppercase tracking-[0.14em]"
                    style={{
                      background: `${accentColor(item.accent)}22`,
                      color: accentColor(item.accent),
                    }}
                  >
                    {item.category}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[var(--bg-glass-strong)] border border-[var(--border-strong)] flex items-center justify-center text-[var(--text-primary)] group-hover:scale-110 transition-transform">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </div>

                <div>
                  <div className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                    {item.format}
                  </div>
                  <div className="font-display font-extrabold text-xl text-[var(--text-primary)] leading-snug mt-0.5">
                    {item.title}
                  </div>
                </div>
              </div>

              <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>
                <span className="font-mono-tech text-xs text-[var(--accent-stage)] pt-2">
                  Open in Lightbox →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-2xl stage-card overflow-hidden border-[var(--border-accent)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="p-6 sm:p-8 border-b border-[var(--border-hairline)] flex items-start justify-between gap-4"
              style={{
                background: `radial-gradient(ellipse 80% 70% at 25% 15%, ${accentColor(selectedItem.accent)}28, transparent 70%), var(--bg-canvas)`,
              }}
            >
              <div>
                <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                  {selectedItem.category} · {selectedItem.format}
                </span>
                <h2 id="lightbox-title" className="font-display font-extrabold text-2xl sm:text-3xl mt-1">
                  {selectedItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close lightbox"
                className="p-2 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-strong)] text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {selectedItem.description}
              </p>
              <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] space-y-1">
                <div className="font-mono-tech text-[11px] uppercase text-[var(--accent-stage)]">
                  Key Community Takeaway
                </div>
                <p className="text-sm text-[var(--text-primary)]">{selectedItem.takeaway}</p>
              </div>
              <p className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                {selectedItem.mediaNote}
              </p>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const idx = filtered.findIndex((i) => i.id === selectedItem.id)
                    if (idx >= 0) setSelectedItem(filtered[(idx - 1 + filtered.length) % filtered.length])
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[var(--bg-subtle)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Previous
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = filtered.findIndex((i) => i.id === selectedItem.id)
                    if (idx >= 0) setSelectedItem(filtered[(idx + 1) % filtered.length])
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[var(--bg-subtle)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
