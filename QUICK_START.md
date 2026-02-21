# 🚀 Quick Start: Firebase Setup

## What You Need to Do Next

### 1️⃣ Create Firebase Project (5 minutes)

1. Go to: https://console.firebase.google.com/
2. Click **"Add project"**
3. Name it: `birthday-wishes-app` (or any name)
4. Disable Google Analytics (optional)
5. Click **"Create project"**

### 2️⃣ Set Up Firestore Database (3 minutes)

1. In Firebase Console → **Firestore Database**
2. Click **"Create database"**
3. Choose **"Start in production mode"**
4. Select location (e.g., `us-central`)
5. Click **"Enable"**

### 3️⃣ Configure Security Rules (2 minutes)

1. Go to **Firestore Database** → **Rules** tab
2. Copy-paste this:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /birthday_messages/{messageId} {
      allow read: if true;
      allow write: if request.resource.data.size() < 1048576;
    }
  }
}
```

3. Click **"Publish"**

### 4️⃣ Get Firebase Config (2 minutes)

1. In Firebase Console → Project Settings (⚙️ icon)
2. Scroll to **"Your apps"** section
3. Click **Web icon** `</>` (if no app exists)
4. Copy the `firebaseConfig` object

### 5️⃣ Update Your Code (1 minute)

Edit `src/firebase/config.js` and replace:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",              // ← Paste your actual values
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
}
```

### 6️⃣ Deploy (1 minute)

```bash
git add .
git commit -m "Configure Firebase"
git push
```

Vercel will auto-deploy! Or run: `vercel --prod`

### ✅ Test It!

1. Create a message on your site
2. Get the 6-character code
3. **Open in different browser/phone**
4. Enter the code → It works! 🎉

---

## 📚 Need Detailed Instructions?

See **FIREBASE_SETUP.md** for complete step-by-step guide with screenshots and troubleshooting.

---

**Total Time: ~15 minutes** ⏱️

Messages will now work across ALL devices! 🌍
