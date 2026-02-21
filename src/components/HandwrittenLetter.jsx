import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Heart, Home, Download } from 'lucide-react'
import html2canvas from 'html2canvas'
import YouTubeAudioPlayer from './YouTubeAudioPlayer'

export default function HandwrittenLetter({ message, recipientName, senderName, date, photo, youtubeLink, onReset }) {
  const [displayedText, setDisplayedText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDownloading, setIsDownloading] = useState(false)
  const letterRef = useRef(null)

  // Typing animation effect
  useEffect(() => {
    if (currentIndex < message.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + message[currentIndex])
        setCurrentIndex(prev => prev + 1)
      }, 50) // Adjust speed here (lower = faster)
      
      return () => clearTimeout(timeout)
    }
  }, [currentIndex, message])

  const formatDate = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  const handleDownload = async () => {
    if (!letterRef.current || isDownloading) return
    
    try {
      setIsDownloading(true)
      
      // Capture the letter element as canvas
      const canvas = await html2canvas(letterRef.current, {
        backgroundColor: '#ffffff',
        scale: 2, // Higher quality
        logging: false,
        useCORS: true, // Enable for external images
        allowTaint: true,
      })
      
      // Convert canvas to blob
      canvas.toBlob((blob) => {
        if (blob) {
          // Create download link
          const url = URL.createObjectURL(blob)
          const link = document.createElement('a')
          link.href = url
          link.download = `birthday-letter-${recipientName.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}.png`
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)
          URL.revokeObjectURL(url)
        }
      }, 'image/png')
    } catch (error) {
      console.error('Error downloading letter:', error)
      alert('Failed to download the letter. Please try again.')
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6">
      {/* YouTube Audio Player */}
      {youtubeLink && <YouTubeAudioPlayer youtubeLink={youtubeLink} />}
      
      <div className="w-full max-w-4xl">
        {/* Action Buttons */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-end gap-3 sm:gap-4 mb-6"
        >
          <motion.button
            onClick={onReset}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-5 sm:px-6 py-3 rounded-full bg-white/80 backdrop-blur-sm border-2 border-lavender-300 text-lavender-600 font-elegant shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            <Home className="w-4 h-4" />
            <span className="sm:inline">Back to Home</span>
          </motion.button>
          
          <motion.button
            onClick={handleDownload}
            disabled={isDownloading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-5 sm:px-6 py-3 rounded-full bg-gradient-to-r from-peach-400 to-lavender-400 text-white font-elegant shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isDownloading ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  <Download className="w-4 h-4" />
                </motion.div>
                Saving...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Save
              </>
            )}
          </motion.button>
        </motion.div>

        {/* Letter Container */}
        <motion.div
          ref={letterRef}
          initial={{ y: 50, opacity: 0, rotateX: 10 }}
          animate={{ y: 0, opacity: 1, rotateX: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="relative"
        >
          {/* Decorative corners */}
          <div className="absolute -top-2 sm:-top-4 -left-2 sm:-left-4 w-8 h-8 sm:w-12 sm:h-12 border-t-3 sm:border-t-4 border-l-3 sm:border-l-4 border-peach-300 rounded-tl-2xl sm:rounded-tl-3xl" />
          <div className="absolute -top-2 sm:-top-4 -right-2 sm:-right-4 w-8 h-8 sm:w-12 sm:h-12 border-t-3 sm:border-t-4 border-r-3 sm:border-r-4 border-lavender-300 rounded-tr-2xl sm:rounded-tr-3xl" />
          <div className="absolute -bottom-2 sm:-bottom-4 -left-2 sm:-left-4 w-8 h-8 sm:w-12 sm:h-12 border-b-3 sm:border-b-4 border-l-3 sm:border-l-4 border-lavender-300 rounded-bl-2xl sm:rounded-bl-3xl" />
          <div className="absolute -bottom-2 sm:-bottom-4 -right-2 sm:-right-4 w-8 h-8 sm:w-12 sm:h-12 border-b-3 sm:border-b-4 border-r-3 sm:border-r-4 border-peach-300 rounded-br-2xl sm:rounded-br-3xl" />

          {/* Main Letter */}
          <div className="bg-white/95 backdrop-blur-sm paper-texture rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 shadow-2xl border border-white/60 relative overflow-hidden">
            {/* Subtle shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-peach-50/30 to-lavender-50/30 pointer-events-none" />
            
            <div className="relative z-10">
              {/* Date */}
              {date && (
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-right mb-6"
                >
                  <p className="text-lavender-400 font-handwriting text-lg">
                    {formatDate(date)}
                  </p>
                </motion.div>
              )}

              {/* Greeting */}
              <motion.div
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mb-6 sm:mb-8"
              >
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-script text-transparent bg-clip-text bg-gradient-to-r from-peach-500 via-lavender-500 to-peach-400 pt-2 pb-2">
                  Dear {recipientName},
                </h2>
              </motion.div>

              {/* Photo */}
              {photo && (
                <motion.div
                  initial={{ scale: 0, rotate: -5 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
                  className="float-none sm:float-right mx-auto sm:ml-6 mb-6 w-40 sm:w-48"
                >
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-peach-300 to-lavender-300 rounded-2xl sm:rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
                    <img
                      src={photo}
                      alt="Memory"
                      className="relative w-40 h-40 sm:w-48 sm:h-48 object-cover rounded-2xl sm:rounded-3xl shadow-2xl border-4 sm:border-8 border-white/90 transform group-hover:scale-105 group-hover:rotate-2 transition-all duration-500 mx-auto"
                    />
                    <motion.div
                      className="absolute -top-2 -right-2"
                      animate={{ 
                        rotate: [0, 10, 0],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ 
                        repeat: Infinity,
                        duration: 2,
                        ease: 'easeInOut'
                      }}
                    >
                      <Heart className="w-6 h-6 sm:w-8 sm:h-8 fill-peach-400 text-peach-500" />
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {/* Message with typing animation */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mb-12"
              >
                <p className="text-lg sm:text-2xl md:text-3xl font-handwriting text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {displayedText}
                  {currentIndex < message.length && (
                    <motion.span
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ repeat: Infinity, duration: 0.8 }}
                      className="inline-block w-1 h-8 bg-lavender-400 ml-1"
                    />
                  )}
                </p>
              </motion.div>

              {/* Signature */}
              <motion.div
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: currentIndex >= message.length ? 0.5 : message.length * 0.05 + 1 }}
                className="mt-12"
              >
                <div className="flex flex-col items-end">
                  <p className="text-lavender-500 font-elegant text-xl mb-2">
                    With Love,
                  </p>
                  <p className="text-4xl font-script text-transparent bg-clip-text bg-gradient-to-r from-lavender-500 to-peach-400">
                    {senderName}
                  </p>
                  <motion.div
                    animate={{ 
                      rotate: [0, 5, 0, -5, 0],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ 
                      repeat: Infinity,
                      duration: 3,
                      ease: 'easeInOut'
                    }}
                    className="mt-4"
                  >
                    <Heart className="w-10 h-10 fill-peach-300 text-peach-400" />
                  </motion.div>
                </div>
              </motion.div>
            </div>

            {/* Decorative hearts in corners */}
            <motion.div
              className="hidden sm:block absolute top-6 sm:top-8 left-6 sm:left-8 opacity-20"
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 10, 0]
              }}
              transition={{ 
                repeat: Infinity,
                duration: 4,
                ease: 'easeInOut'
              }}
            >
              <Heart className="w-12 sm:w-16 h-12 sm:h-16 fill-peach-200 text-peach-300" />
            </motion.div>

            <motion.div
              className="hidden sm:block absolute bottom-6 sm:bottom-8 right-6 sm:right-8 opacity-20"
              animate={{ 
                y: [0, 10, 0],
                rotate: [0, -10, 0]
              }}
              transition={{ 
                repeat: Infinity,
                duration: 5,
                ease: 'easeInOut',
                delay: 1
              }}
            >
              <Heart className="w-14 sm:w-20 h-14 sm:h-20 fill-lavender-200 text-lavender-300" />
            </motion.div>
          </div>
        </motion.div>

        {/* Footer message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-center mt-8"
        >
          <p className="text-lavender-400 font-handwriting text-xl">
            A special message, crafted with love 💕
          </p>
        </motion.div>
      </div>
    </div>
  )
}
