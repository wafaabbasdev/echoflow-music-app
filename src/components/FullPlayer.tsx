import { motion, AnimatePresence } from 'framer-motion';
import {
  Play, Pause, SkipForward, SkipBack, Shuffle, Repeat, Repeat1,
  Heart, ListMusic, Mic2, ChevronDown, Volume2,
} from 'lucide-react';
import { usePlayer } from '@/context/PlayerContext';
import { formatDuration } from '@/data/music';

export function FullPlayer() {
  const {
    currentTrack, isPlaying, progress, volume, shuffle, repeat,
    togglePlay, next, prev, seek, setVolume, toggleShuffle, cycleRepeat,
    isFavorite, toggleFavorite, showFullPlayer, setShowFullPlayer,
    showQueue, setShowQueue, showLyrics, setShowLyrics,
  } = usePlayer();

  const currentLyricIndex = currentTrack
    ? Math.min(
        currentTrack.lyrics.length - 1,
        Math.floor((progress / currentTrack.duration) * currentTrack.lyrics.length)
      )
    : 0;

  return (
    <AnimatePresence>
      {showFullPlayer && currentTrack && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex flex-col bg-background"
        >
          {/* Blurred background */}
          <motion.div
            className="absolute inset-0"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img src={currentTrack.cover} alt="" className="h-full w-full object-cover opacity-30 blur-3xl" />
            <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
          </motion.div>

          {/* Content */}
          <div className="relative z-10 flex flex-1 flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-4 sm:p-6">
              <button
                onClick={() => setShowFullPlayer(false)}
                className="flex items-center gap-2 text-sm text-subtext hover:text-white"
              >
                <ChevronDown size={22} />
              </button>
              <p className="text-xs font-medium uppercase tracking-wider text-subtext">Now Playing</p>
              <button
                onClick={() => setShowQueue(!showQueue)}
                className={`rounded-full p-2 ${showQueue ? 'text-secondary' : 'text-subtext hover:text-white'}`}
              >
                <ListMusic size={20} />
              </button>
            </div>

            {/* Main */}
            <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 pb-6 lg:flex-row lg:items-stretch lg:gap-12">
              {/* Album art */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 100, damping: 18 }}
                className="relative flex shrink-0 items-center justify-center"
              >
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-accent opacity-40 blur-3xl" />
                <motion.div
                  animate={{ rotate: isPlaying ? 360 : 0 }}
                  transition={{ duration: 30, repeat: isPlaying ? Infinity : 0, ease: 'linear' }}
                  className="relative aspect-square w-64 overflow-hidden rounded-full border-2 border-white/10 shadow-glow sm:w-80 lg:w-96"
                >
                  <img src={currentTrack.cover} alt={currentTrack.title} className="h-full w-full object-cover" />
                </motion.div>
              </motion.div>

              {/* Right side: lyrics or info */}
              <div className="flex flex-1 flex-col justify-center lg:max-w-md">
                {showLyrics ? (
                  <div className="flex flex-col">
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-white">Lyrics</h3>
                      <button
                        onClick={() => setShowLyrics(false)}
                        className="text-xs text-subtext hover:text-white"
                      >
                        Hide
                      </button>
                    </div>
                    <div className="no-scrollbar max-h-[50vh] space-y-3 overflow-y-auto lg:max-h-[60vh]">
                      {currentTrack.lyrics.map((line, i) => (
                        <motion.p
                          key={i}
                          animate={{
                            opacity: i === currentLyricIndex ? 1 : 0.35,
                            scale: i === currentLyricIndex ? 1.02 : 1,
                            color: i === currentLyricIndex ? '#22D3EE' : '#94A3B8',
                          }}
                          className={`text-base font-medium sm:text-lg ${i === currentLyricIndex ? '' : ''}`}
                        >
                          {line}
                        </motion.p>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col">
                    <h1 className="text-3xl font-bold text-white sm:text-4xl">{currentTrack.title}</h1>
                    <p className="mt-2 text-lg text-subtext">{currentTrack.artist}</p>
                    <p className="mt-1 text-sm text-subtext">{currentTrack.album} • {currentTrack.year}</p>

                    <div className="mt-6 flex items-center gap-3">
                      <button
                        onClick={() => toggleFavorite(currentTrack.id)}
                        className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                          isFavorite(currentTrack.id)
                            ? 'bg-secondary/20 text-secondary'
                            : 'glass text-subtext hover:text-white'
                        }`}
                      >
                        <Heart size={16} className={isFavorite(currentTrack.id) ? 'fill-secondary' : ''} />
                        {isFavorite(currentTrack.id) ? 'In Favorites' : 'Add to Favorites'}
                      </button>
                      <button
                        onClick={() => setShowLyrics(true)}
                        className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium glass text-subtext hover:text-white"
                      >
                        <Mic2 size={16} />
                        Lyrics
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Controls */}
            <div className="px-6 pb-8 sm:pb-10">
              {/* Progress */}
              <div className="group relative mb-4 h-1.5">
                <div className="absolute inset-0 rounded-full bg-white/10" />
                <div
                  className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-primary via-accent to-secondary"
                  style={{ width: `${(progress / currentTrack.duration) * 100}%` }}
                />
                <input
                  type="range"
                  min={0}
                  max={currentTrack.duration}
                  value={progress}
                  onChange={(e) => seek(Number(e.target.value))}
                  className="absolute inset-0 w-full opacity-0"
                />
                <div
                  className="pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-glow opacity-0 transition-opacity group-hover:opacity-100"
                  style={{ left: `${(progress / currentTrack.duration) * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-subtext">
                <span>{formatDuration(progress)}</span>
                <span>{formatDuration(currentTrack.duration)}</span>
              </div>

              {/* Buttons */}
              <div className="mt-4 flex items-center justify-center gap-4 sm:gap-6">
                <button
                  onClick={toggleShuffle}
                  className={`rounded-full p-2.5 transition-colors ${shuffle ? 'text-secondary' : 'text-subtext hover:text-white'}`}
                >
                  <Shuffle size={20} />
                </button>
                <button onClick={prev} className="rounded-full p-2.5 text-white hover:scale-110 transition-transform">
                  <SkipBack size={26} className="fill-current" />
                </button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={togglePlay}
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white shadow-glow sm:h-18 sm:w-18"
                >
                  {isPlaying ? <Pause size={28} className="fill-white" /> : <Play size={28} className="ml-1 fill-white" />}
                </motion.button>
                <button onClick={next} className="rounded-full p-2.5 text-white hover:scale-110 transition-transform">
                  <SkipForward size={26} className="fill-current" />
                </button>
                <button
                  onClick={cycleRepeat}
                  className={`rounded-full p-2.5 transition-colors ${repeat !== 'off' ? 'text-secondary' : 'text-subtext hover:text-white'}`}
                >
                  {repeat === 'one' ? <Repeat1 size={20} /> : <Repeat size={20} />}
                </button>
              </div>

              {/* Volume */}
              <div className="mx-auto mt-6 flex max-w-xs items-center gap-3">
                <Volume2 size={18} className="text-subtext" />
                <div className="group relative h-1 flex-1">
                  <div className="absolute inset-0 rounded-full bg-white/10" />
                  <div className="absolute left-0 top-0 h-full rounded-full bg-secondary" style={{ width: `${volume * 100}%` }} />
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="absolute inset-0 w-full opacity-0"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
