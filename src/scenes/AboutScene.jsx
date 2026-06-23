import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { OrbitControls, Float, Text3D, Center, Environment } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'

const AboutScene = () => {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#d4af37" />
      <spotLight position={[-5, 10, 5]} angle={0.3} penumbra={1} intensity={1.5} color="#d4af37" />

      <Environment preset="sunset" />

      {/* Floating Scroll */}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <Scroll position={[0, 0, 0]} />
      </Float>

      {/* Floating Books */}
      {[...Array(5)].map((_, i) => (
        <Float
          key={i}
          speed={1 + Math.random()}
          rotationIntensity={0.5}
          floatIntensity={1}
        >
          <Book
            position={[
              (Math.random() - 0.5) * 10,
              (Math.random() - 0.5) * 5,
              (Math.random() - 0.5) * 10
            ]}
          />
        </Float>
      ))}

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 4}
        autoRotate
        autoRotateSpeed={0.3}
      />

      <EffectComposer>
        <Bloom intensity={0.8} luminanceThreshold={0.3} luminanceSmoothing={0.9} />
      </EffectComposer>
    </>
  )
}

const Scroll = ({ position }) => {
  const scrollRef = useRef()

  useFrame((state) => {
    if (scrollRef.current) {
      scrollRef.current.rotation.y += 0.003
    }
  })

  return (
    <group ref={scrollRef} position={position}>
      <mesh castShadow>
        <cylinderGeometry args={[0.05, 0.05, 3, 16]} />
        <meshStandardMaterial color="#8B6914" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0, 0.3]} rotation={[0, Math.PI / 2, 0]} castShadow>
        <planeGeometry args={[2.5, 2]} />
        <meshStandardMaterial
          color="#f5deb3"
          roughness={0.9}
          emissive="#d4af37"
          emissiveIntensity={0.1}
        />
      </mesh>
    </group>
  )
}

const Book = ({ position }) => {
  return (
    <group position={position}>
      <mesh castShadow>
        <boxGeometry args={[0.3, 0.5, 0.05]} />
        <meshStandardMaterial
          color={`hsl(${Math.random() * 60 + 20}, 40%, 30%)`}
          roughness={0.8}
        />
      </mesh>
    </group>
  )
}

export default AboutScene
