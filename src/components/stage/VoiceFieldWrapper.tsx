import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { useApp } from '../../context/AppContext'
import { useDeviceTier } from '../../hooks/useDeviceTier'
import { VoiceParticleFallback } from './VoiceParticleFallback'

const LazyVoiceParticleField = lazy(() => import('./VoiceParticleField'))

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

export function VoiceFieldWrapper({
  amplitudeRef,
  liveAmplitude,
}: {
  amplitudeRef: React.MutableRefObject<number>
  liveAmplitude: number
}) {
  const { tier, reducedMotion } = useDeviceTier()
  const { theme } = useApp()
  const [mount3D, setMount3D] = useState(false)

  // Defer WebGL mount until after first paint so LCP is never blocked
  useEffect(() => {
    if (tier !== 'high') return
    const id = window.setTimeout(() => setMount3D(true), 240)
    return () => window.clearTimeout(id)
  }, [tier])

  const fallback = <VoiceParticleFallback amplitude={liveAmplitude} reducedMotion={reducedMotion} />

  if (!mount3D || tier !== 'high') return fallback

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 stage-beam" />
      <WebGLErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          <LazyVoiceParticleField amplitudeRef={amplitudeRef} isLight={theme === 'light'} />
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  )
}
