# 💖 Birthday Wishes Website

A beautiful and emotionally engaging birthday wishes website built with React.js, featuring handwritten letter animations, floating particles, and a romantic design.

## ✨ Features

- 🎨 **Beautiful Design**: Warm pastel color palette with soft gradients (peach, lavender, cream)
- ✍️ **Handwriting Animation**: Realistic typing effect that simulates handwritten letters
- 💕 **Floating Particles**: Animated hearts and sparkles in the background
- 📸 **Photo Upload**: Add custom photos with smooth animations
- 🎵 **Background Music**: Optional music player (toggle on/off)
- 📅 **Date Display**: Show special birthday dates
- 💌 **Signature Section**: Personalized "With Love" signature
- 📱 **Responsive**: Works perfectly on mobile and desktop
- 🌟 **Smooth Animations**: Powered by Framer Motion with elegant transitions

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:5173`

## 🎨 Customization

### Adding Background Music

1. Add your music file (MP3, WAV, etc.) to the `public/music/` folder
2. Update the audio source in `src/components/MusicPlayer.jsx`:
   ```javascript
   audioRef.current = new Audio('/music/your-music-file.mp3')
   ```
3. Uncomment the play/pause logic in the `toggleMusic` function

### Changing Colors

Edit the color palette in `tailwind.config.js`:
```javascript
colors: {
  peach: { /* your colors */ },
  lavender: { /* your colors */ },
  cream: { /* your colors */ },
}
```

### Adjusting Animation Speed

- **Typing Speed**: Edit the timeout delay in `HandwrittenLetter.jsx` (line ~13)
- **Particle Speed**: Modify duration values in `BackgroundParticles.jsx`
- **Transitions**: Update Framer Motion transition objects throughout components

## 📁 Project Structure

```
birthday-wishes-website/
├── public/              # Static assets
├── src/
│   ├── components/
│   │   ├── InputForm.jsx           # Message input form
│   │   ├── HandwrittenLetter.jsx   # Letter display with animations
│   │   ├── BackgroundParticles.jsx # Floating hearts & sparkles
│   │   └── MusicPlayer.jsx         # Background music player
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # Application entry point
│   └── index.css        # Global styles & animations
├── index.html
├── package.json
├── tailwind.config.js   # Tailwind CSS configuration
└── vite.config.js       # Vite configuration
```

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Beautiful icon set
- **Google Fonts** - Dancing Script, Great Vibes, Playfair Display

## 🎯 Usage

1. **Enter Details**: Fill in the recipient's name, your message, date (optional), and upload a photo (optional)
2. **Create Magic**: Click the "Create Magic" button
3. **View Letter**: Watch your message appear with beautiful handwriting animation
4. **Share/Save**: Use the download button to save the letter (feature requires additional implementation)
5. **Create New**: Click "Create New" to make another birthday wish

## 💡 Tips

- Use heartfelt, personal messages for the best emotional impact
- Upload high-quality photos for better presentation
- The typing animation speed can be adjusted for longer messages
- All animations are optimized for smooth performance

## 🎨 Design Philosophy

The design focuses on:
- **Emotional Connection**: Warm colors and romantic typography
- **Natural Feel**: Handwriting fonts and organic animations
- **Gentle Interactions**: Soft shadows, rounded corners, and smooth transitions
- **Magical Experience**: Floating particles and glowing effects
- **Personal Touch**: Customizable photos and signatures

## 📦 Building for Production

```bash
npm run build
```

The build files will be in the `dist/` folder, ready for deployment.

## 🚀 Deployment

You can deploy this website to:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag & drop the `dist` folder
- **GitHub Pages**: Follow GitHub Pages documentation
- **Any static hosting service**

## 🎁 Additional Features You Can Add

- [ ] Download as PDF or image functionality (use html2canvas)
- [ ] Multiple theme options
- [ ] Save/load messages from localStorage
- [ ] Share via social media
- [ ] Multiple language support
- [ ] Email sending functionality
- [ ] More particle effects (confetti, stars, etc.)
- [ ] Custom font upload
- [ ] Multiple letter templates

## 📝 License

This project is open source and available under the MIT License.

## 💖 Made With Love

Created to help you express your heartfelt birthday wishes in the most beautiful way possible.

---

**Enjoy creating magical birthday memories! 🎂✨**
