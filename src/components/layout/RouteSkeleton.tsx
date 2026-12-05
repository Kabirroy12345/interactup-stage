export function RouteSkeleton() {
  return (
    <div className="stage-section min-h-[65vh]" aria-busy="true" aria-label="Loading stage content">
      <div className="stage-container space-y-8 animate-pulse">
        <div className="space-y-4 max-w-2xl">
          <div className="h-6 w-48 rounded-full bg-[var(--bg-subtle)]" />
          <div className="h-12 w-full rounded-2xl bg-[var(--bg-subtle)]" />
          <div className="h-5 w-3/4 rounded-xl bg-[var(--bg-subtle)]" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[0, 1, 2].map((n) => (
            <div
              key={n}
              className="h-52 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-hairline)] p-6 space-y-3"
            >
              <div className="h-4 w-24 rounded-full bg-[var(--bg-subtle)]" />
              <div className="h-6 w-2/3 rounded-lg bg-[var(--bg-subtle)]" />
              <div className="h-4 w-full rounded-lg bg-[var(--bg-subtle)]" />
              <div className="h-4 w-5/6 rounded-lg bg-[var(--bg-subtle)]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
