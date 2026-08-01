import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';

export interface UserPlaylist {
  id: string;
  title: string;
  description: string | null;
  cover_url: string | null;
  trackIds: string[];
  created_at: string;
}

interface PlaylistContextValue {
  userPlaylists: UserPlaylist[];
  loading: boolean;
  createPlaylist: (title: string, description?: string) => Promise<string | null>;
  deletePlaylist: (playlistId: string) => Promise<void>;
  addTrackToPlaylist: (playlistId: string, trackId: string) => Promise<void>;
  removeTrackFromPlaylist: (playlistId: string, trackId: string) => Promise<void>;
  refresh: () => void;
}

const PlaylistContext = createContext<PlaylistContextValue | null>(null);

export const usePlaylists = () => {
  const ctx = useContext(PlaylistContext);
  if (!ctx) throw new Error('usePlaylists must be used within PlaylistProvider');
  return ctx;
};

export function PlaylistProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [userPlaylists, setUserPlaylists] = useState<UserPlaylist[]>([]);
  const [loading, setLoading] = useState(true);

  const loadPlaylists = useCallback(async () => {
    if (!user) {
      setUserPlaylists([]);
      setLoading(false);
      return;
    }
    const { data: playlists } = await supabase
      .from('playlists')
      .select('id, title, description, cover_url, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (!playlists) {
      setUserPlaylists([]);
      setLoading(false);
      return;
    }

    const playlistsWithTracks = await Promise.all(
      playlists.map(async (p) => {
        const { data: tracks } = await supabase
          .from('playlist_tracks')
          .select('track_id, position')
          .eq('playlist_id', p.id)
          .order('position', { ascending: true });
        return {
          ...p,
          trackIds: tracks?.map((t) => t.track_id) ?? [],
        };
      })
    );

    setUserPlaylists(playlistsWithTracks);
    setLoading(false);
  }, [user]);

  useEffect(() => {
    loadPlaylists();
  }, [loadPlaylists]);

  const createPlaylist = useCallback(async (title: string, description?: string): Promise<string | null> => {
    if (!user) return null;
    const { data, error } = await supabase
      .from('playlists')
      .insert({ title, description, user_id: user.id })
      .select('id')
      .single();
    if (error || !data) return null;
    await loadPlaylists();
    return data.id;
  }, [user, loadPlaylists]);

  const deletePlaylist = useCallback(async (playlistId: string) => {
    await supabase.from('playlists').delete().eq('id', playlistId);
    setUserPlaylists((prev) => prev.filter((p) => p.id !== playlistId));
  }, []);

  const addTrackToPlaylist = useCallback(async (playlistId: string, trackId: string) => {
    const existing = userPlaylists.find((p) => p.id === playlistId);
    if (!existing) return;
    const position = existing.trackIds.length;
    await supabase.from('playlist_tracks').insert({
      playlist_id: playlistId,
      track_id: trackId,
      position,
    });
    setUserPlaylists((prev) =>
      prev.map((p) =>
        p.id === playlistId
          ? { ...p, trackIds: [...p.trackIds, trackId] }
          : p
      )
    );
  }, [userPlaylists]);

  const removeTrackFromPlaylist = useCallback(async (playlistId: string, trackId: string) => {
    await supabase
      .from('playlist_tracks')
      .delete()
      .eq('playlist_id', playlistId)
      .eq('track_id', trackId);
    setUserPlaylists((prev) =>
      prev.map((p) =>
        p.id === playlistId
          ? { ...p, trackIds: p.trackIds.filter((id) => id !== trackId) }
          : p
      )
    );
  }, []);

  const refresh = useCallback(() => {
    loadPlaylists();
  }, [loadPlaylists]);

  return (
    <PlaylistContext.Provider
      value={{ userPlaylists, loading, createPlaylist, deletePlaylist, addTrackToPlaylist, removeTrackFromPlaylist, refresh }}
    >
      {children}
    </PlaylistContext.Provider>
  );
}
