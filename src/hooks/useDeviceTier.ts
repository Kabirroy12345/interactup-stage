import { useEffect, useState } from 'react'

export interface DeviceTierInfo {
  tier: 'high' | 'lite'
  reducedMotion: boolean
  supportsWebGL: boolean
  isTouch: boolean
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    return Boolean(gl)
  } catch {
    return false
  }
}

export function useDeviceTier(): DeviceTierInfo {
  const [info, setInfo] = useState<DeviceTierInfo>({
    tier: 'lite',
    reducedMotion: false,
    supportsWebGL: false,
    isTouch: false,
  })

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mqPointer = window.matchMedia('(pointer: coarse)')

    const evaluate = () => {
      const reducedMotion = mqMotion.matches
      const isTouch = mqPointer.matches
      const supportsWebGL = detectWebGL()
      const cores = navigator.hardwareConcurrency ?? 4
      const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8
      const narrow = window.innerWidth < 768

      const tier: 'high' | 'lite' =
        !reducedMotion && supportsWebGL && !narrow && cores >= 4 && memory >= 4 ? 'high' : 'lite'

      setInfo({ tier, reducedMotion, supportsWebGL, isTouch })
    }

    evaluate()
    mqMotion.addEventListener('change', evaluate)
    window.addEventListener('resize', evaluate)
    return () => {
      mqMotion.removeEventListener('change', evaluate)
      window.removeEventListener('resize', evaluate)
    }
  }, [])

  return info
}
