import { motion } from 'framer-motion';
import { Play, Pause, Heart, ListMusic } from 'lucide-react';
import { TiltCard } from './TiltCard';
import { usePlayer } from '@/context/PlayerContext';
import { useUI } from '@/context/UIContext';
import { formatPlays, type Track } from '@/data/music';

interface TrackCardProps {
  track: Track;
  queueIds?: string[];
  index?: number;
}

export function TrackCard({ track, queueIds, index = 0 }: TrackCardProps) {
  const { currentTrack, isPlaying, playTrack, togglePlay, isFavorite, toggleFavorite } = usePlayer();
  const { showAddToPlaylist } = useUI();
  const isCurrent = currentTrack?.id === track.id;
  const isCurrentPlaying = isCurrent && isPlaying;
  const fav = isFavorite(track.id);

  const handlePlay = () => {
    if (isCurrent) togglePlay();
    else playTrack(track.id, queueIds);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: (index % 8) * 0.05 }}
      className="group"
    >
      <TiltCard
        className="relative overflow-hidden rounded-2xl bg-card/60 p-3 shadow-card transition-shadow duration-500 group-hover:shadow-glow"
        onClick={handlePlay}
      >
        {/* Glow border */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ boxShadow: '0 0 0 1px rgba(168,85,247,0.4), 0 0 30px -5px rgba(124,58,237,0.4)' }} />

        <div className="relative aspect-square overflow-hidden rounded-xl">
          <img
            src={track.cover}
            alt={track.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60" />

          {/* Top-right action buttons */}
          <div className="absolute right-2 top-2 flex gap-1.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <button
              onClick={(e) => { e.stopPropagation(); toggleFavorite(track.id); }}
              className={`flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md transition-colors ${fav ? 'bg-secondary/20 text-secondary' : 'bg-black/40 text-white hover:text-secondary'}`}
            >
              <Heart size={14} className={fav ? 'fill-secondary' : ''} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); showAddToPlaylist(track.id); }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md transition-colors hover:text-primary"
            >
              <ListMusic size={14} />
            </button>
          </div>

          {/* Play button */}
          <motion.button
            onClick={(e) => { e.stopPropagation(); handlePlay(); }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            className={`absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white shadow-glow transition-all duration-300 ${isCurrentPlaying ? 'opacity-100' : 'translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'}`}
          >
            {isCurrentPlaying ? <Pause size={20} className="fill-white" /> : <Play size={20} className="ml-0.5 fill-white" />}
          </motion.button>

          {/* Equalizer for current track */}
          {isCurrentPlaying && (
            <div className="absolute bottom-3 left-3 flex items-end gap-0.5">
              {[0, 1, 2, 3].map((i) => (
                <motion.span
                  key={i}
                  className="w-1 rounded-full bg-secondary"
                  animate={{ height: [4, 14, 4] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.12 }}
                />
              ))}
            </div>
          )}
        </div>

        <div className="mt-3 px-1">
          <h3 className={`truncate text-sm font-semibold ${isCurrent ? 'text-secondary' : 'text-white'}`}>{track.title}</h3>
          <p className="truncate text-xs text-subtext">{track.artist}</p>
          <div className="mt-1 flex items-center gap-2 text-[10px] text-subtext">
            <span>{formatPlays(track.plays)} plays</span>
            <span className="h-1 w-1 rounded-full bg-subtext/50" />
            <span>{track.genre}</span>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}
