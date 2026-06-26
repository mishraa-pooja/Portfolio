import { Stars } from '@react-three/drei'

/**
 * Single lightweight ambient background — keeps the medieval mood
 * without competing with portfolio content.
 */
const AmbientScene = () => (
  <>
    <ambientLight intensity={0.15} />
    <pointLight position={[5, 8, 5]} intensity={0.4} color="#d4af37" />
    <pointLight position={[-5, -3, -5]} intensity={0.2} color="#8B0000" />
    <Stars
      radius={80}
      depth={40}
      count={1200}
      factor={2}
      saturation={0}
      fade
      speed={0.3}
    />
  </>
)

export default AmbientScene
