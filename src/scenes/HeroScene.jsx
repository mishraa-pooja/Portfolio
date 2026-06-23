import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { OrbitControls, Text3D, Float, Environment, Stars, Sparkles } from '@react-three/drei'
import { EffectComposer, Bloom, DepthOfField } from '@react-three/postprocessing'
import * as THREE from 'three'

const HeroScene = () => {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#d4af37" castShadow />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8B0000" />
      <spotLight
        position={[0, 20, 0]}
        angle={0.3}
        penumbra={1}
        intensity={2}
        color="#d4af37"
        castShadow
      />

      {/* Environment */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <Environment preset="night" />

      {/* Floating Sword */}
      <Float
        speed={2}
        rotationIntensity={0.5}
        floatIntensity={1}
      >
        <Sword position={[0, 0, 0]} />
      </Float>

      {/* Floating Embers */}
      <Sparkles
        count={100}
        scale={20}
        size={3}
        speed={0.3}
        color="#ff6b00"
        opacity={0.6}
      />

      {/* Castle Ruins in Background */}
      <CastleRuins position={[0, -5, -15]} />

      {/* Camera Controls */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 3}
        autoRotate
        autoRotateSpeed={0.5}
      />

      {/* Post Processing */}
      <EffectComposer>
        <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} height={300} intensity={1.5} />
        <DepthOfField focusDistance={0.01} focalLength={0.02} bokehScale={3} />
      </EffectComposer>
    </>
  )
}

// Sword Component
const Sword = ({ position }) => {
  const swordRef = useRef()

  useFrame((state) => {
    if (swordRef.current) {
      swordRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3
      swordRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
    }
  })

  return (
    <group ref={swordRef} position={position}>
      {/* Blade */}
      <mesh castShadow>
        <boxGeometry args={[0.15, 3, 0.05]} />
        <meshStandardMaterial
          color="#c0c0c0"
          metalness={1}
          roughness={0.2}
          emissive="#ffffff"
          emissiveIntensity={0.2}
        />
      </mesh>
      
      {/* Guard */}
      <mesh position={[0, -1.2, 0]} castShadow>
        <boxGeometry args={[1, 0.1, 0.1]} />
        <meshStandardMaterial
          color="#d4af37"
          metalness={1}
          roughness={0.3}
          emissive="#d4af37"
          emissiveIntensity={0.3}
        />
      </mesh>
      
      {/* Handle */}
      <mesh position={[0, -1.6, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.7, 8]} />
        <meshStandardMaterial color="#3a2a1a" roughness={0.8} />
      </mesh>
      
      {/* Pommel */}
      <mesh position={[0, -2.1, 0]} castShadow>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial
          color="#d4af37"
          metalness={1}
          roughness={0.3}
          emissive="#d4af37"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Glowing Runes on Blade */}
      {[...Array(5)].map((_, i) => (
        <mesh key={i} position={[0, 0.8 - i * 0.4, 0.03]}>
          <planeGeometry args={[0.1, 0.1]} />
          <meshBasicMaterial
            color="#d4af37"
            transparent
            opacity={0.8}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  )
}

// Castle Ruins Component
const CastleRuins = ({ position }) => {
  return (
    <group position={position}>
      {/* Castle Towers */}
      {[-8, -4, 0, 4, 8].map((x, i) => (
        <mesh key={i} position={[x, 3, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.8, 1, 6 + Math.random() * 2, 8]} />
          <meshStandardMaterial
            color="#2a2a2a"
            roughness={0.9}
            metalness={0.1}
          />
        </mesh>
      ))}

      {/* Castle Wall */}
      <mesh position={[0, 1, 0]} castShadow receiveShadow>
        <boxGeometry args={[20, 3, 1]} />
        <meshStandardMaterial
          color="#1a1a1a"
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>

      {/* Ground Fog */}
      <mesh position={[0, -2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial
          color="#2d3436"
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  )
}

export default HeroScene
