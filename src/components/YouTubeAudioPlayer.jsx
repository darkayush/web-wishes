import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Volume2, VolumeX, Music } from 'lucide-react'

// Extract YouTube video ID from URL
const extractYouTubeId = (url) => {
  if (!url) return null
  
  // Handle various YouTube URL formats
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/v\/([a-zA-Z0-9_-]{11})/
  ]
  
  for (const pattern of patterns) {
    const match = url.match(pattern)
    if (match) return match[1]
  }
  
  return null
}

export default function YouTubeAudioPlayer({ youtubeLink }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)
  const [isReady, setIsReady] = useState(false)
  const playerRef = useRef(null)
  const iframeRef = useRef(null)

  const videoId = extractYouTubeId(youtubeLink)

  useEffect(() => {
    if (!videoId) return

    // Load YouTube IFrame API
    const tag = document.createElement('script')
    tag.src = 'https://www.youtube.com/iframe_api'
    const firstScriptTag = document.getElementsByTagName('script')[0]
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag)

    // Create player when API is ready
    window.onYouTubeIframeAPIReady = () => {
      playerRef.current = new window.YT.Player(iframeRef.current, {
        videoId: videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          playlist: videoId, // Required for looping
          showinfo: 0,
          modestbranding: 1,
          fs: 0,
        },
        events: {
          onReady: () => {
            setIsReady(true)
            playerRef.current.setVolume(30) // Set to 30% volume
          },
        },
      })
    }

    return () => {
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy()
      }
    }
  }, [videoId])

  const toggleMusic = () => {
    if (!playerRef.current || !isReady) return

    if (isPlaying) {
      playerRef.current.pauseVideo()
      setIsPlaying(false)
    } else {
      playerRef.current.playVideo()
      setIsPlaying(true)
    }
  }

  if (!videoId) return null

  return (
    <div className="fixed top-6 right-6 z-50">
      {/* Hidden YouTube Player */}
      <div className="hidden">
        <div ref={iframeRef} />
      </div>

      {/* Music Control Button */}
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
          disabled={!isReady}
          className={`relative w-14 h-14 rounded-full bg-gradient-to-br from-peach-300 to-lavender-300 shadow-lg hover:shadow-xl transition-shadow duration-300 flex items-center justify-center group ${
            !isReady ? 'opacity-50 cursor-not-allowed' : ''
          }`}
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
                  {isPlaying ? 'Music Playing ♪' : isReady ? 'Play Music' : 'Loading...'}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
