import { collection, doc, setDoc, getDoc, query, where, getDocs } from 'firebase/firestore'
import { db } from './config'

const MESSAGES_COLLECTION = 'birthday_messages'

/**
 * Save a birthday message to Firestore
 * @param {string} code - Unique 6-character code
 * @param {object} messageData - Message data object
 * @returns {Promise<boolean>} - Success status
 */
export const saveMessage = async (code, messageData) => {
  try {
    const messageRef = doc(db, MESSAGES_COLLECTION, code)
    await setDoc(messageRef, {
      ...messageData,
      code: code,
      createdAt: new Date().toISOString(),
    })
    return true
  } catch (error) {
    console.error('Error saving message to Firebase:', error)
    throw error
  }
}

/**
 * Retrieve a birthday message from Firestore
 * @param {string} code - Unique 6-character code
 * @returns {Promise<object|null>} - Message data or null if not found
 */
export const getMessage = async (code) => {
  try {
    const messageRef = doc(db, MESSAGES_COLLECTION, code)
    const messageSnap = await getDoc(messageRef)
    
    if (messageSnap.exists()) {
      return messageSnap.data()
    } else {
      return null
    }
  } catch (error) {
    console.error('Error retrieving message from Firebase:', error)
    throw error
  }
}

/**
 * Check if a code already exists
 * @param {string} code - Code to check
 * @returns {Promise<boolean>} - True if code exists
 */
export const codeExists = async (code) => {
  try {
    const messageRef = doc(db, MESSAGES_COLLECTION, code)
    const messageSnap = await getDoc(messageRef)
    return messageSnap.exists()
  } catch (error) {
    console.error('Error checking code existence:', error)
    return false
  }
}
