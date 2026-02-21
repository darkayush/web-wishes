import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Calendar, Sparkles, Upload, ArrowLeft, Music } from 'lucide-react'

export default function InputForm({ onSubmit, onBack }) {
  const [recipientName, setRecipientName] = useState('')
  const [senderName, setSenderName] = useState('')
  const [message, setMessage] = useState('')
  const [date, setDate] = useState('')
  const [photo, setPhoto] = useState(null)
  const [youtubeLink, setYoutubeLink] = useState('')

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      // Check file size (max 2MB recommended)
      const maxSizeInMB = 2
      const fileSizeInMB = file.size / (1024 * 1024)
      
      if (fileSizeInMB > maxSizeInMB) {
        alert(`Photo is too large (${fileSizeInMB.toFixed(2)}MB).\n\nPlease use a photo smaller than ${maxSizeInMB}MB.\n\nTip: Compress your image online before uploading.`)
        e.target.value = '' // Clear the input
        return
      }
      
      // Check file type
      if (!file.type.startsWith('image/')) {
        alert('Please upload a valid image file (JPG, PNG, GIF, etc.)')
        e.target.value = ''
        return
      }
      
      const reader = new FileReader()
      reader.onloadend = () => {
        setPhoto(reader.result)
      }
      reader.onerror = () => {
        alert('Failed to read the image file. Please try again.')
        e.target.value = ''
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (recipientName && message && senderName) {
      try {
        onSubmit({ recipientName, senderName, message, date, photo, youtubeLink })
      } catch (error) {
        console.error('Error submitting form:', error)
        alert('An error occurred. Please try again.')
      }
    } else {
      alert('Please fill in all required fields: Recipient Name, Message, and Your Name')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        className="w-full max-w-2xl"
      >
        {/* Back Button */}
        {onBack && (
          <motion.button
            onClick={onBack}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            className="mb-6 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border-2 border-lavender-300 text-lavender-600 font-elegant shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </motion.button>
        )}

        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-block mb-4"
          >
            <Heart className="w-16 h-16 text-peach-400 fill-peach-300 animate-heartbeat" />
          </motion.div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-script text-transparent bg-clip-text bg-gradient-to-r from-peach-400 via-lavender-400 to-peach-300 mb-2 p-2">
            Birthday Wishes
          </h1>
          <p className="text-lavender-400 font-elegant text-base sm:text-lg px-4">
            Create a heartfelt message for someone special
          </p>
        </div>

        {/* Form Card */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="glass paper-texture rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl border border-white/40"
        >
          <div className="space-y-6">
            {/* Recipient Name */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <label className="flex items-center gap-2 text-lavender-600 font-elegant mb-2">
                <Sparkles className="w-4 h-4" />
                To (Recipient Name)
              </label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Enter their name..."
                className="w-full px-4 py-3 rounded-2xl bg-white/60 border-2 border-peach-200 focus:border-lavender-300 focus:ring-4 focus:ring-lavender-100 outline-none transition-all duration-300 font-handwriting text-lg placeholder:text-peach-300"
                required
              />
            </motion.div>

            {/* Date */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <label className="flex items-center gap-2 text-lavender-600 font-elegant mb-2">
                <Calendar className="w-4 h-4" />
                Date (Optional)
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-white/60 border-2 border-peach-200 focus:border-lavender-300 focus:ring-4 focus:ring-lavender-100 outline-none transition-all duration-300 font-handwriting text-lg"
              />
            </motion.div>

            {/* Message */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <label className="flex items-center gap-2 text-lavender-600 font-elegant mb-2">
                <Heart className="w-4 h-4 fill-peach-300 text-peach-400" />
                Your Birthday Message
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your heartfelt birthday wishes here..."
                rows={6}
                className="w-full px-4 py-3 rounded-2xl bg-white/60 border-2 border-peach-200 focus:border-lavender-300 focus:ring-4 focus:ring-lavender-100 outline-none transition-all duration-300 font-handwriting text-lg placeholder:text-peach-300 resize-none"
                required
              />
            </motion.div>

            {/* Photo Upload */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <label className="flex items-center gap-2 text-lavender-600 font-elegant mb-2">
                <Upload className="w-4 h-4" />
                Add a Photo (Optional)
              </label>
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                  id="photo-upload"
                />
                <label
                  htmlFor="photo-upload"
                  className="flex items-center justify-center gap-3 w-full px-4 py-3 rounded-2xl bg-gradient-to-r from-peach-100 to-lavender-100 border-2 border-dashed border-peach-300 hover:border-lavender-400 cursor-pointer transition-all duration-300 group"
                >
                  <Upload className="w-5 h-5 text-lavender-500 group-hover:scale-110 transition-transform" />
                  <span className="font-handwriting text-lavender-600">
                    {photo ? 'Photo uploaded ✓' : 'Click to upload a photo'}
                  </span>
                </label>
                <p className="mt-2 text-xs text-lavender-400 font-handwriting text-center">
                  Max size: 2MB • Formats: JPG, PNG, GIF
                </p>
                {photo && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="mt-4 flex justify-center"
                  >
                    <div className="relative">
                      <img
                        src={photo}
                        alt="Preview"
                        className="w-32 h-32 object-cover rounded-2xl shadow-lg border-4 border-white/80"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setPhoto(null)
                          document.getElementById('photo-upload').value = ''
                        }}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600 transition-colors shadow-lg"
                      >
                        ✕
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* YouTube Music Link */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.85 }}
            >
              <label className="flex items-center gap-2 text-lavender-600 font-elegant mb-2">
                <Music className="w-4 h-4" />
                Background Music (Optional)
              </label>
              <input
                type="url"
                value={youtubeLink}
                onChange={(e) => setYoutubeLink(e.target.value)}
                placeholder="Paste YouTube link (e.g., https://youtube.com/watch?v=...)"
                className="w-full px-4 py-3 rounded-2xl bg-white/60 border-2 border-peach-200 focus:border-lavender-300 focus:ring-4 focus:ring-lavender-100 outline-none transition-all duration-300 font-handwriting text-lg placeholder:text-peach-300"
              />
              {youtubeLink && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 text-sm text-green-500 font-handwriting flex items-center gap-1"
                >
                  <Music className="w-3 h-3" />
                  Music will play when viewing the message
                </motion.p>
              )}
            </motion.div>

            {/* Sender Name */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.95 }}
            >
              <label className="flex items-center gap-2 text-lavender-600 font-elegant mb-2">
                <Sparkles className="w-4 h-4" />
                From (Your Name)
              </label>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Your name..."
                className="w-full px-4 py-3 rounded-2xl bg-white/60 border-2 border-peach-200 focus:border-lavender-300 focus:ring-4 focus:ring-lavender-100 outline-none transition-all duration-300 font-handwriting text-lg placeholder:text-peach-300"
                required
              />
            </motion.div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.05 }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-peach-400 via-lavender-400 to-peach-400 text-white font-elegant text-xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              <span>Create Magic</span>
              <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </motion.button>
          </div>
        </motion.form>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-center mt-6 text-lavender-400 font-handwriting text-lg"
        >
          Made with love 💕
        </motion.p>
      </motion.div>
    </div>
  )
}
