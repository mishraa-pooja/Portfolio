// Animation configurations for GSAP
export const fadeInUp = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: 'easeOut' }
}

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 1 }
}

export const scaleIn = {
  initial: { scale: 0, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { duration: 0.6, ease: 'backOut' }
}

export const slideInLeft = {
  initial: { x: -100, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  transition: { duration: 0.8 }
}

export const slideInRight = {
  initial: { x: 100, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  transition: { duration: 0.8 }
}

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

// Color palette
export const colors = {
  gotBlack: '#0a0a0a',
  gotGold: '#d4af37',
  gotBronze: '#8B6914',
  gotRed: '#8B0000',
  gotBlue: '#1a2f4a',
  gotMist: '#2d3436'
}

// 3D Scene configurations
export const cameraSettings = {
  hero: { position: [0, 0, 5], fov: 75 },
  about: { position: [0, 0, 6], fov: 70 },
  skills: { position: [0, 0, 8], fov: 75 },
  experience: { position: [0, 0, 7], fov: 75 },
  projects: { position: [0, 0, 6], fov: 75 },
  contact: { position: [0, 2, 6], fov: 75 }
}

export default {
  fadeInUp,
  fadeIn,
  scaleIn,
  slideInLeft,
  slideInRight,
  staggerContainer,
  colors,
  cameraSettings
}
