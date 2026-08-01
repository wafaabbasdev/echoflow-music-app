import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';
import { trendingTracks, formatPlays, formatDuration } from '@/data/music';
import { usePlayer } from '@/context/PlayerContext';

export function TrendingPage() {
  const { currentTrack, isPlaying, playTrack, togglePlay } = usePlayer();
  const queueIds = trendingTracks.map((t) => t.id);

  return (
    <div className="space-y-6 pb-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 shadow-glow">
          <Flame size={24} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Trending Now</h1>
          <p className="text-sm text-subtext">The most played tracks this week</p>
        </div>
      </motion.div>

      <div className="space-y-1">
        {trendingTracks.map((track, i) => {
          const isCurrent = currentTrack?.id === track.id;
          const isCurrentPlaying = isCurrent && isPlaying;
          return (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => (isCurrent ? togglePlay() : playTrack(track.id, queueIds))}
              className="group flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/5"
            >
              <span className="w-6 text-center text-sm font-bold text-subtext">
                {isCurrentPlaying ? (
                  <span className="flex items-end justify-center gap-0.5">
                    {[0, 1, 2].map((j) => (
                      <motion.span key={j} className="w-0.5 rounded-full bg-secondary" animate={{ height: [4, 12, 4] }} transition={{ duration: 0.5, repeat: Infinity, delay: j * 0.1 }} />
                    ))}
                  </span>
                ) : (
                  <span className="group-hover:hidden">{i + 1}</span>
                )}
                <span className="hidden group-hover:block text-secondary">▶</span>
              </span>
              <img src={track.cover} alt="" className="h-12 w-12 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <h4 className={`truncate text-sm font-semibold ${isCurrent ? 'text-secondary' : 'text-white'}`}>{track.title}</h4>
                <p className="truncate text-xs text-subtext">{track.artist}</p>
              </div>
              <span className="hidden text-xs text-subtext md:block">{track.album}</span>
              <span className="hidden text-xs text-subtext sm:block">{formatPlays(track.plays)}</span>
              <span className="text-xs text-subtext">{formatDuration(track.duration)}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
