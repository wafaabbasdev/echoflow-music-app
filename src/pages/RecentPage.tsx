import { motion } from 'framer-motion';
import { Clock, Play } from 'lucide-react';
import { usePlayer } from '@/context/PlayerContext';
import { trackMap, formatDuration } from '@/data/music';

export function RecentPage() {
  const { recentlyPlayed, playTrack, currentTrack, isPlaying, togglePlay } = usePlayer();
  const recentTracks = recentlyPlayed.map((id) => trackMap[id]).filter(Boolean);
  const queueIds = recentTracks.map((t) => t.id);

  return (
    <div className="space-y-6 pb-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-400 shadow-glow">
          <Clock size={24} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Recently Played</h1>
          <p className="text-sm text-subtext">{recentTracks.length} tracks in your history</p>
        </div>
      </motion.div>

      {recentTracks.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Clock size={48} className="text-subtext/50" />
          <p className="mt-4 text-lg font-semibold text-white">No recent plays</p>
          <p className="mt-1 text-sm text-subtext">Start listening to see your history here</p>
        </div>
      ) : (
        <>
          {recentTracks.length > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => playTrack(recentTracks[0].id, queueIds)}
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 font-semibold text-white shadow-glow"
            >
              <Play size={18} className="fill-white" /> Play
            </motion.button>
          )}

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {recentTracks.slice(0, 12).map((track, i) => {
              const isCurrent = currentTrack?.id === track.id;
              return (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => (isCurrent ? togglePlay() : playTrack(track.id, queueIds))}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-square overflow-hidden rounded-2xl glass p-3 transition-shadow group-hover:shadow-glow">
                    <img src={track.cover} alt="" className="h-full w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-3 rounded-xl bg-gradient-to-t from-black/70 to-transparent opacity-60" />
                    <motion.button className="absolute bottom-5 right-5 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white opacity-0 shadow-glow transition-all group-hover:translate-y-0 group-hover:opacity-100">
                      <Play size={16} className="ml-0.5 fill-white" />
                    </motion.button>
                  </div>
                  <h4 className={`mt-2 truncate text-sm font-semibold ${isCurrent ? 'text-secondary' : 'text-white'}`}>{track.title}</h4>
                  <p className="truncate text-xs text-subtext">{track.artist}</p>
                </motion.div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
