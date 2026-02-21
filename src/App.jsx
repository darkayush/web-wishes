import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import LandingPage from './components/LandingPage'
import InputForm from './components/InputForm'
import HandwrittenLetter from './components/HandwrittenLetter'
import ViewMessage from './components/ViewMessage'
import CodeDisplay from './components/CodeDisplay'
import BackgroundParticles from './components/BackgroundParticles'
import MusicPlayer from './components/MusicPlayer'
import { saveMessage, codeExists } from './firebase/messageService'

// Generate a unique 6-character code
const generateUniqueCode = () => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let code = ''
  for (let i = 0; i < 6; i++) {
    code += characters.charAt(Math.floor(Math.random() * characters.length))
  }
  return code
}

// Check if localStorage is available
const isLocalStorageAvailable = () => {
  try {
    const test = '__localStorage_test__'
    localStorage.setItem(test, test)
    localStorage.removeItem(test)
    return true
  } catch (e) {
    return false
  }
}

function App() {
  const [currentView, setCurrentView] = useState('landing') // landing, create, view, showLetter, showCode
  const [messageData, setMessageData] = useState(null)
  const [generatedCode, setGeneratedCode] = useState('')

  // Check URL for code parameter
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const code = params.get('code')
    if (code) {
      setCurrentView('view')
    }
  }, [])

  const handleSelectMode = (mode) => {
    setCurrentView(mode)
  }

  const handleCreateMessage = async (data) => {
    try {
      // Generate unique code
      let code = generateUniqueCode()
      
      // Ensure code is unique by checking Firebase
      let attempts = 0
      while (await codeExists(code) && attempts < 10) {
        code = generateUniqueCode()
        attempts++
      }

      if (attempts >= 10) {
        alert('Unable to generate a unique code. Please try again.')
        return
      }

      // Prepare message data
      const messageToSave = {
        recipientName: data.recipientName,
        senderName: data.senderName,
        message: data.message,
        date: data.date,
        photo: data.photo,
        youtubeLink: data.youtubeLink,
      }

      // Check message size (Firebase has limit)
      const messageString = JSON.stringify(messageToSave)
      const messageSizeInMB = new Blob([messageString]).size / (1024 * 1024)
      if (messageSizeInMB > 1) {
        alert('Message is too large to save.\n\nFirebase limit: 1MB per document\n\nTips:\n- Use a smaller photo (recommended: < 500KB)\n- Compress your image before uploading')
        return
      }

      // Save to Firebase
      await saveMessage(code, messageToSave)
      
      setGeneratedCode(code)
      setMessageData(messageToSave)
      setCurrentView('showCode')
    } catch (error) {
      console.error('Error creating message:', error)
      
      // Provide specific error messages
      if (error.code === 'permission-denied') {
        alert('Permission denied. Please check Firebase security rules.\n\nMake sure Firestore is properly configured.')
      } else if (error.message.includes('network')) {
        alert('Network error. Please check your internet connection and try again.')
      } else {
        alert('Failed to create message.\n\nError: ' + error.message + '\n\nPlease try:\n- Using a smaller photo\n- Checking your internet connection\n- Refreshing the page')
      }
    }
  }

  const handleViewMessage = (data) => {
    setMessageData(data)
    setCurrentView('showLetter')
  }

  const handleBackToHome = () => {
    setCurrentView('landing')
    setMessageData(null)
    setGeneratedCode('')
  }

  const handleCreateNew = () => {
    setMessageData(null)
    setGeneratedCode('')
    setCurrentView('create')
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-peach-50 via-lavender-50 to-cream-50">
      {/* Background Particles */}
      <BackgroundParticles />
      
      {/* Music Player - only show when not viewing a letter with YouTube link */}
      {!(currentView === 'showLetter' && messageData?.youtubeLink) && <MusicPlayer />}
      
      {/* Main Content */}
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {currentView === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
            >
              <LandingPage onSelectMode={handleSelectMode} />
            </motion.div>
          )}

          {currentView === 'create' && (
            <motion.div
              key="create"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
            >
              <InputForm onSubmit={handleCreateMessage} onBack={handleBackToHome} />
            </motion.div>
          )}

          {currentView === 'view' && (
            <motion.div
              key="view"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
            >
              <ViewMessage onBack={handleBackToHome} onViewMessage={handleViewMessage} />
            </motion.div>
          )}

          {currentView === 'showCode' && (
            <motion.div
              key="showCode"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
            >
              <CodeDisplay 
                code={generatedCode} 
                onCreateNew={handleCreateNew}
                onBack={handleBackToHome}
              />
            </motion.div>
          )}

          {currentView === 'showLetter' && messageData && (
            <motion.div
              key="showLetter"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            >
              <HandwrittenLetter
                message={messageData.message}
                recipientName={messageData.recipientName}
                senderName={messageData.senderName}
                date={messageData.date}
                photo={messageData.photo}
                youtubeLink={messageData.youtubeLink}
                onReset={handleBackToHome}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default App
