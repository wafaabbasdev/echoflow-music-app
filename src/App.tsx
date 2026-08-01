import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { PlayerProvider } from '@/context/PlayerContext';
import { PlaylistProvider } from '@/context/PlaylistContext';
import { UIProvider, useUI } from '@/context/UIContext';
import { AddToPlaylistModal } from '@/components/AddToPlaylistModal';
import { SplashScreen } from '@/components/SplashScreen';
import { AuthScreen } from '@/components/AuthScreen';
import { Sidebar, type PageId } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { MiniPlayer } from '@/components/MiniPlayer';
import { CursorGlow } from '@/components/CursorGlow';
import { HomePage } from '@/pages/HomePage';
import { TrendingPage } from '@/pages/TrendingPage';
import { NewReleasesPage } from '@/pages/NewReleasesPage';
import { AlbumsPage } from '@/pages/AlbumsPage';
import { ArtistsPage } from '@/pages/ArtistsPage';
import { PlaylistsPage } from '@/pages/PlaylistsPage';
import { SearchPage } from '@/pages/SearchPage';
import { FavoritesPage } from '@/pages/FavoritesPage';
import { RecentPage } from '@/pages/RecentPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { SettingsPage } from '@/pages/SettingsPage';

type AppState = 'splash' | 'loading' | 'ready';

function AppContent() {
  const { user, loading, signOut } = useAuth();
  const [appState, setAppState] = useState<AppState>('splash');
  const [page, setPage] = useState<PageId>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    if (appState === 'splash') return;
    if (!loading) setAppState('ready');
  }, [loading, appState]);

  const handleNavigate = (p: PageId) => {
    setPage(p);
    setMobileSidebarOpen(false);
    const main = document.getElementById('main-scroll');
    if (main) main.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = async () => {
    await signOut();
    setPage('home');
  };

  if (appState === 'splash') {
    return (
      <>
        <CursorGlow />
        <SplashScreen onComplete={() => setAppState('loading')} />
      </>
    );
  }

  if (loading || appState === 'loading') {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <motion.div
          className="h-10 w-10 rounded-full border-2 border-white/20 border-t-primary"
          animate={{ rotate: 360 }}
          transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
        />
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <CursorGlow />
        <AuthScreen />
      </>
    );
  }

  return (
    <PlayerProvider>
      <PlaylistProvider>
      <UIProvider>
      <CursorGlow />
      <div className="flex h-screen overflow-hidden bg-background">
        {/* Ambient background gradient */}
        <div className="pointer-events-none fixed inset-0 z-0">
          <motion.div
            className="absolute inset-0 opacity-30"
            animate={{
              background: [
                'radial-gradient(circle at 15% 20%, rgba(124,58,237,0.15) 0%, transparent 40%)',
                'radial-gradient(circle at 85% 80%, rgba(34,211,238,0.12) 0%, transparent 40%)',
                'radial-gradient(circle at 50% 50%, rgba(168,85,247,0.1) 0%, transparent 40%)',
                'radial-gradient(circle at 15% 20%, rgba(124,58,237,0.15) 0%, transparent 40%)',
              ],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <Sidebar
          current={page}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        <div className="relative z-10 flex flex-1 flex-col overflow-hidden">
          <TopBar
            page={page}
            onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
            onNavigate={handleNavigate}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          <main id="main-scroll" className="flex-1 overflow-y-auto px-4 pb-32 sm:px-6 lg:pb-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={page}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                {page === 'home' && <HomePage onNavigate={handleNavigate} />}
                {page === 'trending' && <TrendingPage />}
                {page === 'new' && <NewReleasesPage />}
                {page === 'albums' && <AlbumsPage />}
                {page === 'artists' && <ArtistsPage />}
                {page === 'playlists' && <PlaylistsPage />}
                {page === 'search' && <SearchPage query={searchQuery} onQueryChange={setSearchQuery} />}
                {page === 'favorites' && <FavoritesPage />}
                {page === 'recent' && <RecentPage />}
                {page === 'profile' && <ProfilePage userEmail={user.email || ''} />}
                {page === 'settings' && <SettingsPage />}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>

        <MiniPlayer />
        <AddToPlaylistModalWrapper />
      </div>
      </UIProvider>
      </PlaylistProvider>
    </PlayerProvider>
  );
}

function AddToPlaylistModalWrapper() {
  const { addToPlaylistTrackId, hideAddToPlaylist } = useUI();
  return (
    <AddToPlaylistModal
      show={addToPlaylistTrackId !== null}
      onClose={hideAddToPlaylist}
      trackId={addToPlaylistTrackId}
    />
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
