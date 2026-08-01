import { createContext, useContext, useState, type ReactNode } from 'react';

interface UIContextValue {
  addToPlaylistTrackId: string | null;
  showAddToPlaylist: (trackId: string) => void;
  hideAddToPlaylist: () => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export const useUI = () => {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used within UIProvider');
  return ctx;
};

export function UIProvider({ children }: { children: ReactNode }) {
  const [addToPlaylistTrackId, setAddToPlaylistTrackId] = useState<string | null>(null);

  const showAddToPlaylist = (trackId: string) => setAddToPlaylistTrackId(trackId);
  const hideAddToPlaylist = () => setAddToPlaylistTrackId(null);

  return (
    <UIContext.Provider value={{ addToPlaylistTrackId, showAddToPlaylist, hideAddToPlaylist }}>
      {children}
    </UIContext.Provider>
  );
}
