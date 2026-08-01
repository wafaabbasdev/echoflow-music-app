import { motion } from 'framer-motion';
import { useState } from 'react';
import { Mic2, Play, Pause } from 'lucide-react';
import { artists, trackMap, formatPlays, formatDuration } from '@/data/music';
import { ArtistCard } from '@/components/ArtistCard';
import { usePlayer } from '@/context/PlayerContext';

export function ArtistsPage() {
  const [selectedArtist, setSelectedArtist] = useState<string | null>(null);

  if (selectedArtist) {
    return <ArtistDetail artistId={selectedArtist} onBack={() => setSelectedArtist(null)} />;
  }

  return (
    <div className="space-y-6 pb-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary to-primary shadow-glow-cyan">
          <Mic2 size={24} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Artists</h1>
          <p className="text-sm text-subtext">{artists.length} artists to discover</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {artists.map((a, i) => (
          <ArtistCard key={a.id} artist={a} index={i} onOpen={() => setSelectedArtist(a.id)} />
        ))}
      </div>
    </div>
  );
}

function ArtistDetail({ artistId, onBack }: { artistId: string; onBack: () => void }) {
  const artist = artists.find((a) => a.id === artistId)!;
  const artistTracks = artist.trackIds.map((id) => trackMap[id]).filter(Boolean);
  const { currentTrack, isPlaying, playTrack, togglePlay } = usePlayer();
  const queueIds = artistTracks.map((t) => t.id);
  const isPlayingArtist = artistTracks.some((t) => t.id === currentTrack?.id) && isPlaying;

  return (
    <div className="pb-6">
      <motion.button
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-sm text-subtext hover:text-white"
      >
        ← Back to Artists
      </motion.button>

      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative mb-8 flex flex-col items-center gap-6 overflow-hidden rounded-3xl glass p-8 sm:flex-row"
      >
        <div className="absolute inset-0 opacity-20">
          <img src={artist.image} alt="" className="h-full w-full object-cover blur-2xl" />
        </div>
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="relative z-10 h-40 w-40 shrink-0 overflow-hidden rounded-full border-4 border-white/10 shadow-glow sm:h-48 sm:w-48"
        >
          <img src={artist.image} alt={artist.name} className="h-full w-full object-cover" />
        </motion.div>
        <div className="relative z-10 flex flex-col items-center text-center sm:items-start sm:text-left">
          <p className="text-xs uppercase tracking-wider text-secondary">Artist</p>
          <h1 className="mt-2 text-3xl font-bold sm:text-5xl">{artist.name}</h1>
          <p className="mt-2 text-subtext">{formatPlays(artist.monthlyListeners)} monthly listeners</p>
          <p className="mt-3 max-w-md text-sm text-subtext">{artist.bio}</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => (isPlayingArtist ? togglePlay() : playTrack(artistTracks[0].id, queueIds))}
            className="mt-4 flex items-center gap-2 rounded-full bg-gradient-to-r from-secondary to-primary px-6 py-3 font-semibold text-white shadow-glow-cyan"
          >
            {isPlayingArtist ? <Pause size={18} className="fill-white" /> : <Play size={18} className="fill-white" />}
            {isPlayingArtist ? 'Pause' : 'Play'}
          </motion.button>
        </div>
      </motion.div>

      <h2 className="mb-4 text-xl font-bold">Top Songs</h2>
      <div className="space-y-1">
        {artistTracks.map((track, i) => {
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
                <p className="truncate text-xs text-subtext">{track.album}</p>
              </div>
              <span className="hidden text-xs text-subtext md:block">{formatPlays(track.plays)}</span>
              <span className="text-xs text-subtext">{formatDuration(track.duration)}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
