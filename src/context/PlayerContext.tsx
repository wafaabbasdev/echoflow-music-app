import { createContext, useContext, useEffect, useRef, useState, useCallback, type ReactNode } from 'react';
import { tracks, trackMap, type Track } from '@/data/music';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';

export type RepeatMode = 'off' | 'all' | 'one';

interface PlayerState {
  currentTrack: Track | null;
  queue: Track[];
  queueIndex: number;
  isPlaying: boolean;
  progress: number;
  duration: number;
  volume: number;
  shuffle: boolean;
  repeat: RepeatMode;
  favorites: Set<string>;
  recentlyPlayed: string[];
  showFullPlayer: boolean;
  showQueue: boolean;
  showLyrics: boolean;
}

interface PlayerContextValue extends PlayerState {
  playTrack: (trackId: string, queueIds?: string[]) => void;
  togglePlay: () => void;
  next: () => void;
  prev: () => void;
  seek: (seconds: number) => void;
  setVolume: (v: number) => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  toggleFavorite: (trackId: string) => void;
  isFavorite: (trackId: string) => boolean;
  addToRecentlyPlayed: (trackId: string) => void;
  setShowFullPlayer: (v: boolean) => void;
  setShowQueue: (v: boolean) => void;
  setShowLyrics: (v: boolean) => void;
  playQueueFromIndex: (index: number) => void;
  removeFromQueue: (index: number) => void;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

export const usePlayer = () => {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider');
  return ctx;
};

export function PlayerProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [queue, setQueue] = useState<Track[]>([]);
  const [queueIndex, setQueueIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.8);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<RepeatMode>('off');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [recentlyPlayed, setRecentlyPlayed] = useState<string[]>([]);
  const [showFullPlayer, setShowFullPlayer] = useState(false);
  const [showQueue, setShowQueue] = useState(false);
  const [showLyrics, setShowLyrics] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  if (!audioRef.current && typeof Audio !== 'undefined') {
    audioRef.current = new Audio();
  }

  // Load favorites and recently played from Supabase when user changes
  useEffect(() => {
    if (!user) {
      setFavorites(new Set());
      setRecentlyPlayed([]);
      return;
    }
    (async () => {
      const { data: favData } = await supabase
        .from('favorites')
        .select('track_id')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      if (favData) {
        setFavorites(new Set(favData.map((f) => f.track_id)));
      }
      const { data: recentData } = await supabase
        .from('recently_played')
        .select('track_id')
        .eq('user_id', user.id)
        .order('played_at', { ascending: false })
        .limit(20);
      if (recentData) {
        setRecentlyPlayed(recentData.map((r) => r.track_id));
      }
    })();
  }, [user]);

