import { motion } from 'framer-motion';
import { Heart, Play } from 'lucide-react';
import { usePlayer } from '@/context/PlayerContext';
import { trackMap, formatDuration, formatPlays } from '@/data/music';

export function FavoritesPage() {
  const { favorites, playTrack, currentTrack, isPlaying, togglePlay } = usePlayer();
  const favTracks = Array.from(favorites).map((id) => trackMap[id]).filter(Boolean);
  const queueIds = favTracks.map((t) => t.id);

  return (
    <div className="space-y-6 pb-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary to-primary shadow-glow-cyan">
          <Heart size={24} className="fill-white text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Favorites</h1>
          <p className="text-sm text-subtext">{favTracks.length} liked songs</p>
        </div>
      </motion.div>

      {favTracks.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Heart size={48} className="text-subtext/50" />
          <p className="mt-4 text-lg font-semibold text-white">No favorites yet</p>
          <p className="mt-1 text-sm text-subtext">Tap the heart icon on any song to save it here</p>
        </div>
      ) : (
        <>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => playTrack(favTracks[0].id, queueIds)}
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-secondary to-primary px-6 py-3 font-semibold text-white shadow-glow-cyan"
          >
            <Play size={18} className="fill-white" /> Play All
          </motion.button>

          <div className="space-y-1">
            {favTracks.map((track, i) => {
              const isCurrent = currentTrack?.id === track.id;
              return (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  onClick={() => (isCurrent ? togglePlay() : playTrack(track.id, queueIds))}
                  className="group flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/5"
                >
                  <span className="w-5 text-center text-sm text-subtext">{i + 1}</span>
                  <img src={track.cover} alt="" className="h-11 w-11 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <h4 className={`truncate text-sm font-semibold ${isCurrent ? 'text-secondary' : 'text-white'}`}>{track.title}</h4>
                    <p className="truncate text-xs text-subtext">{track.artist}</p>
                  </div>
                  <span className="hidden text-xs text-subtext md:block">{formatPlays(track.plays)}</span>
                  <span className="text-xs text-subtext">{formatDuration(track.duration)}</span>
                </motion.div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
