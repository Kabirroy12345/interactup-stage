import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface VoiceParticlesProps {
  amplitudeRef: React.MutableRefObject<number>
  isLight: boolean
}

const LIQUID_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const LIQUID_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uAudio;
  uniform float uLight;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    vec2 uv = vUv;
    vec2 m = uMouse * 0.5 + 0.5;
    float d = distance(uv, m);

    // Liquid cursor ink ripple displacement
    float ripple = sin(d * 24.0 - uTime * 3.2) * exp(-d * 4.2) * (0.045 + uAudio * 0.06);
    vec2 dir = normalize(uv - m + 0.0001);
    vec2 warped = uv + dir * ripple;

    float n1 = noise(warped * 3.8 + vec2(uTime * 0.14, -uTime * 0.09));
    float n2 = noise(warped * 7.2 - vec2(uTime * 0.18, uTime * 0.12));
    float field = smoothstep(0.28, 0.86, n1 * 0.65 + n2 * 0.35);

    // Cursor spotlight glow
    float cursorGlow = exp(-d * 3.4) * (0.34 + uAudio * 0.35);

    vec3 cyan = mix(vec3(0.0, 0.898, 1.0), vec3(0.008, 0.467, 0.71), uLight);
    vec3 gold = mix(vec3(0.96, 0.718, 0.231), vec3(0.65, 0.369, 0.0), uLight);

    vec3 col = mix(cyan, gold, smoothstep(0.55, 0.92, n2)) * (field * 0.24 + cursorGlow);
    float alpha = (field * 0.16 + cursorGlow * 0.42) * mix(1.0, 0.48, uLight);
    gl_FragColor = vec4(col, alpha);
  }
