import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, ListMusic, Check } from 'lucide-react';
import { useState } from 'react';
import { usePlaylists } from '@/context/PlaylistContext';
import { trackMap } from '@/data/music';

interface AddToPlaylistModalProps {
  show: boolean;
  onClose: () => void;
  trackId: string | null;
}

export function AddToPlaylistModal({ show, onClose, trackId }: AddToPlaylistModalProps) {
  const { userPlaylists, addTrackToPlaylist, createPlaylist } = usePlaylists();
  const [addedTo, setAddedTo] = useState<Set<string>>(new Set());
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState('');

  if (!trackId) return null;
  const track = trackMap[trackId];
  if (!track) return null;

  const handleAdd = async (playlistId: string) => {
    await addTrackToPlaylist(playlistId, trackId);
    setAddedTo((prev) => new Set(prev).add(playlistId));
  };

  const handleCreate = async () => {
    if (!newName.trim()) return;
    const id = await createPlaylist(newName.trim());
    setNewName('');
    setCreating(false);
    if (id) await handleAdd(id);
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
                <div>
                  <h2 className="text-xl font-bold">Add to Playlist</h2>
                  <p className="mt-0.5 text-sm text-subtext">{track.title}</p>
                </div>
                <button onClick={onClose} className="text-subtext hover:text-white">
                  <X size={20} />
                </button>
              </div>

              {creating ? (
                <div className="space-y-3">
                  <input
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Playlist name"
                    autoFocus
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-subtext focus:border-primary/50 focus:outline-none"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={handleCreate}
                      disabled={!newName.trim()}
                      className="flex-1 rounded-full bg-gradient-to-r from-primary to-accent py-2.5 text-sm font-semibold text-white shadow-glow disabled:opacity-50"
                    >
                      Create & Add
                    </button>
                    <button
                      onClick={() => { setCreating(false); setNewName(''); }}
                      className="rounded-full glass px-4 py-2.5 text-sm font-medium text-subtext hover:text-white"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => setCreating(true)}
                    className="mb-4 flex w-full items-center gap-3 rounded-xl border border-dashed border-white/20 p-3 text-sm font-medium text-subtext transition-colors hover:border-primary/50 hover:text-white"
                  >
                    <Plus size={20} className="text-primary" />
                    Create New Playlist
                  </button>

                  {userPlaylists.length === 0 ? (
                    <p className="py-8 text-center text-sm text-subtext">
                      No playlists yet. Create one to get started.
                    </p>
                  ) : (
                    <div className="no-scrollbar max-h-64 space-y-1 overflow-y-auto">
                      {userPlaylists.map((p) => {
                        const added = addedTo.has(p.id);
                        const alreadyHas = p.trackIds.includes(trackId);
                        return (
                          <button
                            key={p.id}
                            onClick={() => handleAdd(p.id)}
                            disabled={added || alreadyHas}
                            className="flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition-colors hover:bg-white/5 disabled:opacity-50"
                          >
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary/30 to-accent/20">
                              <ListMusic size={18} className="text-white/60" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <h4 className="truncate text-sm font-medium text-white">{p.title}</h4>
                              <p className="text-xs text-subtext">{p.trackIds.length} songs</p>
                            </div>
                            {(added || alreadyHas) && <Check size={18} className="text-secondary" />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
