import { useEffect, useRef } from 'react'

const ParticleSystem = ({ type = 'embers' }) => {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return

    const particleCount = type === 'embers' ? 12 : 25
    const particles = []

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div')
      
      if (type === 'embers') {
        particle.className = 'ember-particle'
        particle.style.left = `${Math.random() * 100}%`
        particle.style.animationDelay = `${Math.random() * 8}s`
        particle.style.animationDuration = `${6 + Math.random() * 4}s`
      } else if (type === 'snow') {
        particle.className = 'snow-particle'
        particle.style.width = `${2 + Math.random() * 4}px`
        particle.style.height = particle.style.width
        particle.style.left = `${Math.random() * 100}%`
        particle.style.animationDelay = `${Math.random() * 10}s`
        particle.style.animationDuration = `${10 + Math.random() * 10}s`
      }
      
      particles.push(particle)
      containerRef.current.appendChild(particle)
    }

    return () => {
      particles.forEach(p => p.remove())
    }
  }, [type])

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-5 overflow-hidden"
      style={{ opacity: type === 'snow' ? 0.2 : 0.25 }}
    />
  )
}

export default ParticleSystem
