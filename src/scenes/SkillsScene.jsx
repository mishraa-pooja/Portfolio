import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { OrbitControls, Float, Environment, MeshDistortMaterial } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

const SkillsScene = () => {
  const skills = [
    { name: 'JS', color: '#f7df1e', position: [-3, 2, 0] },
    { name: 'React', color: '#61dafb', position: [3, 2, 0] },
    { name: 'Python', color: '#3776ab', position: [-3, -2, 0] },
    { name: 'AWS', color: '#ff9900', position: [3, -2, 0] },
    { name: 'Docker', color: '#2496ed', position: [0, 0, 2] },
    { name: 'K8s', color: '#326ce5', position: [0, 0, -2] }
  ]

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#d4af37" />
      <spotLight position={[0, 15, 0]} angle={0.5} penumbra={1} intensity={2} color="#d4af37" />

      <Environment preset="city" />

      {/* Skill Emblems */}
      {skills.map((skill, i) => (
        <Float
          key={i}
          speed={2}
          rotationIntensity={1}
          floatIntensity={2}
        >
          <SkillEmblem skill={skill} />
        </Float>
      ))}

      {/* Center Glow */}
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial color="#d4af37" transparent opacity={0.2} />
      </mesh>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={1}
      />

      <EffectComposer>
        <Bloom intensity={1.5} luminanceThreshold={0.2} luminanceSmoothing={0.9} />
      </EffectComposer>
    </>
  )
}

const SkillEmblem = ({ skill }) => {
  const emblemRef = useRef()
  const glowRef = useRef()

  useFrame((state) => {
    if (emblemRef.current) {
      emblemRef.current.rotation.y += 0.01
      emblemRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.2
    }
    if (glowRef.current) {
      glowRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2) * 0.1)
    }
  })

  return (
    <group position={skill.position}>
      {/* Outer Glow */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshBasicMaterial
          color={skill.color}
          transparent
          opacity={0.1}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Main Emblem */}
      <mesh ref={emblemRef} castShadow>
        <dodecahedronGeometry args={[0.5, 0]} />
        <MeshDistortMaterial
          color={skill.color}
          metalness={0.8}
          roughness={0.2}
          emissive={skill.color}
          emissiveIntensity={0.5}
          distort={0.3}
          speed={2}
        />
      </mesh>

      {/* Inner Core */}
      <mesh>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshBasicMaterial color="#d4af37" />
      </mesh>

      {/* Rotating Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.6, 0.02, 16, 50]} />
        <meshStandardMaterial
          color={skill.color}
          emissive={skill.color}
          emissiveIntensity={0.5}
          metalness={1}
          roughness={0.2}
        />
      </mesh>
    </group>
  )
}

export default SkillsScene
