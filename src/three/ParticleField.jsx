import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const PARTICLE_COUNT = 900
const FIELD_RADIUS = 7

function randomInSphere(radius) {
  const u = Math.random()
  const v = Math.random()
  const theta = 2 * Math.PI * u
  const phi = Math.acos(2 * v - 1)
  const r = radius * Math.cbrt(Math.random())

  return [
    r * Math.sin(phi) * Math.cos(theta),
    r * Math.sin(phi) * Math.sin(theta),
    r * Math.cos(phi),
  ]
}

export default function ParticleField() {
  const pointsRef = useRef(null)
  const { viewport } = useThree()
  const pointer = useRef({ x: 0, y: 0 })

  const positions = useMemo(() => {
    const arr = new Float32Array(PARTICLE_COUNT * 3)
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const [x, y, z] = randomInSphere(FIELD_RADIUS)
      arr.set([x, y, z], i * 3)
    }
    return arr
  }, [])

  useFrame((state, delta) => {
    if (!pointsRef.current) return

    pointer.current.x = state.pointer.x
    pointer.current.y = state.pointer.y

    const targetRotY = pointer.current.x * 0.35
    const targetRotX = -pointer.current.y * 0.25

    pointsRef.current.rotation.y += (targetRotY - pointsRef.current.rotation.y) * 0.03
    pointsRef.current.rotation.x += (targetRotX - pointsRef.current.rotation.x) * 0.03
    pointsRef.current.rotation.z += delta * 0.02
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={PARTICLE_COUNT}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={viewport.width < 6 ? 0.028 : 0.022}
        color="#7c5cff"
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
