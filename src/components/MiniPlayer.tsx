import { motion, AnimatePresence } from 'framer-motion';
import {
  Play, Pause, SkipForward, SkipBack, Shuffle, Repeat, Repeat1,
  Volume2, Volume1, VolumeX, Heart, ListMusic, Mic2, Maximize2, ChevronDown,
} from 'lucide-react';
import { useState } from 'react';
import { usePlayer } from '@/context/PlayerContext';
import { formatDuration } from '@/data/music';
import { FullPlayer } from './FullPlayer';
import { QueuePanel } from './QueuePanel';

export function MiniPlayer() {
  const {
    currentTrack, isPlaying, progress, volume, shuffle, repeat,
    togglePlay, next, prev, seek, setVolume, toggleShuffle, cycleRepeat,
    isFavorite, toggleFavorite, showFullPlayer, setShowFullPlayer,
    showQueue, setShowQueue, showLyrics, setShowLyrics,
  } = usePlayer();

  const [hoverProgress, setHoverProgress] = useState<number | null>(null);

  if (!currentTrack) return null;

  const pct = (progress / currentTrack.duration) * 100;

  return (
    <>
      <FullPlayer />
      <QueuePanel />

      <AnimatePresence>
        {currentTrack && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            className="fixed bottom-0 left-0 right-0 z-40 lg:left-64"
          >
            <div className="glass-strong m-2 rounded-2xl px-3 py-3 shadow-card sm:m-3 sm:px-4">
              {/* Progress bar (top) */}
              <div className="group relative -mt-1 mb-2 h-1.5">
                <div className="absolute inset-0 rounded-full bg-white/10" />
                <div
                  className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-primary via-accent to-secondary"
                  style={{ width: `${pct}%` }}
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
                  className="pointer-events-none absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-glow opacity-0 transition-opacity group-hover:opacity-100"
                  style={{ left: `${pct}%` }}
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                {/* Track info */}
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowFullPlayer(true)}
                    className="relative shrink-0"
                  >
                    <img
                      src={currentTrack.cover}
                      alt={currentTrack.title}
                      className={`h-12 w-12 rounded-lg object-cover sm:h-14 sm:w-14 ${isPlaying ? 'animate-pulseSoft' : ''}`}
                    />
                    <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/40 opacity-0 transition-opacity hover:opacity-100">
                      <Maximize2 size={16} className="text-white" />
                    </div>
                  </motion.button>
                  <div className="min-w-0">
                    <h4 className="truncate text-sm font-semibold text-white">{currentTrack.title}</h4>
                    <p className="truncate text-xs text-subtext">{currentTrack.artist}</p>
                  </div>
                  <button
                    onClick={() => toggleFavorite(currentTrack.id)}
                    className={`hidden shrink-0 sm:block ${isFavorite(currentTrack.id) ? 'text-secondary' : 'text-subtext hover:text-white'}`}
                  >
                    <Heart size={18} className={isFavorite(currentTrack.id) ? 'fill-secondary' : ''} />
                  </button>
                </div>

                {/* Controls */}
                <div className="flex items-center gap-1 sm:gap-2">
                  <button
                    onClick={toggleShuffle}
                    className={`hidden rounded-full p-2 transition-colors sm:block ${shuffle ? 'text-secondary' : 'text-subtext hover:text-white'}`}
                  >
                    <Shuffle size={16} />
                  </button>
                  <button onClick={prev} className="rounded-full p-2 text-subtext hover:text-white">
                    <SkipBack size={18} className="fill-current" />
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={togglePlay}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white shadow-glow sm:h-11 sm:w-11"
                  >
                    {isPlaying ? <Pause size={20} className="fill-white" /> : <Play size={20} className="ml-0.5 fill-white" />}
                  </motion.button>
                  <button onClick={next} className="rounded-full p-2 text-subtext hover:text-white">
                    <SkipForward size={18} className="fill-current" />
                  </button>
                  <button
                    onClick={cycleRepeat}
                    className={`hidden rounded-full p-2 transition-colors sm:block ${repeat !== 'off' ? 'text-secondary' : 'text-subtext hover:text-white'}`}
                  >
                    {repeat === 'one' ? <Repeat1 size={16} /> : <Repeat size={16} />}
                  </button>
                </div>

                {/* Right controls */}
                <div className="flex shrink-0 items-center gap-1 sm:gap-2">
                  <span className="hidden text-xs text-subtext md:block">
                    {formatDuration(progress)} / {formatDuration(currentTrack.duration)}
                  </span>
                  <button
                    onClick={() => setShowLyrics(!showLyrics)}
                    className={`hidden rounded-full p-2 transition-colors md:block ${showLyrics ? 'text-secondary' : 'text-subtext hover:text-white'}`}
                  >
                    <Mic2 size={16} />
                  </button>
                  <button
                    onClick={() => setShowQueue(!showQueue)}
                    className={`hidden rounded-full p-2 transition-colors md:block ${showQueue ? 'text-secondary' : 'text-subtext hover:text-white'}`}
                  >
                    <ListMusic size={16} />
                  </button>
                  <div className="hidden items-center gap-2 lg:flex">
                    <VolumeIcon volume={volume} />
                    <div className="group relative w-20">
                      <div className="h-1 rounded-full bg-white/10" />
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
                  <button
                    onClick={() => setShowFullPlayer(true)}
                    className="rounded-full p-2 text-subtext hover:text-white lg:hidden"
                  >
                    <Maximize2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function VolumeIcon({ volume }: { volume: number }) {
  if (volume === 0) return <VolumeX size={18} className="text-subtext" />;
  if (volume < 0.5) return <Volume1 size={18} className="text-subtext" />;
  return <Volume2 size={18} className="text-subtext" />;
}
