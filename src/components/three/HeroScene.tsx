import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { DigitalCore } from './DigitalCore'
import type { MousePosition } from '@/types'

interface HeroSceneProps {
  mousePosition: MousePosition
}

export function HeroScene({ mousePosition }: HeroSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: 3, // ACESFilmicToneMapping
        toneMappingExposure: 1.2,
      }}
    >
      <Suspense fallback={null}>
        {/* Lighting — subtle, lets emissive and wireframe carry the look */}
        <ambientLight intensity={0.05} color="#001a1a" />
        <pointLight position={[4, 4, 4]} intensity={0.3} color="#00FFFF" />
        <pointLight position={[-4, -4, 2]} intensity={0.2} color="#004444" />

        <DigitalCore mousePosition={mousePosition} />

        {/* Bloom — makes cyan elements glow like neon */}
        <EffectComposer>
          <Bloom
            intensity={1.8}
            luminanceThreshold={0.05}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
        </EffectComposer>
      </Suspense>
    </Canvas>
  )
}
