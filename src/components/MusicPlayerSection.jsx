import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Music, Pause, Play } from 'lucide-react'
import { songs } from '../data/portfolioData'

const CARD_POSITION_STYLES = {
  active: {
    transform: 'translateX(0) scale(1) translateZ(0)',
    opacity: 1,
    zIndex: 3,
  },
  prev: {
    transform: 'translateX(-55%) scale(0.8) translateZ(-100px)',
    opacity: 0.5,
    zIndex: 2,
  },
  next: {
    transform: 'translateX(55%) scale(0.8) translateZ(-100px)',
    opacity: 0.5,
    zIndex: 2,
  },
  hidden: {
    transform: 'translateX(0) scale(0.7) translateZ(-200px)',
    opacity: 0,
    zIndex: 1,
    pointerEvents: 'none',
  },
}

function getCardPosition(index, currentIndex, totalSongs) {
  if (index === currentIndex) return 'active'
  if (index === (currentIndex - 1 + totalSongs) % totalSongs) return 'prev'
  if (index === (currentIndex + 1) % totalSongs) return 'next'
  return 'hidden'
}

function MusicPlayerSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [failedCoverIds, setFailedCoverIds] = useState({})
  const audioRef = useRef(null)

  const totalSongs = songs.length
  const currentSong = songs[currentIndex]

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || totalSongs === 0) return

    let isCancelled = false

    if (isPlaying) {
      const playPromise = audio.play()
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          if (!isCancelled && error.name !== 'AbortError') {
            setIsPlaying(false)
          }
        })
      }
    } else {
      audio.pause()
    }

    return () => {
      isCancelled = true
    }
  }, [currentIndex, isPlaying, totalSongs])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || totalSongs === 0) return

    const handleEnded = () => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSongs)
    }

    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('ended', handleEnded)
      audio.pause()
    }
  }, [totalSongs])

  if (totalSongs === 0) {
    return null
  }

  const handlePrevSong = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalSongs) % totalSongs)
  }

  const handleNextSong = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSongs)
  }

  const handleTogglePlay = () => {
    setIsPlaying((prev) => !prev)
  }

  const handleCoverError = (songId) => {
    setFailedCoverIds((prev) => (prev[songId] ? prev : { ...prev, [songId]: true }))
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      handlePrevSong()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      handleNextSong()
    }
  }

  return (
    <section
      id="music-player-section"
      aria-labelledby="music-heading"
      className="mx-auto max-w-5xl px-4 py-12 text-center md:py-16"
    >
      <h2
        id="music-heading"
        className="mb-8 text-3xl font-bold tracking-tight text-[#f9f9f9] sm:text-4xl"
      >
        Songs I like
      </h2>

      <div
        role="region"
        aria-label="Music player"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-slate-300/25 bg-[#1b073d]/75 px-4 py-8 shadow-lg backdrop-blur-[2px] sm:px-8"
      >
        <div
          className="relative mx-auto flex h-44 max-w-3xl items-center justify-center gap-2 sm:h-64 sm:gap-8"
          style={{ perspective: '1000px' }}
        >
          <button
            type="button"
            onClick={handlePrevSong}
            aria-label="Previous song"
            className="z-10 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-300/30 bg-[#1b073d]/85 text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc]"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>

          <div
            className="relative h-28 w-44 shrink-0 sm:h-[225px] sm:w-[400px]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {songs.map((song, index) => {
              const position = getCardPosition(index, currentIndex, totalSongs)
              const hasFailed = Boolean(failedCoverIds[song.id])

              return (
                <div
                  key={song.id}
                  aria-hidden={position !== 'active'}
                  style={CARD_POSITION_STYLES[position]}
                  className="absolute inset-0 overflow-hidden rounded-xl border border-slate-300/25 bg-[#270d54] shadow-[0_10px_30px_rgba(0,0,0,0.7)] transition-all duration-500 ease-out"
                >
                  {hasFailed ? (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-[#f9f9f9]">
                      <Music className="h-10 w-10 text-[#cb41c6]" aria-hidden="true" />
                      <span className="text-sm font-semibold">{song.title}</span>
                    </div>
                  ) : (
                    <img
                      src={song.cover}
                      alt={`${song.title} by ${song.artist} cover`}
                      onError={() => handleCoverError(song.id)}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
              )
            })}
          </div>

          <button
            type="button"
            onClick={handleNextSong}
            aria-label="Next song"
            className="z-10 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-300/30 bg-[#1b073d]/85 text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc]"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 flex flex-col items-center gap-4">
          <h3
            aria-live="polite"
            className="text-lg font-bold tracking-wider text-[#f9f9f9] uppercase sm:text-xl"
          >
            {currentSong.title} - {currentSong.artist}
          </h3>

          <button
            type="button"
            onClick={handleTogglePlay}
            aria-pressed={isPlaying}
            aria-label={
              isPlaying
                ? `Pause ${currentSong.title} by ${currentSong.artist}`
                : `Play ${currentSong.title} by ${currentSong.artist}`
            }
            className="inline-flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border-2 border-[#f9f9f9] text-[#f9f9f9] transition-all duration-300 hover:scale-110 hover:border-[#cb41c6] hover:bg-[#a21caf] hover:text-white"
          >
            {isPlaying ? (
              <Pause className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-6 w-6" aria-hidden="true" />
            )}
          </button>

          <p className="text-xs text-[#f9f9f9]/75">
            Tip: Focus the player and press Left or Right arrow keys to switch tracks.
          </p>
        </div>

        <audio ref={audioRef} src={currentSong.audio} preload="metadata" />
      </div>
    </section>
  )
}

export default MusicPlayerSection