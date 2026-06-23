import { useEffect, useState } from 'react'

const useScrollSection = () => {
  const [currentSection, setCurrentSection] = useState(0)
  const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'contact']

  useEffect(() => {
    const handleWheel = (e) => {
      if (e.deltaY > 0) {
        // Scroll down
        setCurrentSection(prev => Math.min(prev + 1, sections.length - 1))
      } else {
        // Scroll up
        setCurrentSection(prev => Math.max(prev - 1, 0))
      }
    }

    let timeout
    const throttledWheel = (e) => {
      if (!timeout) {
        timeout = setTimeout(() => {
          handleWheel(e)
          timeout = null
        }, 1000)
      }
    }

    window.addEventListener('wheel', throttledWheel)
    return () => window.removeEventListener('wheel', throttledWheel)
  }, [])

  return { currentSection: sections[currentSection], setCurrentSection }
}

export default useScrollSection
