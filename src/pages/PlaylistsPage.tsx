import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ListMusic, Play, Pause, Plus, Trash2, X, Heart } from 'lucide-react';
import { playlists, trackMap, formatDuration } from '@/data/music';
import { PlaylistCard } from '@/components/PlaylistCard';
import { usePlayer } from '@/context/PlayerContext';
import { usePlaylists, type UserPlaylist } from '@/context/PlaylistContext';
import { MagneticButton } from '@/components/MagneticButton';

export function PlaylistsPage() {
  const [selectedPlaylist, setSelectedPlaylist] = useState<string | null>(null);
  const [selectedUserPlaylist, setSelectedUserPlaylist] = useState<UserPlaylist | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const { userPlaylists } = usePlaylists();

  if (selectedUserPlaylist) {
    return (
      <UserPlaylistDetail
        playlist={selectedUserPlaylist}
        onBack={() => setSelectedUserPlaylist(null)}
      />
    );
  }

  if (selectedPlaylist) {
    return <PlaylistDetail playlistId={selectedPlaylist} onBack={() => setSelectedPlaylist(null)} />;
  }

  return (
    <div className="space-y-8 pb-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary shadow-glow">
            <ListMusic size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">Playlists</h1>
            <p className="text-sm text-subtext">Curated by EchoFlow Editorial</p>
          </div>
        </div>
        <MagneticButton
          onClick={() => setShowCreate(true)}
          className="flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-4 py-2.5 text-sm font-semibold text-white shadow-glow sm:px-6"
        >
          <Plus size={18} /> <span className="hidden sm:inline">New Playlist</span>
        </MagneticButton>
      </motion.div>

      {/* User playlists */}
      {userPlaylists.length > 0 && (
        <section>
          <h2 className="mb-4 text-lg font-bold text-white">Your Playlists</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {userPlaylists.map((p, i) => (
              <UserPlaylistCard key={p.id} playlist={p} index={i} onOpen={() => setSelectedUserPlaylist(p)} />
            ))}
          </div>
        </section>
      )}

      {/* Editorial playlists */}
      <section>
        <h2 className="mb-4 text-lg font-bold text-white">Editorial Playlists</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {playlists.map((p, i) => (
            <PlaylistCard key={p.id} playlist={p} index={i} onOpen={() => setSelectedPlaylist(p.id)} />
          ))}
        </div>
      </section>

      <CreatePlaylistModal show={showCreate} onClose={() => setShowCreate(false)} />
    </div>
  );
}

