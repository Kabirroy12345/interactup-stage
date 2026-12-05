import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import type { CommitteeMember } from '../../data/committee'

interface OrbitalSceneProps {
  members: CommitteeMember[]
  selectedIndex: number
  onSelect: (idx: number) => void
  isLight: boolean
}

function OrbitalRig({ members, selectedIndex, onSelect, isLight }: OrbitalSceneProps) {
  const groupRef = useRef<THREE.Group>(null)
  const coreRef = useRef<THREE.Mesh>(null)
  const radius = 3.2

  useFrame((state, delta) => {
    if (groupRef.current) {
      const targetAngle = -(selectedIndex / Math.max(1, members.length)) * Math.PI * 2
      const currentY = groupRef.current.rotation.y
      const diff = Math.atan2(Math.sin(targetAngle - currentY), Math.cos(targetAngle - currentY))
      groupRef.current.rotation.y += diff * Math.min(1, delta * 4.5)
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.45
      coreRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.7) * 0.2
    }
  })

  const cyan = isLight ? '#0277B5' : '#00E5FF'
  const gold = isLight ? '#A65E00' : '#F5B73B'

  return (
    <>
      <ambientLight intensity={isLight ? 0.9 : 0.45} />
      <pointLight position={[0, 4, 4]} intensity={2.2} color={cyan} />
      <pointLight position={[-4, -2, 3]} intensity={1.4} color={gold} />

      {/* Central Procedural Stage Core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.72, 1]} />
        <meshStandardMaterial
          color={gold}
          emissive={gold}
          emissiveIntensity={0.35}
          wireframe
        />
      </mesh>

      {/* Orbital Track Rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.022, 16, 96]} />
        <meshStandardMaterial color={cyan} emissive={cyan} emissiveIntensity={0.5} transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[Math.PI / 2 + 0.28, 0.2, 0]}>
        <torusGeometry args={[radius * 0.62, 0.014, 12, 72]} />
        <meshStandardMaterial color={gold} emissive={gold} emissiveIntensity={0.4} transparent opacity={0.35} />
      </mesh>

      {/* Orbiting Member Nodes */}
      <group ref={groupRef}>
        {members.map((member, idx) => {
          const angle = (idx / members.length) * Math.PI * 2
          const x = Math.sin(angle) * radius
          const z = Math.cos(angle) * radius
          const y = Math.sin(angle * 2) * 0.28
          const isSelected = idx === selectedIndex
          const nodeColor = member.accentHue === 'gold' ? gold : cyan

          return (
            <group key={member.id} position={[x, y, z]}>
              <mesh
                onClick={(e) => {
                  e.stopPropagation()
                  onSelect(idx)
                }}
                scale={isSelected ? 1.35 : 0.92}
              >
                <octahedronGeometry args={[0.26, 0]} />
                <meshStandardMaterial
                  color={nodeColor}
                  emissive={nodeColor}
                  emissiveIntensity={isSelected ? 0.9 : 0.3}
                  roughness={0.25}
                  metalness={0.65}
                />
              </mesh>
              <Html center distanceFactor={9} position={[0, -0.52, 0]}>
                <button
                  type="button"
                  onClick={() => onSelect(idx)}
                  style={{
                    background: isSelected
                      ? 'var(--accent-stage)'
                      : 'var(--bg-glass-strong)',
                    color: isSelected ? 'var(--text-inverse)' : 'var(--text-primary)',
                    borderColor: isSelected ? 'var(--accent-stage)' : 'var(--border-strong)',
                  }}
                  className="px-2.5 py-1 rounded-full border text-[11px] font-bold whitespace-nowrap shadow-lg cursor-pointer transition-transform hover:scale-105"
                >
                  {member.name}
                </button>
              </Html>
            </group>
          )
        })}
      </group>
    </>
  )
}

export default function OrbitalStage3D(props: OrbitalSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 1.8, 6.2], fov: 44 }}
      gl={{ antialias: true, alpha: true }}
      className="w-full h-full"
    >
      <OrbitalRig {...props} />
    </Canvas>
  )
}
