import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { OrbitControls, Float, Environment, MeshPortalMaterial, RoundedBox } from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing'
import * as THREE from 'three'

const ProjectsScene = () => {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 5, 5]} intensity={2} color="#d4af37" />
      <pointLight position={[0, -5, -5]} intensity={1} color="#8B0000" />

      <Environment preset="sunset" />

      {/* Portal Crystals for Projects */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
        <Portal position={[-3, 0, 0]} color="#ff6b00" />
      </Float>
      <Float speed={1.2} rotationIntensity={0.5} floatIntensity={1}>
        <Portal position={[0, 0, 0]} color="#d4af37" />
      </Float>
      <Float speed={1.8} rotationIntensity={0.5} floatIntensity={1}>
        <Portal position={[3, 0, 0]} color="#1a7fb7" />
      </Float>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.8}
      />

      <EffectComposer>
        <Bloom intensity={2} luminanceThreshold={0.2} luminanceSmoothing={0.9} />
        <ChromaticAberration offset={[0.001, 0.001]} />
      </EffectComposer>
    </>
  )
}

const Portal = ({ position, color }) => {
  const portalRef = useRef()
  const innerRef = useRef()

  useFrame((state) => {
    if (portalRef.current) {
      portalRef.current.rotation.y += 0.01
      portalRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
    if (innerRef.current) {
      innerRef.current.rotation.z += 0.02
      innerRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2) * 0.05)
    }
  })

  return (
    <group ref={portalRef} position={position}>
      {/* Outer Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.2, 0.08, 16, 50]} />
        <meshStandardMaterial
          color={color}
          metalness={1}
          roughness={0.2}
          emissive={color}
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Inner Portal */}
      <mesh ref={innerRef}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Portal Core */}
      <mesh>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Orbiting Particles */}
      {[...Array(8)].map((_, i) => {
        const angle = (i / 8) * Math.PI * 2
        const radius = 1.5
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle + Date.now() * 0.001) * radius,
              Math.sin(angle + Date.now() * 0.001) * radius,
              0
            ]}
          >
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshBasicMaterial color={color} />
          </mesh>
        )
      })}
    </group>
  )
}

export default ProjectsScene
