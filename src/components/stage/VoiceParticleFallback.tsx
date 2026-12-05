interface VoiceParticleFallbackProps {
  amplitude?: number
  reducedMotion?: boolean
}

export function VoiceParticleFallback({ amplitude = 0, reducedMotion = false }: VoiceParticleFallbackProps) {
  const scale = reducedMotion ? 1 : 1 + Math.min(0.22, amplitude * 0.35)

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
    >
      {/* Conical stage spotlight */}
      <div className="absolute inset-0 stage-beam" />
      <div className="absolute inset-0 stage-grid-bg opacity-55" />

      {/* Acoustic concentric stage rings */}
      <div className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2">
        {[240, 380, 540, 700].map((size, idx) => (
          <div
            key={size}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-transform duration-150"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              borderColor: idx === 1 ? 'var(--border-gold)' : 'var(--border-accent)',
              opacity: 0.24 - idx * 0.045,
              transform: `translate(-50%, -50%) scale(${scale + idx * 0.02})`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
