import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { TiltCard } from './TiltCard';
import { usePlayer } from '@/context/PlayerContext';
import type { Playlist } from '@/data/music';

interface PlaylistCardProps {
  playlist: Playlist;
  index?: number;
  onOpen?: () => void;
}

export function PlaylistCard({ playlist, index = 0, onOpen }: PlaylistCardProps) {
  const { playTrack } = usePlayer();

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
        onClick={onOpen}
      >
        <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ boxShadow: '0 0 0 1px rgba(124,58,237,0.4), 0 0 30px -5px rgba(168,85,247,0.4)' }} />

        <div className="relative aspect-square overflow-hidden rounded-xl">
          <div className={`absolute inset-0 bg-gradient-to-br ${playlist.gradient} opacity-40`} />
          <img
            src={playlist.cover}
            alt={playlist.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60" />

          <motion.button
            onClick={(e) => { e.stopPropagation(); playTrack(playlist.trackIds[0], playlist.trackIds); }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            className="absolute bottom-3 right-3 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white opacity-0 shadow-glow transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
          >
            <Play size={20} className="ml-0.5 fill-white" />
          </motion.button>
        </div>

        <div className="mt-3 px-1">
          <h3 className="truncate text-sm font-semibold text-white">{playlist.title}</h3>
          <p className="line-clamp-2 text-xs text-subtext">{playlist.description}</p>
        </div>
      </TiltCard>
    </motion.div>
  );
}
