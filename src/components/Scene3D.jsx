
import { Canvas } from '@react-three/fiber'
import { Float, OrbitControls, Sparkles } from '@react-three/drei'

function Crystal() {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh rotation={[0.3, 0.4, 0.2]}>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshStandardMaterial
          color="#9277ff"
          roughness={0.18}
          metalness={0.7}
        />
      </mesh>

      <mesh scale={1.65}>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshBasicMaterial
          color="#b9aaff"
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>
    </Float>
  )
}

export default function Scene3D() {
  return (
    <div className="w-full h-[360px] md:h-[480px]">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[3, 4, 5]} intensity={3} />
        <pointLight position={[-3, -2, 2]} color="#7657f6" intensity={20} />

        <Crystal />

        <Sparkles
          count={70}
          scale={5}
          size={2}
          speed={0.4}
          color="#9277ff"
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={1}
        />
      </Canvas>
    </div>
  )
}