function UserPlaylistCard({ playlist, index, onOpen }: { playlist: UserPlaylist; index: number; onOpen: () => void }) {
  const { playTrack } = usePlayer();
  const cover = playlist.cover_url || (playlist.trackIds[0] && trackMap[playlist.trackIds[0]]?.cover) || '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: (index % 8) * 0.05 }}
      className="group"
    >
      <div
        onClick={onOpen}
        className="relative cursor-pointer overflow-hidden rounded-2xl bg-card/60 p-3 shadow-card transition-shadow group-hover:shadow-glow"
      >
        <div className="relative aspect-square overflow-hidden rounded-xl">
          {cover ? (
            <img src={cover} alt={playlist.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/30 to-accent/20">
              <ListMusic size={40} className="text-white/40" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60" />
          <motion.button
            onClick={(e) => { e.stopPropagation(); if (playlist.trackIds[0]) playTrack(playlist.trackIds[0], playlist.trackIds); }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            className="absolute bottom-3 right-3 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white opacity-0 shadow-glow transition-all group-hover:translate-y-0 group-hover:opacity-100"
          >
            <Play size={20} className="ml-0.5 fill-white" />
          </motion.button>
        </div>
        <div className="mt-3 px-1">
          <h3 className="truncate text-sm font-semibold text-white">{playlist.title}</h3>
          <p className="truncate text-xs text-subtext">{playlist.trackIds.length} songs</p>
        </div>
      </div>
    </motion.div>
  );
}

function UserPlaylistDetail({ playlist, onBack }: { playlist: UserPlaylist; onBack: () => void }) {
  const { currentTrack, isPlaying, playTrack, togglePlay } = usePlayer();
  const { deletePlaylist, removeTrackFromPlaylist } = usePlaylists();
  const detailTracks = playlist.trackIds.map((id) => trackMap[id]).filter(Boolean);
  const queueIds = detailTracks.map((t) => t.id);
  const isPlayingPlaylist = detailTracks.some((t) => t.id === currentTrack?.id) && isPlaying;
  const cover = playlist.cover_url || detailTracks[0]?.cover || '';

  return (
    <div className="pb-6">
      <motion.button
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-sm text-subtext hover:text-white"
      >
        ← Back to Playlists
      </motion.button>

      <div className="mb-8 flex flex-col gap-6 sm:flex-row">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative aspect-square w-48 shrink-0 overflow-hidden rounded-2xl shadow-card sm:w-56"
        >
          {cover ? (
            <img src={cover} alt={playlist.title} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/30 to-accent/20">
              <ListMusic size={48} className="text-white/40" />
            </div>
          )}
        </motion.div>
        <div className="flex flex-col justify-end">
          <p className="text-xs uppercase tracking-wider text-subtext">Your Playlist</p>
          <h1 className="mt-2 text-3xl font-bold sm:text-5xl">{playlist.title}</h1>
          {playlist.description && <p className="mt-2 max-w-md text-sm text-subtext">{playlist.description}</p>}
          <p className="mt-2 text-xs text-subtext">{detailTracks.length} songs</p>
          <div className="mt-4 flex items-center gap-3">
            {detailTracks.length > 0 && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => (isPlayingPlaylist ? togglePlay() : playTrack(detailTracks[0].id, queueIds))}
                className="flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 font-semibold text-white shadow-glow"
              >
                {isPlayingPlaylist ? <Pause size={18} className="fill-white" /> : <Play size={18} className="fill-white" />}
                {isPlayingPlaylist ? 'Pause' : 'Play'}
              </motion.button>
            )}
            <button
              onClick={async () => { await deletePlaylist(playlist.id); onBack(); }}
              className="flex items-center gap-2 rounded-full glass px-4 py-3 text-sm font-medium text-red-400 hover:text-red-300"
            >
              <Trash2 size={16} /> Delete
            </button>
          </div>
        </div>
      </div>

      {detailTracks.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <ListMusic size={48} className="text-subtext/50" />
          <p className="mt-4 text-lg font-semibold text-white">No songs yet</p>
          <p className="mt-1 text-sm text-subtext">Add songs to this playlist from any track or album</p>
        </div>
      ) : (
        <div className="space-y-1">
          {detailTracks.map((track, i) => {
            const isCurrent = currentTrack?.id === track.id;
            return (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/5"
              >
                <span className="w-5 text-center text-sm text-subtext">{i + 1}</span>
                <img src={track.cover} alt="" className="h-11 w-11 rounded-lg object-cover" />
                <div className="min-w-0 flex-1 cursor-pointer" onClick={() => (isCurrent ? togglePlay() : playTrack(track.id, queueIds))}>
                  <h4 className={`truncate text-sm font-semibold ${isCurrent ? 'text-secondary' : 'text-white'}`}>{track.title}</h4>
                  <p className="truncate text-xs text-subtext">{track.artist}</p>
                </div>
                <span className="text-xs text-subtext">{formatDuration(track.duration)}</span>
                <button
                  onClick={() => removeTrackFromPlaylist(playlist.id, track.id)}
                  className="text-subtext opacity-0 transition-opacity hover:text-red-400 group-hover:opacity-100"
                >
                  <Trash2 size={16} />
                </button>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function CreatePlaylistModal({ show, onClose }: { show: boolean; onClose: () => void }) {
  const { createPlaylist } = usePlaylists();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!title.trim()) return;
    setLoading(true);
    await createPlaylist(title.trim(), description.trim() || undefined);
    setLoading(false);
    setTitle('');
    setDescription('');
    onClose();
  };

  return (
    <AnimatePresence>
      {show && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed left-1/2 top-1/2 z-[85] w-full max-w-md -translate-x-1/2 -translate-y-1/2"
          >
            <div className="glass-strong rounded-3xl p-6 shadow-card">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold">Create Playlist</h2>
                <button onClick={onClose} className="text-subtext hover:text-white">
                  <X size={20} />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-xs font-medium text-subtext">Name</label>
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="My Awesome Playlist"
                    autoFocus
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-subtext focus:border-primary/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-xs font-medium text-subtext">Description (optional)</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="What's this playlist about?"
                    rows={3}
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-subtext focus:border-primary/50 focus:outline-none"
                  />
                </div>
                <MagneticButton
                  onClick={handleCreate}
                  disabled={loading || !title.trim()}
                  className="w-full rounded-full bg-gradient-to-r from-primary to-accent py-3 font-semibold text-white shadow-glow disabled:opacity-50"
                >
                  {loading ? 'Creating...' : 'Create Playlist'}
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function PlaylistDetail({ playlistId, onBack }: { playlistId: string; onBack: () => void }) {
  const playlist = playlists.find((p) => p.id === playlistId)!;
  const playlistTracks = playlist.trackIds.map((id) => trackMap[id]).filter(Boolean);
  const { currentTrack, isPlaying, playTrack, togglePlay } = usePlayer();
  const queueIds = playlistTracks.map((t) => t.id);
  const isPlayingPlaylist = playlistTracks.some((t) => t.id === currentTrack?.id) && isPlaying;

  return (
    <div className="pb-6">
      <motion.button
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-sm text-subtext hover:text-white"
      >
        ← Back to Playlists
      </motion.button>

      <div className="mb-8 flex flex-col gap-6 sm:flex-row">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative aspect-square w-48 shrink-0 overflow-hidden rounded-2xl shadow-card sm:w-56"
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${playlist.gradient} opacity-40`} />
          <img src={playlist.cover} alt={playlist.title} className="h-full w-full object-cover" />
        </motion.div>
        <div className="flex flex-col justify-end">
          <p className="text-xs uppercase tracking-wider text-subtext">Playlist</p>
          <h1 className="mt-2 text-3xl font-bold sm:text-5xl">{playlist.title}</h1>
          <p className="mt-2 max-w-md text-sm text-subtext">{playlist.description}</p>
          <p className="mt-2 text-xs text-subtext">Curated by {playlist.curator} • {playlistTracks.length} songs</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => (isPlayingPlaylist ? togglePlay() : playTrack(playlistTracks[0].id, queueIds))}
            className="mt-4 flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 font-semibold text-white shadow-glow"
          >
            {isPlayingPlaylist ? <Pause size={18} className="fill-white" /> : <Play size={18} className="fill-white" />}
            {isPlayingPlaylist ? 'Pause' : 'Play Playlist'}
          </motion.button>
        </div>
      </div>

      <div className="space-y-1">
        {playlistTracks.map((track, i) => {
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
              <span className="text-xs text-subtext">{formatDuration(track.duration)}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
