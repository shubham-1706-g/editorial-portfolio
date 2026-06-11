import { Suspense, useMemo, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"

const INK = "#1b1916"

/** Eases the camera toward the pointer for a parallax "look around" feel. */
function Rig() {
  useFrame((state, delta) => {
    const t = Math.min(1, delta * 2.5)
    state.camera.position.x += (state.pointer.x * 1.1 - state.camera.position.x) * t
    state.camera.position.y += (state.pointer.y * 0.7 - state.camera.position.y) * t
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

/** Sparse 3D particle field drifting slowly — subtle depth, no clutter. */
function Particles({ count = 220 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    // seeded LCG keeps the layout stable across renders
    let seed = 1706
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (rand() - 0.5) * 18
      arr[i * 3 + 1] = (rand() - 0.5) * 10
      arr[i * 3 + 2] = (rand() - 0.5) * 8 - 2
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.015
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color={INK} transparent opacity={0.35} sizeAttenuation />
    </points>
  )
}

export function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 9], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={1.1} />
        <Particles />
        <Rig />
      </Suspense>
    </Canvas>
  )
}
