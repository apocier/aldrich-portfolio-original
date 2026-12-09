import { useRef, useState } from 'react'
import soundtrack from '../assets/columbina.mp3'

function MusicToggle() {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [error, setError] = useState('')

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (!audio.paused) {
      audio.pause()
      setIsPlaying(false)
      setError('')
      return
    }

    audio.volume = 0.4
    try {
      await audio.play()
      setIsPlaying(true)
      setError('')
    } catch {
      setError('The soundtrack could not be played. Try again after interacting with the page.')
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2">
      <audio ref={audioRef} src={soundtrack} loop preload="auto" />
      {error && (
        <p role="alert" className="audio-error">
          {error}
        </p>
      )}
      <button
        id="music-toggle"
        className={`floating-music-btn ${isPlaying ? 'playing' : ''}`}
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Mute music' : 'Unmute music'}
        aria-pressed={isPlaying}
      >
        {isPlaying ? '🔊' : '🔇'}
      </button>
    </div>
  )
}

export default MusicToggle
