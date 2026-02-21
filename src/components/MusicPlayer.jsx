import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Volume2, VolumeX, Music } from 'lucide-react'

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)
  const audioRef = useRef(null)

  // Note: You'll need to add your own music file to the public folder
  // For now, this creates a placeholder audio element
  useEffect(() => {
    // Create a silent audio context for demonstration
    // Replace with actual music file: audioRef.current = new Audio('/music/background.mp3')
    audioRef.current = new Audio()
  }, [])

  const toggleMusic = () => {
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.pause()
    } else {
      // In a real implementation, this would play the audio
      // audioRef.current.play().catch(err => console.log('Audio playback failed:', err))
    }
    setIsPlaying(!isPlaying)
  }

  return (
    <div className="fixed top-6 right-6 z-50">
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
        onHoverStart={() => setShowTooltip(true)}
        onHoverEnd={() => setShowTooltip(false)}
      >
        <motion.button
          onClick={toggleMusic}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-14 h-14 rounded-full bg-gradient-to-br from-peach-300 to-lavender-300 shadow-lg hover:shadow-xl transition-shadow duration-300 flex items-center justify-center group"
        >
          {/* Pulsing ring when playing */}
          {isPlaying && (
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-br from-peach-400 to-lavender-400"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          )}

          {/* Icon */}
          <div className="relative z-10">
            {isPlaying ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
              >
                <Volume2 className="w-6 h-6 text-white" />
              </motion.div>
            ) : (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
              >
                <VolumeX className="w-6 h-6 text-white" />
              </motion.div>
            )}
          </div>

          {/* Animated music notes when playing */}
          {isPlaying && (
            <>
              <motion.div
                className="absolute -top-2 -right-2"
                animate={{
                  y: [-5, -15, -5],
                  x: [0, 5, 0],
                  rotate: [0, 10, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <Music className="w-4 h-4 text-peach-400" />
              </motion.div>
              <motion.div
                className="absolute -top-1 -right-4"
                animate={{
                  y: [-5, -12, -5],
                  x: [0, 3, 0],
                  rotate: [0, -10, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.5,
                }}
              >
                <Music className="w-3 h-3 text-lavender-400" />
              </motion.div>
            </>
          )}
        </motion.button>

        {/* Tooltip */}
        <AnimatePresence>
          {showTooltip && (
            <motion.div
              initial={{ opacity: 0, y: 10, x: 20 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              exit={{ opacity: 0, y: 10, x: 20 }}
              className="absolute top-1/2 -translate-y-1/2 right-full mr-3 whitespace-nowrap"
            >
              <div className="px-4 py-2 rounded-full bg-white/90 backdrop-blur-sm shadow-lg border border-lavender-200">
                <p className="text-sm font-handwriting text-lavender-600">
                  {isPlaying ? 'Music On ♪' : 'Music Off'}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Note to add music */}
      {!isPlaying && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2 }}
          className="mt-2 text-xs text-center"
        >
          <p className="text-lavender-400 font-handwriting bg-white/60 px-2 py-1 rounded-full text-[10px]">
            Add music file
          </p>
        </motion.div>
      )}
    </div>
  )
}
