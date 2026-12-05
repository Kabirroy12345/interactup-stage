import { useEffect, useState } from 'react'

export interface DeviceTierInfo {
  tier: 'high' | 'lite'
  reducedMotion: boolean
  supportsWebGL: boolean
  isTouch: boolean
}

let cachedWebGL: boolean | null = null

function detectWebGL(): boolean {
  if (cachedWebGL !== null) return cachedWebGL
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    cachedWebGL = Boolean(gl)
    return cachedWebGL
  } catch {
    cachedWebGL = false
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
      const cores = navigator.hardwareConcurrency ?? 4
      const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8
      const narrow = window.innerWidth < 768

      // Short-circuit BEFORE probing WebGL so mobile/reduced-motion never pays GL context init cost
      if (reducedMotion || narrow || isTouch || cores < 4 || memory < 4) {
        setInfo({ tier: 'lite', reducedMotion, supportsWebGL: false, isTouch })
        return
      }

      const supportsWebGL = detectWebGL()
      setInfo({
        tier: supportsWebGL ? 'high' : 'lite',
        reducedMotion,
        supportsWebGL,
        isTouch,
      })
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
