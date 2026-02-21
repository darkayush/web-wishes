import { motion } from 'framer-motion'
import { Heart, Mail, Eye } from 'lucide-react'

export default function LandingPage({ onSelectMode }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        className="w-full max-w-2xl"
      >
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-block mb-4 sm:mb-6"
          >
            <Heart className="w-16 h-16 sm:w-20 sm:h-20 text-peach-400 fill-peach-300 animate-heartbeat" />
          </motion.div>
          <h1 className="p-2 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-script text-transparent bg-clip-text bg-gradient-to-r from-peach-400 via-lavender-400 to-peach-300 mb-3 sm:mb-4">
            Birthday Wishes
          </h1>
          <p className="text-lavender-400 font-elegant text-base sm:text-lg md:text-xl px-4">
            Create and share heartfelt messages securely
          </p>
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Create Message */}
          <motion.button
            onClick={() => onSelectMode('create')}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="glass paper-texture rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl border border-white/40 group transition-all duration-300 hover:shadow-peach-300/50"
          >
            <div className="flex flex-col items-center gap-3 sm:gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-peach-300 to-peach-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Mail className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <h2 className="text-xl sm:text-2xl font-elegant text-lavender-600">
                Create Message
              </h2>
              <p className="text-sm sm:text-base text-lavender-400 font-handwriting text-center">
                Craft a beautiful birthday wish and get a unique code to share
              </p>
            </div>
          </motion.button>

          {/* View Message */}
          <motion.button
            onClick={() => onSelectMode('view')}
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="glass paper-texture rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl border border-white/40 group transition-all duration-300 hover:shadow-lavender-300/50"
          >
            <div className="flex flex-col items-center gap-3 sm:gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-lavender-300 to-lavender-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Eye className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <h2 className="text-xl sm:text-2xl font-elegant text-lavender-600">
                View Message
              </h2>
              <p className="text-sm sm:text-base text-lavender-400 font-handwriting text-center">
                Enter a unique code to view a special birthday message
              </p>
            </div>
          </motion.button>
        </div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-6 sm:mt-8 text-lavender-400 font-handwriting text-base sm:text-lg px-4"
        >
          Private & Secure Messages 🔒💕
        </motion.p>
      </motion.div>
    </div>
  )
}
