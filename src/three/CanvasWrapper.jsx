import { Canvas } from '@react-three/fiber'
import HeroScene from './HeroScene'

export default function CanvasWrapper() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <HeroScene />
    </Canvas>
  )
}
