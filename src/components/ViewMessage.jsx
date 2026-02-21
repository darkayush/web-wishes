import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Lock, Heart } from 'lucide-react'
import { getMessage } from '../firebase/messageService'

export default function ViewMessage({ onBack, onViewMessage }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [isOpening, setIsOpening] = useState(false)
  const [shake, setShake] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!code.trim()) {
      setError('Please enter a code')
      triggerShake()
      return
    }

    const cleanCode = code.trim().toUpperCase()
    setIsOpening(true)
    
    try {
      // Fetch message from Firebase
      const messageData = await getMessage(cleanCode)

      if (messageData) {
        setError('')
        // Delay to show opening animation
        setTimeout(() => {
          onViewMessage(messageData)
        }, 2800)
      } else {
        setError("Invalid code. The seal won't break!")
        setCode('')
        setIsOpening(false)
        triggerShake()
      }
    } catch (error) {
      console.error('Error fetching message:', error)
      setError('Error loading message. Please check your connection.')
      setCode('')
      setIsOpening(false)
      triggerShake()
    }
  }

  const triggerShake = () => {
    setShake(true)
    setTimeout(() => setShake(false), 500)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6">
      {/* Back Button */}
      <motion.button
        onClick={onBack}
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        whileHover={{ scale: 1.05, x: -5 }}
        whileTap={{ scale: 0.95 }}
        className="self-start mb-6 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border-2 border-lavender-300 text-lavender-600 font-elegant shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </motion.button>

      {/* Envelope wrapper */}
      <motion.div
        animate={shake ? {
          x: [0, -10, 10, -10, 10, 0],
          rotate: [0, -2, 2, -2, 2, 0],
        } : {}}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-2xl"
        style={{ perspective: '1200px' }}
      >
        {/* ── ENVELOPE BODY ── */}
        <div
          className="relative bg-gradient-to-br from-cream-100 to-peach-100 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden"
          style={{ height: 'clamp(400px, 70vh, 520px)' }}
        >
          {/* Paper texture */}
          <div className="absolute inset-0 opacity-20 paper-texture" />

          {/* ── TOP FLAP (opens upward) ── */}
          <motion.div
            className="absolute inset-x-0 top-0 origin-top"
            style={{
              height: 'clamp(200px, 40vh, 260px)',
              transformStyle: 'preserve-3d',
              zIndex: 30,
            }}
            animate={isOpening ? { rotateX: -180 } : { rotateX: 0 }}
            transition={{ duration: 1.6, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
          >
            {/* Front face of flap — gradient background */}
            <div
              className="absolute inset-0 bg-gradient-to-br from-peach-200 to-lavender-200"
              style={{
                clipPath: 'polygon(0 0, 50% 88%, 100% 0)',
                backfaceVisibility: 'hidden',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/10" />
            </div>

            {/* Title text on the flap — layered above gradient, clipped to same triangle */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-start pt-10 pointer-events-none"
              style={{
                clipPath: 'polygon(0 0, 50% 88%, 100% 0)',
                backfaceVisibility: 'hidden',
              }}
            >
              <motion.h2
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-2xl sm:text-3xl md:text-4xl font-script text-transparent bg-clip-text bg-gradient-to-r from-lavender-500 to-peach-400 mb-2 p-1"
              >
                Sealed with Love
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-lavender-500 font-elegant text-sm sm:text-md px-2"
              >
                Enter the secret code to break the seal
              </motion.p>
            </div>

            {/* Back face of flap (seen when it flips open) */}
            <div
              className="absolute inset-0 bg-gradient-to-br from-peach-100 to-cream-100"
              style={{
                clipPath: 'polygon(0 0, 50% 88%, 100% 0)',
                backfaceVisibility: 'hidden',
                transform: 'rotateX(180deg)',
              }}
            />
          </motion.div>

          {/* ── WAX SEAL ── sits at bottom point of flap (vertically centered on the seam) */}
          <AnimatePresence>
            {!isOpening && (
              <motion.div
                initial={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, rotate: 180, opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute z-40"
                style={{
                  /* top ~88% of the 260px flap height = ~229px from top */
                  top: 'clamp(160px, 35vh, 185px)',
                  left: '44%',
                  transform: 'translateX(-50%)',
                }}
              >
                <div className="relative">
                  {/* Glow */}
                  <motion.div
                    animate={{ opacity: [0.4, 0.75, 0.4], scale: [1, 1.15, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute inset-0 bg-red-400 rounded-full blur-xl"
                  />
                  {/* Seal */}
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-red-500 to-red-800 shadow-2xl flex items-center justify-center border-4 border-red-900/30">
                    <Lock className="w-7 h-7 sm:w-9 sm:h-9 text-red-100" />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── LETTER sliding up out of envelope ── */}
          <motion.div
            className="absolute inset-x-4 sm:inset-x-6 bg-white/95 rounded-xl sm:rounded-2xl shadow-xl z-20 flex flex-col items-center justify-center px-4 sm:px-6 py-4 sm:py-5"
            style={{ top: 'clamp(220px, 45vh, 268px)', bottom: '12px' }}
            animate={isOpening ? { y: -150, opacity: 1 } : { y: 0, opacity: 1 }}
            transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1], delay: 1.0 }}
          >

            {/* Code Input Form */}
            <form onSubmit={handleSubmit} className="w-full space-y-3">
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <div className="relative">
                  <input
                    type="text"
                    value={code}
                    onChange={(e) => {
                      setCode(e.target.value.toUpperCase())
                      setError('')
                    }}
                    placeholder="ENTER CODE"
                    disabled={isOpening}
                    className="w-full px-3 sm:px-4 py-3 sm:py-2.5 rounded-xl bg-white border-3 sm:border-4 border-lavender-300 focus:border-peach-400 focus:ring-4 focus:ring-peach-100 outline-none transition-all duration-300 font-mono text-xl sm:text-2xl text-center tracking-widest placeholder:text-lavender-300 placeholder:text-sm sm:placeholder:text-base shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                    maxLength={6}
                    required
                  />
                  <div className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <Lock className="w-4 h-4 text-lavender-400" />
                  </div>
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="mt-2 text-center"
                    >
                      <p className="text-red-500 font-handwriting text-sm bg-red-50 py-1.5 px-4 rounded-full border-2 border-red-200">
                        {error}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              <motion.button
                type="submit"
                disabled={isOpening}
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
                whileHover={!isOpening ? { scale: 1.04, y: -2 } : {}}
                whileTap={!isOpening ? { scale: 0.96 } : {}}
                className="w-full py-3.5 sm:py-3 rounded-xl bg-gradient-to-r from-peach-500 via-lavender-500 to-peach-500 text-white font-elegant text-base sm:text-lg shadow-xl hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 sm:gap-3"
              >
                {isOpening ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      <Lock className="w-4 h-4 sm:w-5 sm:h-5" />
                    </motion.div>
                    <span>Breaking the Seal…</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>Unlock Message</span>
                  </>
                )}
              </motion.button>
            </form>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="mt-3 text-xs text-lavender-400 font-handwriting text-center"
            >
              💡 The magic code is 6 characters long
            </motion.p>
          </motion.div>

          {/* Decorative hearts */}
          <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 opacity-15 pointer-events-none">
            <Heart className="w-10 h-10 sm:w-14 sm:h-14 fill-peach-200 text-peach-300" />
          </div>
          <div className="absolute bottom-12 sm:bottom-16 right-4 sm:right-6 opacity-15 pointer-events-none">
            <Heart className="w-8 h-8 sm:w-10 sm:h-10 fill-lavender-200 text-lavender-300" />
          </div>
        </div>

        {/* ── OPENING PARTICLES ── */}
        {isOpening && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
            {Array.from({ length: 20 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ x: '50%', y: '45%', scale: 0, opacity: 1 }}
                animate={{
                  x: `${50 + (Math.random() - 0.5) * 120}%`,
                  y: `${45 + (Math.random() - 0.5) * 120}%`,
                  scale: [0, 1.2, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 1.6,
                  delay: Math.random() * 0.6 + 0.3,
                  ease: 'easeOut',
                }}
                className="absolute"
              >
                <Heart className="w-10 h-10 fill-peach-300 text-peach-400" />
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  )
}