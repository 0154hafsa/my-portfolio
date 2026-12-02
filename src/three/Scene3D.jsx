import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Float, OrbitControls } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'

function checkWebGLSupport() {
  if (typeof window === 'undefined') return true
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
    return Boolean(gl)
  } catch {
    return false
  }
}

function Crystal({ reduceMotion }) {
  return (
    <Float
      speed={reduceMotion ? 0 : 1.4}
      rotationIntensity={reduceMotion ? 0 : 0.35}
      floatIntensity={reduceMotion ? 0 : 0.6}
    >
      <mesh rotation={[0.3, 0.4, 0.2]}>
        <icosahedronGeometry args={[1.3, 1]} />
        <meshStandardMaterial color="#876bf8" roughness={0.25} metalness={0.55} />
      </mesh>

      <mesh scale={1.45}>
        <icosahedronGeometry args={[1.3, 1]} />
        <meshBasicMaterial color="#b9aaff" wireframe transparent opacity={0.2} />
      </mesh>
    </Float>
  )
}

function WebGLFallback() {
  return (
    <div
      className="w-64 h-64 rounded-full bg-gradient-to-br from-[#dfd6ff] to-[#ece8f6] border border-[#d6cdf7] flex items-center justify-center shadow-inner"
      role="img"
      aria-label="Geometric 3D crystal preview fallback"
    >
      <div className="w-28 h-28 rotate-45 rounded-2xl bg-[#7657f6]/20 border border-[#7657f6]/40" />
    </div>
  )
}

export default function Scene3D() {
  const prefersReducedMotion = useReducedMotion()
  const [webglSupported] = useState(() => checkWebGLSupport())

  if (!webglSupported) {
    return (
      <div className="w-full h-[300px] md:h-[380px] flex items-center justify-center">
        <WebGLFallback />
      </div>
    )
  }

  return (
    <div
      className="w-full h-[300px] md:h-[380px]"
      aria-label="Interactive 3D geometric crystal model"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.8], fov: 45 }}
        gl={{ antialias: true, powerPreference: 'low-power' }}
      >
        <ambientLight intensity={1.4} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} />
        <pointLight position={[-3, -2, 2]} color="#7657f6" intensity={10} />

        <Crystal reduceMotion={Boolean(prefersReducedMotion)} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={!prefersReducedMotion}
          autoRotateSpeed={0.6}
        />
      </Canvas>
    </div>
  )
}