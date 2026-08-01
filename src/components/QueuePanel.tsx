import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Trash2 } from 'lucide-react';
import { usePlayer } from '@/context/PlayerContext';
import { formatDuration } from '@/data/music';

export function QueuePanel() {
  const {
    queue, queueIndex, currentTrack, isPlaying,
    playQueueFromIndex, removeFromQueue, showQueue, setShowQueue,
  } = usePlayer();

  return (
    <AnimatePresence>
      {showQueue && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowQueue(false)}
            className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: 400 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed right-0 top-0 z-[85] h-full w-full max-w-sm"
          >
            <div className="glass-strong h-full overflow-y-auto p-4 no-scrollbar">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-lg font-bold text-white">Up Next</h2>
                <button onClick={() => setShowQueue(false)} className="text-subtext hover:text-white">
                  <X size={20} />
                </button>
              </div>

              {currentTrack && (
                <div className="mb-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-subtext">Now Playing</p>
                  <div className="flex items-center gap-3 rounded-xl bg-secondary/10 p-2">
                    <img src={currentTrack.cover} alt="" className="h-12 w-12 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                      <h4 className="truncate text-sm font-semibold text-secondary">{currentTrack.title}</h4>
                      <p className="truncate text-xs text-subtext">{currentTrack.artist}</p>
                    </div>
                    <div className="flex items-end gap-0.5">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="w-1 rounded-full bg-secondary"
                          animate={{ height: [4, 12, 4] }}
                          transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-subtext">Queue</p>
              <div className="space-y-1">
                {queue.map((track, i) => {
                  const isCurrent = i === queueIndex;
                  return (
                    <motion.div
                      key={`${track.id}-${i}`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className={`group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-white/5 ${isCurrent ? 'bg-white/5' : ''}`}
                    >
                      <button
                        onClick={() => playQueueFromIndex(i)}
                        className="relative shrink-0"
                      >
                        <img src={track.cover} alt="" className="h-10 w-10 rounded-lg object-cover" />
                        <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                          <Play size={14} className="fill-white text-white" />
                        </div>
                      </button>
                      <div className="min-w-0 flex-1">
                        <h4 className={`truncate text-sm font-medium ${isCurrent ? 'text-secondary' : 'text-white'}`}>{track.title}</h4>
                        <p className="truncate text-xs text-subtext">{track.artist}</p>
                      </div>
                      <span className="text-xs text-subtext">{formatDuration(track.duration)}</span>
                      <button
                        onClick={() => removeFromQueue(i)}
                        className="text-subtext opacity-0 transition-opacity hover:text-red-400 group-hover:opacity-100"
                      >
                        <Trash2 size={16} />
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
