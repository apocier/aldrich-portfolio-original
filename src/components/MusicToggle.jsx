import { useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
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
      <audio ref={audioRef} src={soundtrack} loop preload="none" />
      {error && (
        <p role="alert" className="max-w-64 rounded-xl border border-soft-pink/20 bg-[#101321]/95 px-3 py-2 text-xs text-white shadow-xl">
          {error}
        </p>
      )}
      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Pause background soundtrack' : 'Play background soundtrack'}
        aria-pressed={isPlaying}
        className={`flex h-12 w-12 items-center justify-center rounded-full border border-soft-pink/30 bg-[#101321]/90 text-soft-pink shadow-[0_8px_25px_rgba(0,0,0,0.45),0_0_15px_rgba(244,194,215,0.16)] backdrop-blur transition hover:scale-105 hover:border-soft-pink/60 ${
          isPlaying ? 'animate-pulse' : ''
        }`}
      >
        {isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
      </button>
    </div>
  )
}

export default MusicToggle
