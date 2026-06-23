import { useState, useEffect, useRef } from 'react'

const useAudioManager = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    // Create audio context
    audioRef.current = new Audio('/audio/got-theme.mp3')
    audioRef.current.loop = true
    audioRef.current.volume = 0.3

    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  const toggleAudio = () => {
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(err => {
        console.log('Audio play failed:', err)
      })
    }
    setIsPlaying(!isPlaying)
  }

  return { isPlaying, toggleAudio }
}

export default useAudioManager
