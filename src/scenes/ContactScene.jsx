import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { OrbitControls, Float, Environment, Sparkles } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

const ContactScene = () => {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 5, 5]} intensity={2} color="#d4af37" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.4}
        penumbra={1}
        intensity={3}
        color="#d4af37"
        castShadow
      />

      <Environment preset="sunset" />

      {/* Throne */}
      <Float speed={0.5} rotationIntensity={0.1} floatIntensity={0.3}>
        <Throne position={[0, -1, 0]} />
      </Float>

      {/* Flying Ravens */}
      <Raven position={[-3, 2, 2]} />
      <Raven position={[3, 1, -2]} />

      {/* Magical Particles */}
      <Sparkles
        count={80}
        scale={20}
        size={4}
        speed={0.2}
        color="#d4af37"
        opacity={0.6}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 4}
        autoRotate
        autoRotateSpeed={0.3}
      />

      <EffectComposer>
        <Bloom intensity={1.8} luminanceThreshold={0.2} luminanceSmoothing={0.9} />
      </EffectComposer>
    </>
  )
}

const Throne = ({ position }) => {
  const throneRef = useRef()

  useFrame((state) => {
    if (throneRef.current) {
      throneRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.05
    }
  })

  return (
    <group ref={throneRef} position={position}>
      {/* Throne Base */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2, 0.3, 2]} />
        <meshStandardMaterial
          color="#1a1a1a"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>

      {/* Throne Seat */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[1.5, 0.2, 1.5]} />
        <meshStandardMaterial
          color="#2a2a2a"
          metalness={0.6}
          roughness={0.4}
        />
      </mesh>

      {/* Throne Back - Swords */}
      {[...Array(7)].map((_, i) => {
        const x = (i - 3) * 0.3
        const height = 2 + Math.random() * 0.5
        const rotation = (Math.random() - 0.5) * 0.3
        return (
          <mesh
            key={i}
            position={[x, height / 2 + 0.5, -0.5]}
            rotation={[rotation, 0, rotation * 0.5]}
            castShadow
          >
            <boxGeometry args={[0.08, height, 0.02]} />
            <meshStandardMaterial
              color="#404040"
              metalness={1}
              roughness={0.2}
              emissive="#d4af37"
              emissiveIntensity={0.1}
            />
          </mesh>
        )
      })}

      {/* Armrests */}
      {[-0.8, 0.8].map((x, i) => (
        <mesh key={i} position={[x, 0.7, 0]} castShadow>
          <boxGeometry args={[0.2, 0.2, 1.2]} />
          <meshStandardMaterial
            color="#2a2a2a"
            metalness={0.6}
            roughness={0.4}
          />
        </mesh>
      ))}
    </group>
  )
}

const Raven = ({ position }) => {
  const ravenRef = useRef()

  useFrame((state) => {
    if (ravenRef.current) {
      ravenRef.current.position.x += Math.sin(state.clock.elapsedTime * 2) * 0.01
      ravenRef.current.position.y += Math.cos(state.clock.elapsedTime * 2) * 0.01
      ravenRef.current.rotation.y += 0.02
    }
  })

  return (
    <group ref={ravenRef} position={position}>
      {/* Raven Body */}
      <mesh castShadow>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#000000" />
      </mesh>

      {/* Raven Wings */}
      {[-1, 1].map((side, i) => (
        <mesh
          key={i}
          position={[side * 0.3, 0, 0]}
          rotation={[0, 0, side * Math.PI / 4]}
          castShadow
        >
          <boxGeometry args={[0.6, 0.02, 0.3]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
      ))}

      {/* Trail Effect */}
      <mesh position={[0, 0, -0.3]}>
        <sphereGeometry args={[0.1, 8, 8]} />
        <meshBasicMaterial
          color="#d4af37"
          transparent
          opacity={0.3}
        />
      </mesh>
    </group>
  )
}

export default ContactScene
