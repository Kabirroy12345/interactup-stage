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
      style={{ contain: 'layout paint size' }}
    >
      {/* Conical stage spotlight */}
      <div className="absolute inset-0 stage-beam" />
      <div className="absolute inset-0 stage-grid-bg opacity-55" />

      {/* Acoustic concentric stage rings anchored to fixed top coordinate (zero CLS) */}
      <div className="absolute left-1/2 top-[260px] w-0 h-0">
        {[240, 380, 540, 700].map((size, idx) => (
          <div
            key={size}
            className="absolute rounded-full border"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${-size / 2}px`,
              top: `${-size / 2}px`,
              borderColor: idx === 1 ? 'var(--border-gold)' : 'var(--border-accent)',
              opacity: 0.24 - idx * 0.045,
              transform: `scale(${scale + idx * 0.02})`,
              willChange: 'transform',
            }}
          />
        ))}
      </div>
    </div>
  )
}