  // Volume control
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  // Audio event listeners
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setProgress(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration || 0);
    const onEnded = () => handleEnded();
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTrack, repeat, shuffle, queue, queueIndex]);

  const handleEnded = useCallback(() => {
    if (repeat === 'one') {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }
      return;
    }
    nextInternal();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [repeat, shuffle, queue, queueIndex]);

  function nextInternal() {
    if (queue.length === 0) return;
    if (shuffle) {
      const randomIdx = Math.floor(Math.random() * queue.length);
      setQueueIndex(randomIdx);
      setCurrentTrack(queue[randomIdx]);
      setProgress(0);
      if (audioRef.current) {
        audioRef.current.src = queue[randomIdx].audio || '';
        audioRef.current.play();
      }
      return;
    }
    const nextIdx = queueIndex + 1;
    if (nextIdx < queue.length) {
      setQueueIndex(nextIdx);
      setCurrentTrack(queue[nextIdx]);
      setProgress(0);
      if (audioRef.current) {
        audioRef.current.src = queue[nextIdx].audio || '';
        audioRef.current.play();
      }
    } else if (repeat === 'all') {
      setQueueIndex(0);
      setCurrentTrack(queue[0]);
      setProgress(0);
      if (audioRef.current) {
        audioRef.current.src = queue[0].audio || '';
        audioRef.current.play();
      }
    } else {
      setIsPlaying(false);
    }
  }

  const playTrack = useCallback((trackId: string, queueIds?: string[]) => {
    const track = trackMap[trackId];
    if (!track) return;
    const ids = queueIds && queueIds.length > 0 ? queueIds : [trackId];
    const q = ids.map((id) => trackMap[id]).filter(Boolean);
    const idx = Math.max(0, q.findIndex((t) => t.id === trackId));
    setQueue(q);
    setQueueIndex(idx);
    setCurrentTrack(track);
    setProgress(0);
    setDuration(track.duration);
    if (audioRef.current) {
      audioRef.current.src = track.audio || '';
      audioRef.current.play();
    }
    // Persist to recently played
    if (user) {
      supabase.from('recently_played').insert({ track_id: trackId, user_id: user.id }).then(() => {});
      setRecentlyPlayed((prev) => [trackId, ...prev.filter((id) => id !== trackId)].slice(0, 20));
    }
  }, [user]);

  const togglePlay = useCallback(() => {
    if (!currentTrack) return;
    if (audioRef.current) {
      if (audioRef.current.paused) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  }, [currentTrack]);

  const next = useCallback(() => {
    nextInternal();
  }, [shuffle, queue, queueIndex, repeat]);

  const prev = useCallback(() => {
    if (audioRef.current && audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0;
      return;
    }
    const prevIdx = queueIndex - 1;
    if (prevIdx >= 0) {
      setQueueIndex(prevIdx);
      setCurrentTrack(queue[prevIdx]);
      setProgress(0);
      if (audioRef.current) {
        audioRef.current.src = queue[prevIdx].audio || '';
        audioRef.current.play();
      }
    } else if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
  }, [queueIndex, queue]);

  const seek = useCallback((seconds: number) => {
    if (audioRef.current) audioRef.current.currentTime = seconds;
    setProgress(seconds);
  }, []);

  const setVolume = useCallback((v: number) => {
    setVolumeState(v);
  }, []);

  const toggleShuffle = useCallback(() => setShuffle((s) => !s), []);
  const cycleRepeat = useCallback(() => {
    setRepeat((r) => (r === 'off' ? 'all' : r === 'all' ? 'one' : 'off'));
  }, []);

  const toggleFavorite = useCallback((trackId: string) => {
    setFavorites((prev) => {
      const nextSet = new Set(prev);
      if (nextSet.has(trackId)) {
        nextSet.delete(trackId);
        if (user) {
          supabase.from('favorites').delete().eq('track_id', trackId).eq('user_id', user.id).then(() => {});
        }
      } else {
        nextSet.add(trackId);
        if (user) {
          supabase.from('favorites').insert({ track_id: trackId, user_id: user.id }).then(() => {});
        }
      }
      return nextSet;
    });
  }, [user]);

  const isFavorite = useCallback((trackId: string) => favorites.has(trackId), [favorites]);

  const addToRecentlyPlayed = useCallback((trackId: string) => {
    if (user) {
      supabase.from('recently_played').insert({ track_id: trackId, user_id: user.id }).then(() => {});
    }
    setRecentlyPlayed((prev) => [trackId, ...prev.filter((id) => id !== trackId)].slice(0, 20));
  }, [user]);

  const playQueueFromIndex = useCallback((index: number) => {
    if (index < 0 || index >= queue.length) return;
    setQueueIndex(index);
    setCurrentTrack(queue[index]);
    setProgress(0);
    if (audioRef.current) {
      audioRef.current.src = queue[index].audio || '';
      audioRef.current.play();
    }
  }, [queue]);

  const removeFromQueue = useCallback((index: number) => {
    setQueue((q) => q.filter((_, i) => i !== index));
  }, []);

  const value: PlayerContextValue = {
    currentTrack,
    queue,
    queueIndex,
    isPlaying,
    progress,
    duration: currentTrack?.duration ?? duration,
    volume,
    shuffle,
    repeat,
    favorites,
    recentlyPlayed,
    showFullPlayer,
    showQueue,
    showLyrics,
    playTrack,
    togglePlay,
    next,
    prev,
    seek,
    setVolume,
    toggleShuffle,
    cycleRepeat,
    toggleFavorite,
    isFavorite,
    addToRecentlyPlayed,
    setShowFullPlayer,
    setShowQueue,
    setShowLyrics,
    playQueueFromIndex,
    removeFromQueue,
  };

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}
