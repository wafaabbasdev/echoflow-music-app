import { motion } from 'framer-motion';
import { Heart, Clock, Disc3, ListMusic, Play } from 'lucide-react';
import { usePlayer } from '@/context/PlayerContext';
import { trackMap, formatPlays, artists, albums, playlists } from '@/data/music';
import { useCountUp } from '@/hooks/useCountUp';

interface ProfilePageProps {
  userEmail: string;
}

export function ProfilePage({ userEmail }: ProfilePageProps) {
  const { favorites, recentlyPlayed, playTrack } = usePlayer();
  const favCount = useCountUp(favorites.size, 800);
  const recentCount = useCountUp(recentlyPlayed.length, 800);
  const artistCount = useCountUp(artists.length, 800);
  const albumCount = useCountUp(albums.length, 800);
  const playlistCount = useCountUp(playlists.length, 800);

  const recentTracks = recentlyPlayed.slice(0, 4).map((id) => trackMap[id]).filter(Boolean);
  const queueIds = recentTracks.map((t) => t.id);
  const userName = userEmail.split('@')[0] || 'Listener';

  const stats = [
    { label: 'Favorites', value: favCount, icon: <Heart size={20} />, color: 'from-secondary to-primary' },
    { label: 'Recently Played', value: recentCount, icon: <Clock size={20} />, color: 'from-indigo-500 to-violet-400' },
    { label: 'Artists', value: artistCount, icon: <Disc3 size={20} />, color: 'from-blue-600 to-indigo-500' },
    { label: 'Playlists', value: playlistCount, icon: <ListMusic size={20} />, color: 'from-primary to-accent' },
  ];

  return (
    <div className="space-y-8 pb-6">
      {/* Profile header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl glass p-8"
      >
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary blur-3xl" />
          <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-secondary blur-3xl" />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-6 sm:flex-row sm:items-end">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-4xl font-bold text-white shadow-glow sm:h-32 sm:w-32"
          >
            {userName.charAt(0).toUpperCase()}
          </motion.div>
          <div className="text-center sm:text-left">
            <p className="text-xs uppercase tracking-wider text-subtext">Profile</p>
            <h1 className="mt-1 text-3xl font-bold capitalize sm:text-4xl">{userName}</h1>
            <p className="mt-1 text-sm text-subtext">{userEmail}</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="rounded-full bg-secondary/15 px-3 py-1 text-xs font-medium text-secondary">EchoFlow Premium</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass rounded-2xl p-5"
          >
            <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} text-white`}>
              {stat.icon}
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-xs text-subtext">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Recently played */}
      {recentTracks.length > 0 && (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold">Jump Back In</h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => playTrack(recentTracks[0].id, queueIds)}
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-4 py-2 text-sm font-semibold text-white shadow-glow"
            >
              <Play size={14} className="fill-white" /> Play
            </motion.button>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {recentTracks.map((track, i) => (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => playTrack(track.id, queueIds)}
                className="group cursor-pointer overflow-hidden rounded-2xl glass p-3 transition-shadow group-hover:shadow-glow"
              >
                <div className="relative aspect-square overflow-hidden rounded-xl">
                  <img src={track.cover} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <h4 className="mt-2 truncate text-sm font-semibold">{track.title}</h4>
                <p className="truncate text-xs text-subtext">{track.artist}</p>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Top genres */}
      <section>
        <h2 className="mb-4 text-xl font-bold">Your Top Genres</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {['Synthwave', 'Electronic', 'Indie', 'Alt-Pop'].map((g, i) => {
            const sample = trackMap[Object.keys(trackMap).find((id) => trackMap[id].genre === g) || ''];
            if (!sample) return null;
            return (
              <motion.div
                key={g}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.08 }}
                className="relative aspect-[16/9] overflow-hidden rounded-2xl"
              >
                <img src={sample.cover} alt="" className="h-full w-full object-cover opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-accent/30" />
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-lg font-bold">{g}</h3>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