`

function LiquidShaderPlane({ amplitudeRef, isLight }: VoiceParticlesProps) {
  const matRef = useRef<THREE.ShaderMaterial>(null)
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uAudio: { value: 0 },
      uLight: { value: 0 },
    }),
    [],
  )

  useFrame((state) => {
    if (!matRef.current) return
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime
    matRef.current.uniforms.uMouse.value.lerp(state.pointer, 0.08)
    matRef.current.uniforms.uAudio.value = THREE.MathUtils.lerp(
      matRef.current.uniforms.uAudio.value,
      amplitudeRef.current,
      0.14,
    )
    matRef.current.uniforms.uLight.value = isLight ? 1 : 0
  })

  return (
    <mesh position={[0, 0, -2.5]}>
      <planeGeometry args={[18, 11, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={LIQUID_VERT}
        fragmentShader={LIQUID_FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  )
}

/**
 * Particle Logo Constellation (5-bar InteractUp emblem) that scatters into an acoustic wave
 * as the visitor scrolls, paired with Auditorium Crowd Lights illuminating sequentially!
 */
function StageArenaAndLogo({ amplitudeRef, isLight }: VoiceParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null)
  const crowdRef = useRef<THREE.InstancedMesh>(null)
  const count = 1150
  const crowdCount = 130

  const { logoPos, scatterPos, colors, crowdSeeds } = useMemo(() => {
    const lp = new Float32Array(count * 3)
    const sp = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const cyan = new THREE.Color(isLight ? '#0277B5' : '#00E5FF')
    const gold = new THREE.Color(isLight ? '#A65E00' : '#F5B73B')

    // 5 InteractUp vertical waveform logo bars positioned on right-side stage
    const barHeights = [0.75, 1.55, 2.25, 1.45, 0.7]
    const barXs = [1.55, 2.05, 2.55, 3.05, 3.55]

    for (let i = 0; i < count; i++) {
      const ix = i * 3
      if (i < 550) {
        // Particle logo bars
        const b = i % 5
        const t = ((i / 5) % 110) / 110
        const jitterX = (Math.sin(i * 19.3) * 0.5) * 0.2
        lp[ix] = barXs[b] + jitterX
        lp[ix + 1] = (t - 0.5) * barHeights[b] + 0.35
        lp[ix + 2] = Math.cos(i * 13.7) * 0.25
      } else {
        // Surrounding acoustic stage field
        const ring = ((i - 550) % 14) / 14
        const angle = (i / count) * Math.PI * 22 + ring * Math.PI * 2
        const radius = 1.2 + ring * 5.0
        lp[ix] = Math.cos(angle) * radius
        lp[ix + 1] = Math.sin(angle) * radius * 0.5
        lp[ix + 2] = Math.cos(i * 41.2) * 1.4 - 0.5
      }

      // Scattered scroll target
      const theta = i * 2.39996
      const rad = 2.4 + (i % 45) * 0.14
      sp[ix] = Math.cos(theta) * rad
      sp[ix + 1] = Math.sin(theta) * rad * 0.65
      sp[ix + 2] = ((i % 20) - 10) * 0.28

      const c = i % 5 === 2 || i % 9 === 0 ? gold : cyan
      col[ix] = c.r
      col[ix + 1] = c.g
      col[ix + 2] = c.b
    }

    // Auditorium tiered crowd phone-light seats arcing across the lower horizon
    const seeds = Array.from({ length: crowdCount }, (_, idx) => {
      const row = Math.floor(idx / 26)
      const colIdx = idx % 26
      const arcAngle = ((colIdx / 25) - 0.5) * 1.75
      const r = 4.6 + row * 0.62
      return {
        x: Math.sin(arcAngle) * r * 1.35,
        y: -2.05 + row * 0.24 - Math.cos(arcAngle) * 0.35,
        z: -Math.cos(arcAngle) * 2.4 - row * 0.45,
        phase: idx * 0.27,
        threshold: (idx / crowdCount) * 0.85,
      }
    })

    return { logoPos: lp, scatterPos: sp, colors: col, crowdSeeds: seeds }
  }, [isLight])

  const livePositions = useMemo(() => new Float32Array(logoPos), [logoPos])
  const dummy = useMemo(() => new THREE.Object3D(), [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const amp = amplitudeRef.current
    const scrollProgress = Math.min(1, Math.max(0, window.scrollY / 680))

    // Move camera slightly forward through the stage arena as user scrolls
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, 6.2 - scrollProgress * 1.6, 0.06)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, scrollProgress * 0.45, 0.06)

    // Update particle logo + scatter
    const pts = pointsRef.current
    if (pts) {
      const attr = pts.geometry.attributes.position as THREE.BufferAttribute
      const arr = attr.array as Float32Array
      const px = state.pointer.x * 3.0
      const py = state.pointer.y * 1.8

      for (let i = 0; i < count; i++) {
        const ix = i * 3
        const bx = THREE.MathUtils.lerp(logoPos[ix], scatterPos[ix], scrollProgress)
        const by = THREE.MathUtils.lerp(logoPos[ix + 1], scatterPos[ix + 1], scrollProgress)
        const bz = THREE.MathUtils.lerp(logoPos[ix + 2], scatterPos[ix + 2], scrollProgress)

        const wave = Math.sin(bx * 1.3 - t * (1.8 + amp * 4.0)) * (0.09 + amp * 0.75)
        const dx = bx - px
        const dy = by - py
        const dist = Math.sqrt(dx * dx + dy * dy)
        const repel = dist < 1.5 ? (1.5 - dist) * 0.25 : 0

        arr[ix] = bx + (dist > 0.01 ? (dx / dist) * repel : 0)
        arr[ix + 1] = by + wave * 0.45 + (dist > 0.01 ? (dy / dist) * repel : 0)
        arr[ix + 2] = bz + wave
      }
      attr.needsUpdate = true
      pts.rotation.y = THREE.MathUtils.lerp(pts.rotation.y, state.pointer.x * 0.14, 0.05)
      pts.rotation.x = THREE.MathUtils.lerp(pts.rotation.x, -state.pointer.y * 0.09, 0.05)
    }

    // Update 3D Auditorium Crowd Lights (phone torches lighting up on scroll & sound)
    const mesh = crowdRef.current
    if (mesh) {
      for (let i = 0; i < crowdCount; i++) {
        const s = crowdSeeds[i]
        const lit = scrollProgress + 0.18 + amp * 0.6 > s.threshold
        const pulse = lit ? 0.85 + Math.sin(t * 3.2 + s.phase) * 0.35 + amp * 0.9 : 0.22
        dummy.position.set(s.x, s.y + Math.sin(t + s.phase) * 0.04, s.z)
        dummy.scale.setScalar(pulse * 0.055)
        dummy.updateMatrix()
        mesh.setMatrixAt(i, dummy.matrix)
      }
      mesh.instanceMatrix.needsUpdate = true
    }
  })

  return (
    <>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[livePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.055}
          vertexColors
          transparent
          opacity={isLight ? 0.68 : 0.9}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <instancedMesh ref={crowdRef} args={[undefined, undefined, crowdCount]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial
          color={isLight ? '#A65E00' : '#FFD166'}
          transparent
          opacity={isLight ? 0.55 : 0.82}
        />
      </instancedMesh>
    </>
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
      camera={{ position: [0, 0, 6.2], fov: 48 }}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      className="w-full h-full pointer-events-none"
    >
      <LiquidShaderPlane amplitudeRef={amplitudeRef} isLight={isLight} />
      <StageArenaAndLogo amplitudeRef={amplitudeRef} isLight={isLight} />
    </Canvas>
  )
}
