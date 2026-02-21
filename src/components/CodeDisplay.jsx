import { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check, Share2, ArrowLeft } from 'lucide-react'

export default function CodeDisplay({ code, onCreateNew, onBack }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shareUrl = `${window.location.origin}?code=${code}`

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Birthday Wishes',
        text: `I have a special birthday message for you! Use code: ${code}`,
        url: shareUrl,
      })
    } else {
      navigator.clipboard.writeText(`I have a special birthday message for you! Use code: ${code} at ${shareUrl}`)
      alert('Link copied to clipboard!')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl"
      >
        {/* Main Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass paper-texture rounded-3xl p-8 sm:p-12 shadow-2xl backdrop-blur-xl border border-white/40 text-center"
        >
          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
            className="mb-6"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-green-300 to-green-400 shadow-lg">
              <Check className="w-10 h-10 text-white" />
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-2xl sm:text-3xl md:text-4xl font-script text-transparent bg-clip-text bg-gradient-to-r from-peach-500 via-lavender-500 to-peach-400 mb-4 pt-1 pb-1 px-2"
          >
            Message Created Successfully!
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lavender-500 font-elegant text-base sm:text-lg mb-6 sm:mb-8 px-4"
          >
            Share this unique code with the recipient
          </motion.p>

          {/* Code Display */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.6, type: 'spring', stiffness: 200 }}
            className="mb-8"
          >
            <div className="inline-block p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-peach-100 to-lavender-100 border-3 sm:border-4 border-white/60 shadow-xl">
              <p className="text-xs sm:text-sm font-elegant text-lavender-500 mb-2">Unique Code:</p>
              <p className="text-3xl sm:text-5xl md:text-6xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-peach-500 to-lavender-500 tracking-wider">
                {code}
              </p>
            </div>
          </motion.div>

          {/* Copy Button */}
          <motion.button
            onClick={handleCopy}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-peach-400 to-lavender-400 text-white font-elegant text-lg shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 mx-auto mb-4"
          >
            {copied ? (
              <>
                <Check className="w-5 h-5" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-5 h-5" />
                <span>Copy Code</span>
              </>
            )}
          </motion.button>

          {/* Share Button */}
          <motion.button
            onClick={handleShare}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/80 border-2 border-lavender-300 text-lavender-600 font-elegant text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 mx-auto mb-8"
          >
            <Share2 className="w-5 h-5" />
            <span>Share Message</span>
          </motion.button>

          {/* Info Box */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="p-4 rounded-2xl bg-peach-50/50 border border-peach-200 mb-6"
          >
            <p className="text-sm text-peach-600 font-handwriting">
              💡 The recipient can view this message by entering the code on the homepage
            </p>
          </motion.div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              onClick={onBack}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 rounded-full bg-white/80 backdrop-blur-sm border-2 border-lavender-300 text-lavender-600 font-elegant shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </motion.button>

            <motion.button
              onClick={onCreateNew}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-peach-400 to-lavender-400 text-white font-elegant shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Create Another Message
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
