import { motion } from 'framer-motion'

const AudioControls = ({ isPlaying, onToggle }) => {
  return (
    <motion.button
      onClick={onToggle}
      className="fixed bottom-8 right-8 z-40 btn-royal p-4 rounded-full"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
    >
      <motion.span
        className="text-2xl"
        animate={{
          scale: isPlaying ? [1, 1.2, 1] : 1
        }}
        transition={{
          duration: 1,
          repeat: isPlaying ? Infinity : 0
        }}
      >
        {isPlaying ? '🔊' : '🔇'}
      </motion.span>
    </motion.button>
  )
}

export default AudioControls
