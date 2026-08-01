import { motion } from 'framer-motion';
import { useState } from 'react';
import { Disc3, Play, Pause, Clock } from 'lucide-react';
import { albums, trackMap, formatDuration, formatPlays } from '@/data/music';
import { AlbumCard } from '@/components/AlbumCard';
import { usePlayer } from '@/context/PlayerContext';

export function AlbumsPage() {
  const [selectedAlbum, setSelectedAlbum] = useState<string | null>(null);
  const album = albums.find((a) => a.id === selectedAlbum);

  if (album) {
    return <AlbumDetail albumId={album.id} onBack={() => setSelectedAlbum(null)} />;
  }

  return (
    <div className="space-y-6 pb-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-500 shadow-glow">
          <Disc3 size={24} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Albums</h1>
          <p className="text-sm text-subtext">{albums.length} albums to explore</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {albums.map((a, i) => (
          <AlbumCard key={a.id} album={a} index={i} onOpen={() => setSelectedAlbum(a.id)} />
        ))}
      </div>
    </div>
  );
}

function AlbumDetail({ albumId, onBack }: { albumId: string; onBack: () => void }) {
  const album = albums.find((a) => a.id === albumId)!;
  const albumTracks = album.trackIds.map((id) => trackMap[id]).filter(Boolean);
  const { currentTrack, isPlaying, playTrack, togglePlay } = usePlayer();
  const queueIds = albumTracks.map((t) => t.id);
  const isPlayingAlbum = albumTracks.some((t) => t.id === currentTrack?.id) && isPlaying;

  return (
    <div className="pb-6">
      <motion.button
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-sm text-subtext hover:text-white"
      >
        ← Back to Albums
      </motion.button>

      <div className="mb-8 flex flex-col gap-6 sm:flex-row">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative aspect-square w-48 shrink-0 overflow-hidden rounded-2xl shadow-card sm:w-56"
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${album.gradient} opacity-40`} />
          <img src={album.cover} alt={album.title} className="h-full w-full object-cover" />
        </motion.div>
        <div className="flex flex-col justify-end">
          <p className="text-xs uppercase tracking-wider text-subtext">Album</p>
          <h1 className="mt-2 text-3xl font-bold sm:text-5xl">{album.title}</h1>
          <p className="mt-2 text-subtext">{album.artist} • {album.year} • {albumTracks.length} songs</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => (isPlayingAlbum ? togglePlay() : playTrack(albumTracks[0].id, queueIds))}
            className="mt-4 flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 font-semibold text-white shadow-glow"
          >
            {isPlayingAlbum ? <Pause size={18} className="fill-white" /> : <Play size={18} className="fill-white" />}
            {isPlayingAlbum ? 'Pause' : 'Play Album'}
          </motion.button>
        </div>
      </div>

      <div className="space-y-1">
        {albumTracks.map((track, i) => {
          const isCurrent = currentTrack?.id === track.id;
          return (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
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
              <span className="flex items-center gap-1 text-xs text-subtext">
                <Clock size={12} /> {formatDuration(track.duration)}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
