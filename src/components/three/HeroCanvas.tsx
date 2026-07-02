import { Canvas } from '@react-three/fiber'
import { Scene } from './Scene'

/**
 * WebGL hero backdrop. Kept lightweight (points only, clamped DPR) and lazy-loaded
 * so it never blocks first paint. A CSS aurora sits behind as a graceful fallback.
 */
export default function HeroCanvas() {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 6], fov: 45 }}
    >
      <Scene />
    </Canvas>
  )
}
