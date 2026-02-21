# Adding Background Music

To add background music to your birthday wishes website:

## Option 1: Use a royalty-free music file

1. Download a royalty-free music file from:
   - [Free Music Archive](https://freemusicarchive.org/)
   - [YouTube Audio Library](https://www.youtube.com/audiolibrary)
   - [Pixabay Music](https://pixabay.com/music/)
   - [Incompetech](https://incompetech.com/)

2. Create a `music` folder in the `public` directory:
   ```
   public/
   └── music/
       └── background.mp3
   ```

3. Update `src/components/MusicPlayer.jsx`:
   ```javascript
   useEffect(() => {
     audioRef.current = new Audio('/music/background.mp3')
     audioRef.current.loop = true // Loop the music
     audioRef.current.volume = 0.3 // Set volume (0.0 to 1.0)
   }, [])
   ```

4. Uncomment the play logic in the `toggleMusic` function:
   ```javascript
   const toggleMusic = () => {
     if (!audioRef.current) return

     if (isPlaying) {
       audioRef.current.pause()
     } else {
       audioRef.current.play().catch(err => {
         console.log('Audio playback failed:', err)
       })
     }
     setIsPlaying(!isPlaying)
   }
   ```

## Option 2: Use a streaming URL

If you have a music file hosted online:

```javascript
useEffect(() => {
  audioRef.current = new Audio('https://example.com/your-music.mp3')
  audioRef.current.loop = true
  audioRef.current.volume = 0.3
}, [])
```

## Recommended Music Genres

For a romantic birthday website, consider:
- Soft piano instrumentals
- Acoustic guitar melodies
- Classical music (e.g., "Clair de Lune")
- Gentle jazz
- Lo-fi beats

## Tips

- Keep the volume low (0.2 - 0.4) so it doesn't overpower
- Choose instrumental music to avoid distracting from the message
- Make sure the file size is reasonable (under 5MB)
- Always provide a toggle button (already implemented)
- Consider user experience - some users prefer no music

## Legal Notice

Always ensure you have the right to use the music:
- Use royalty-free music
- Check the license terms
- Give credit if required
- Don't use copyrighted music without permission
