import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import ParticleField from './ParticleField'

function FloatingGeometry() {
  const meshRef = useRef(null)

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.getElapsedTime()
    meshRef.current.rotation.x = t * 0.08
    meshRef.current.rotation.y = t * 0.12
    meshRef.current.position.y = Math.sin(t * 0.4) * 0.15
  })

  return (
    <mesh ref={meshRef} position={[1.8, 0.2, -1.5]} scale={1.6}>
      <icosahedronGeometry args={[1, 1]} />
      <meshBasicMaterial color="#3ee6b0" wireframe transparent opacity={0.18} />
    </mesh>
  )
}

export default function HeroScene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <ParticleField />
      <FloatingGeometry />
    </>
  )
}
