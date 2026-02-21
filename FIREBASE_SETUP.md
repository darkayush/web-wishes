# Firebase Setup Guide for Birthday Wishes App

This guide will walk you through setting up Firebase for your Birthday Wishes application so messages can be accessed from any device.

## 📋 Prerequisites

- A Google account
- Your project deployed on Vercel (already done ✓)

## 🔥 Step 1: Create a Firebase Project

1. **Go to Firebase Console**
   - Visit: https://console.firebase.google.com/
   - Click **"Add project"** or **"Create a project"**

2. **Name Your Project**
   - Enter a project name (e.g., "birthday-wishes-app")
   - Click **Continue**

3. **Google Analytics (Optional)**
   - You can disable Google Analytics for now
   - Click **"Create project"**
   - Wait for the project to be created (takes ~30 seconds)
   - Click **"Continue"** when done

## 🌐 Step 2: Register Your Web App

1. **Add a Web App**
   - On your project dashboard, click the **Web icon** `</>`
   - App nickname: "Birthday Wishes Web"
   - ✅ Check **"Also set up Firebase Hosting"** (optional)
   - Click **"Register app"**

2. **Copy Firebase Configuration**
   - You'll see a code snippet with `firebaseConfig`
   - **IMPORTANT:** Keep this page open, you'll need these values!

   Example (yours will be different):
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSyD...",
     authDomain: "birthday-wishes-app.firebaseapp.com",
     projectId: "birthday-wishes-app",
     storageBucket: "birthday-wishes-app.appspot.com",
     messagingSenderId: "123456789",
     appId: "1:123456789:web:abc123"
   };
   ```

## 📝 Step 3: Update Firebase Config in Your Code

1. **Open your project in VS Code**

2. **Edit the file:** `src/firebase/config.js`

3. **Replace the placeholder values** with your actual Firebase config:

   ```javascript
   // Replace YOUR_API_KEY, YOUR_PROJECT_ID, etc. with actual values
   const firebaseConfig = {
     apiKey: "YOUR_ACTUAL_API_KEY",           // ← Replace this
     authDomain: "YOUR_PROJECT_ID.firebaseapp.com",  // ← Replace this
     projectId: "YOUR_PROJECT_ID",            // ← Replace this
     storageBucket: "YOUR_PROJECT_ID.appspot.com",   // ← Replace this
     messagingSenderId: "YOUR_MESSAGING_SENDER_ID",  // ← Replace this
     appId: "YOUR_APP_ID"                     // ← Replace this
   }
   ```

4. **Save the file**

## 🗄️ Step 4: Create Firestore Database

1. **In Firebase Console, go to:**
   - Left sidebar → **"Build"** → **"Firestore Database"**

2. **Click "Create database"**

3. **Choose Production Mode**
   - Select **"Start in production mode"**
   - Click **"Next"**

4. **Choose Location**
   - Select a Cloud Firestore location closest to your users
   - Example: `us-central` (for USA) or `asia-south1` (for India)
   - Click **"Enable"**
   - Wait for database creation (~1 minute)

## 🔒 Step 5: Set Up Security Rules

1. **In Firestore Database, click the "Rules" tab**

2. **Replace the default rules with:**

   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       // Allow anyone to read and write birthday messages
       match /birthday_messages/{messageId} {
         allow read: if true;
         allow write: if request.resource.data.size() < 1048576; // Max 1MB per document
       }
     }
   }
   ```

3. **Click "Publish"**

   > **What these rules do:**
   > - Allow anyone to READ messages (so recipients can view them)
   > - Allow anyone to WRITE messages (so anyone can create birthday wishes)
   > - Limit document size to 1MB (prevents abuse)

## ⚙️ Step 6: Environment Variables for Vercel (Security Best Practice)

For better security, you can use environment variables instead of hardcoding Firebase config:

1. **In Vercel Dashboard:**
   - Go to your project
   - Settings → Environment Variables

2. **Add these variables:**
   ```
   VITE_FIREBASE_API_KEY = your-api-key
   VITE_FIREBASE_AUTH_DOMAIN = your-auth-domain
   VITE_FIREBASE_PROJECT_ID = your-project-id
   VITE_FIREBASE_STORAGE_BUCKET = your-storage-bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID = your-sender-id
   VITE_FIREBASE_APP_ID = your-app-id
   ```

3. **Update `src/firebase/config.js`:**

   ```javascript
   const firebaseConfig = {
     apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
     authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
     projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
     storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
     messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
     appId: import.meta.env.VITE_FIREBASE_APP_ID
   }
   ```

4. **For local development, create `.env` file:**
   ```bash
   VITE_FIREBASE_API_KEY=your-api-key
   VITE_FIREBASE_AUTH_DOMAIN=your-auth-domain
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-storage-bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
   VITE_FIREBASE_APP_ID=your-app-id
   ```

## 🚀 Step 7: Deploy to Vercel

1. **Commit your changes:**
   ```bash
   git add .
   git commit -m "Add Firebase backend"
   git push
   ```

2. **Vercel will automatically redeploy** (if connected to GitHub)

   OR manually deploy:
   ```bash
   vercel --prod
   ```

## ✅ Step 8: Test Your App

1. **Create a message** on your deployed site
2. **Copy the unique code**
3. **Open the site in a different browser** (or incognito mode)
4. **Enter the code** → Message should load! 🎉

## 📊 Step 9: Monitor Your Database (Optional)

1. **In Firebase Console → Firestore Database**
2. **Click "Data" tab**
3. You'll see the `birthday_messages` collection with all created messages
4. Each document ID is the unique 6-character code

## 🔧 Troubleshooting

### Error: "Permission denied"
- Check Firestore Security Rules (Step 5)
- Make sure rules are published

### Error: "Firebase not initialized"
- Check that `src/firebase/config.js` has valid credentials
- Verify Firebase config is correctly imported in App.jsx

### Messages not loading
- Check browser console for errors
- Verify Firestore database is created
- Check internet connection
- Verify the code is correct (case-sensitive, 6 characters)

### "Failed to create message" error
- Photo might be too large (max 1MB)
- Check internet connection
- Verify Firestore rules allow writes

## 📱 Cross-Device Testing Checklist

- [ ] Create message on Device A
- [ ] Copy the 6-character code
- [ ] Open site on Device B (different browser/phone)
- [ ] Enter code
- [ ] Message displays correctly with photo and music

## 🎯 What Changed?

**Before (localStorage):** Messages saved locally in browser → Only accessible on same device

**After (Firebase):** Messages saved in cloud database → Accessible from any device worldwide! 🌍

## 🔐 Security Notes

- The current rules allow public read/write (suitable for this app)
- For production, consider adding rate limiting
- Firebase automatically protects against injection attacks
- API key can be public (it's protected by domain restrictions in Firebase Console)

## 💡 Pro Tips

1. **Monitor usage:** Firebase has a free tier with generous limits
   - 50,000 reads/day
   - 20,000 writes/day
   - 1GB storage

2. **Set up backup:** Use Firebase's automated backups feature

3. **Add analytics:** Enable Firebase Analytics to track usage

---

## 🆘 Need Help?

- Firebase Documentation: https://firebase.google.com/docs/firestore
- Firebase Console: https://console.firebase.google.com/

**Your app is now powered by Firebase! 🎉**
Messages can be accessed from any device, anywhere in the world.
