import { useEffect, useState } from 'react'

interface PeerCursor {
  id: string
  x: number
  y: number
  label: string
  lastSeen: number
}

/**
 * Multi-Tab Real-Time Ghost Cursors via BroadcastChannel (swap-ready for PartyKit / Supabase Realtime).
 * Zero fabricated bots: only renders genuine live peer cursors when multiple tabs/windows are open.
 */
export function GhostCursors() {
  const [peers, setPeers] = useState<Record<string, PeerCursor>>({})

  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.innerWidth < 1024) return

    const tabId = `peer-${Math.random().toString(36).slice(2, 7)}`
    const channel = new BroadcastChannel('interactup-stage-presence')

    let lastSent = 0
    const onMove = (e: MouseEvent) => {
      const now = performance.now()
      if (now - lastSent < 45) return
      lastSent = now
      channel.postMessage({
        type: 'cursor',
        id: tabId,
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
        label: `Builder #${tabId.slice(-3).toUpperCase()}`,
      })
    }

    channel.onmessage = (ev) => {
      const msg = ev.data
      if (!msg || msg.type !== 'cursor' || msg.id === tabId) return
      setPeers((prev) => ({
        ...prev,
        [msg.id]: {
          id: msg.id,
          x: msg.x * window.innerWidth,
          y: msg.y * window.innerHeight,
          label: msg.label,
          lastSeen: Date.now(),
        },
      }))
    }

    const prune = window.setInterval(() => {
      const cutoff = Date.now() - 4000
      setPeers((prev) => {
        const next: Record<string, PeerCursor> = {}
        let changed = false
        for (const [k, v] of Object.entries(prev)) {
          if (v.lastSeen >= cutoff) next[k] = v
          else changed = true
        }
        return changed ? next : prev
      })
    }, 2000)

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.clearInterval(prune)
      channel.close()
    }
  }, [])

  const list = Object.values(peers)
  if (list.length === 0) return null

  return (
    <div aria-hidden="true" className="fixed inset-0 z-[85] pointer-events-none overflow-hidden">
      {list.map((peer) => (
        <div
          key={peer.id}
          className="absolute top-0 left-0 transition-transform duration-75"
          style={{ transform: `translate3d(${peer.x}px, ${peer.y}px, 0)` }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 2L14 7L8.5 9L6.5 14.5L2 2Z" fill="#F5B73B" stroke="#060911" strokeWidth="1.2" />
          </svg>
          <span className="ml-3 -mt-1 inline-block px-2 py-0.5 rounded-full bg-[var(--accent-gold)] text-[#060911] font-mono-tech text-[10px] font-bold shadow">
            {peer.label}
          </span>
        </div>
      ))}
    </div>
  )
}
