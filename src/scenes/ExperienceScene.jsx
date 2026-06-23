import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { OrbitControls, Float, Environment, Sparkles } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

const ExperienceScene = () => {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#8B0000" />
      <pointLight position={[-5, 5, -5]} intensity={1} color="#d4af37" />

      <Environment preset="warehouse" />

      {/* Battle Shields Timeline */}
      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
        <Shield position={[-4, 1, 0]} color="#8B0000" />
      </Float>
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.5}>
        <Shield position={[0, 0, 0]} color="#d4af37" />
      </Float>
      <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.5}>
        <Shield position={[4, -1, 0]} color="#1a2f4a" />
      </Float>

      {/* Battle Sparks */}
      <Sparkles
        count={50}
        scale={15}
        size={2}
        speed={0.4}
        color="#ff6b00"
        opacity={0.4}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 4}
        autoRotate
        autoRotateSpeed={0.4}
      />

      <EffectComposer>
        <Bloom intensity={1.2} luminanceThreshold={0.3} luminanceSmoothing={0.9} />
      </EffectComposer>
    </>
  )
}

const Shield = ({ position, color }) => {
  const shieldRef = useRef()

  useFrame((state) => {
    if (shieldRef.current) {
      shieldRef.current.rotation.y += 0.005
      shieldRef.current.position.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.3
    }
  })

  return (
    <group ref={shieldRef} position={position}>
      {/* Shield Body */}
      <mesh castShadow>
        <cylinderGeometry args={[1, 1.2, 0.2, 6]} />
        <meshStandardMaterial
          color={color}
          metalness={0.9}
          roughness={0.2}
          emissive={color}
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Shield Boss (Center) */}
      <mesh position={[0, 0, 0.15]} castShadow>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial
          color="#d4af37"
          metalness={1}
          roughness={0.1}
          emissive="#d4af37"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Decorative Studs */}
      {[...Array(6)].map((_, i) => {
        const angle = (i / 6) * Math.PI * 2
        const x = Math.cos(angle) * 0.7
        const y = Math.sin(angle) * 0.7
        return (
          <mesh key={i} position={[x, y, 0.12]} castShadow>
            <sphereGeometry args={[0.08, 8, 8]} />
            <meshStandardMaterial
              color="#8B6914"
              metalness={0.8}
              roughness={0.3}
            />
          </mesh>
        )
      })}
    </group>
  )
}

export default ExperienceScene
