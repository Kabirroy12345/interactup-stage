import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface VoiceParticlesProps {
  amplitudeRef: React.MutableRefObject<number>
  isLight: boolean
}

function AcousticField({ amplitudeRef, isLight }: VoiceParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null)
  const count = 1100

  const { basePositions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const cyan = new THREE.Color(isLight ? '#0277B5' : '#00E5FF')
    const gold = new THREE.Color(isLight ? '#A65E00' : '#F5B73B')

    for (let i = 0; i < count; i++) {
      const ring = (i % 18) / 18
      const angle = (i / count) * Math.PI * 24 + ring * Math.PI * 2
      const radius = 0.65 + ring * 5.2 + (Math.sin(i * 12.9898) * 0.5 + 0.5) * 0.45
      pos[i * 3] = Math.cos(angle) * radius
      pos[i * 3 + 1] = Math.sin(angle) * radius * 0.52
      pos[i * 3 + 2] = (Math.cos(i * 78.233) * 0.5) * 2.2

      const mix = i % 7 === 0 ? gold : cyan
      col[i * 3] = mix.r
      col[i * 3 + 1] = mix.g
      col[i * 3 + 2] = mix.b
    }
    return { basePositions: pos, colors: col }
  }, [isLight])

  const livePositions = useMemo(() => new Float32Array(basePositions), [basePositions])

  useFrame((state) => {
    const pts = pointsRef.current
    if (!pts) return
    const t = state.clock.elapsedTime
    const amp = amplitudeRef.current
    const attr = pts.geometry.attributes.position as THREE.BufferAttribute
    const arr = attr.array as Float32Array

    const px = state.pointer.x * 2.8
    const py = state.pointer.y * 1.6

    for (let i = 0; i < count; i++) {
      const ix = i * 3
      const bx = basePositions[ix]
      const by = basePositions[ix + 1]
      const bz = basePositions[ix + 2]

      const dist = Math.sqrt(bx * bx + by * by)
      const wave = Math.sin(dist * 1.65 - t * (1.8 + amp * 4.5)) * (0.16 + amp * 1.05)

      const dx = bx - px
      const dy = by - py
      const pointerDist = Math.sqrt(dx * dx + dy * dy)
      const repel = pointerDist < 1.8 ? (1.8 - pointerDist) * 0.22 : 0

      arr[ix] = bx + (pointerDist > 0.01 ? (dx / pointerDist) * repel : 0)
      arr[ix + 1] = by + wave * 0.45 + (pointerDist > 0.01 ? (dy / pointerDist) * repel : 0)
      arr[ix + 2] = bz + wave
    }

    attr.needsUpdate = true
    pts.rotation.z = t * 0.04
    pts.rotation.x = THREE.MathUtils.lerp(pts.rotation.x, -state.pointer.y * 0.14 + 0.22, 0.05)
    pts.rotation.y = THREE.MathUtils.lerp(pts.rotation.y, state.pointer.x * 0.18, 0.05)
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[livePositions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.052}
        vertexColors
        transparent
        opacity={isLight ? 0.65 : 0.85}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

export default function VoiceParticleField({
  amplitudeRef,
  isLight,
}: {
  amplitudeRef: React.MutableRefObject<number>
  isLight: boolean
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.2], fov: 50 }}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      className="w-full h-full pointer-events-none"
    >
      <AcousticField amplitudeRef={amplitudeRef} isLight={isLight} />
    </Canvas>
  )
}
