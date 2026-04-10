import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Mesh, Group, Points } from 'three'

interface DigitalCoreProps {
  mousePosition: { normalizedX: number; normalizedY: number }
}

/* ── Orbiting Particles ────────────────────────────────────── */
function OrbitalParticles() {
  const pointsRef = useRef<Points>(null!)
  const count = 600

  const { positions, speeds, radii } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    const radii = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      // Distribute in a spherical shell between r=1.4 and r=2.2
      const r = 1.4 + Math.random() * 0.8
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)

      speeds[i] = 0.2 + Math.random() * 0.4
      radii[i] = r
    }
    return { positions, speeds, radii }
  }, [])

  useFrame((state) => {
    if (!pointsRef.current) return
    const t = state.clock.getElapsedTime()
    const pos = pointsRef.current.geometry.attributes.position.array as Float32Array

    for (let i = 0; i < count; i++) {
      const r = radii[i]
      const speed = speeds[i]
      const baseTheta = (i / count) * Math.PI * 2
      const theta = baseTheta + t * speed * 0.15
      const phi = Math.acos(Math.sin(t * speed * 0.07 + i * 0.1))

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#00FFFF"
        size={0.018}
        sizeAttenuation
        transparent
        opacity={0.7}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

/* ── Energy Rings ──────────────────────────────────────────── */
function EnergyRings() {
  const ring1Ref = useRef<Mesh>(null!)
  const ring2Ref = useRef<Mesh>(null!)
  const ring3Ref = useRef<Mesh>(null!)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.3
      ring1Ref.current.rotation.y = t * 0.2
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -t * 0.2
      ring2Ref.current.rotation.z = t * 0.25
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y = t * 0.35
      ring3Ref.current.rotation.z = -t * 0.15
    }
  })

  const ringMaterial = (opacity: number) => (
    <meshBasicMaterial
      color="#00FFFF"
      wireframe
      transparent
      opacity={opacity}
    />
  )

  return (
    <group>
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.6, 0.004, 3, 80]} />
        {ringMaterial(0.35)}
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[1.9, 0.003, 3, 80]} />
        {ringMaterial(0.2)}
      </mesh>
      <mesh ref={ring3Ref}>
        <torusGeometry args={[2.2, 0.002, 3, 80]} />
        {ringMaterial(0.12)}
      </mesh>
    </group>
  )
}

/* ── Inner Glow Sphere ─────────────────────────────────────── */
function InnerGlowSphere() {
  const meshRef = useRef<Mesh>(null!)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (meshRef.current) {
      const mat = meshRef.current.material as THREE.MeshStandardMaterial
      mat.emissiveIntensity = 0.3 + Math.sin(t * 1.5) * 0.15
    }
  })

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.7, 32, 32]} />
      <meshStandardMaterial
        color="#001a1a"
        emissive="#00FFFF"
        emissiveIntensity={0.3}
        transparent
        opacity={0.15}
        side={THREE.BackSide}
      />
    </mesh>
  )
}

/* ── Core Wireframe ────────────────────────────────────────── */
function CoreWireframe() {
  const outerRef = useRef<Mesh>(null!)
  const innerRef = useRef<Mesh>(null!)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (outerRef.current) {
      outerRef.current.rotation.y = t * 0.12
      outerRef.current.rotation.x = t * 0.08
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.18
      innerRef.current.rotation.z = t * 0.06
    }
  })

  return (
    <group>
      {/* Outer icosahedron wireframe */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.2, 3]} />
        <meshBasicMaterial
          color="#00FFFF"
          wireframe
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Inner icosahedron — rotates opposite */}
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[0.9, 2]} />
        <meshBasicMaterial
          color="#00cccc"
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Solid dark core for depth */}
      <mesh>
        <icosahedronGeometry args={[0.6, 1]} />
        <meshStandardMaterial
          color="#001a1a"
          emissive="#00FFFF"
          emissiveIntensity={0.8}
          transparent
          opacity={0.5}
          roughness={0}
          metalness={1}
        />
      </mesh>
    </group>
  )
}

/* ── Main Digital Core ─────────────────────────────────────── */
export function DigitalCore({ mousePosition }: DigitalCoreProps) {
  const groupRef = useRef<Group>(null!)

  useFrame(() => {
    if (!groupRef.current) return
    // Smooth lerp toward mouse-driven rotation
    groupRef.current.rotation.y +=
      (mousePosition.normalizedX * 0.4 - groupRef.current.rotation.y) * 0.04
    groupRef.current.rotation.x +=
      (-mousePosition.normalizedY * 0.25 - groupRef.current.rotation.x) * 0.04
  })

  return (
    <group ref={groupRef}>
      <InnerGlowSphere />
      <CoreWireframe />
      <EnergyRings />
      <OrbitalParticles />
    </group>
  )
}
