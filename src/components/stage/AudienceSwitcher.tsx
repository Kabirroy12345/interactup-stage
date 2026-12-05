import { Sparkles } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { AUDIENCES, type AudienceId } from '../../data/audiences'

export function AudienceSwitcher() {
  const { audience, setAudience } = useApp()

  return (
    <div
      role="region"
      aria-label="Personalize the stage for your role"
      className="inline-flex flex-col sm:flex-row sm:items-center gap-2.5 p-2 rounded-2xl sm:rounded-full bg-[var(--bg-glass)] backdrop-blur-xl border border-[var(--border-hairline)] max-w-full"
    >
      <span className="inline-flex items-center gap-1.5 pl-2.5 pr-1 text-xs font-mono-tech uppercase tracking-[0.14em] text-[var(--text-muted)] shrink-0">
        <Sparkles className="w-3.5 h-3.5 text-[var(--accent-gold)]" aria-hidden="true" />
        Who&apos;s on stage?
      </span>

      <div
        role="tablist"
        aria-label="Audience perspective"
        className="flex flex-wrap items-center gap-1"
      >
        {AUDIENCES.map((item) => {
          const active = audience === item.id
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setAudience(item.id as AudienceId)}
              className={`relative px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                active
                  ? 'bg-[var(--accent-stage)] text-[var(--text-inverse)] shadow-[0_6px_18px_-8px_var(--accent-stage-glow)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <span>{item.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
