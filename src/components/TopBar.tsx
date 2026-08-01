import { motion } from 'framer-motion';
import { Menu, Search as SearchIcon, Bell, ChevronLeft, ChevronRight } from 'lucide-react';
import { type PageId } from './Sidebar';

const pageTitles: Record<PageId, string> = {
  home: 'Home',
  trending: 'Trending',
  new: 'New Releases',
  albums: 'Albums',
  artists: 'Artists',
  playlists: 'Playlists',
  search: 'Search',
  favorites: 'Favorites',
  recent: 'Recently Played',
  profile: 'Profile',
  settings: 'Settings',
};

interface TopBarProps {
  page: PageId;
  onOpenMobileSidebar: () => void;
  onNavigate: (page: PageId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export function TopBar({ page, onOpenMobileSidebar, onNavigate, searchQuery, onSearchChange }: TopBarProps) {
  return (
    <div className="sticky top-0 z-30 flex items-center gap-3 px-4 py-4 sm:px-6">
      <div className="glass flex items-center gap-2 rounded-full px-4 py-3 shadow-card">
        <button onClick={onOpenMobileSidebar} className="text-subtext hover:text-white lg:hidden">
          <Menu size={20} />
        </button>
        <button className="hidden text-subtext hover:text-white lg:block">
          <ChevronLeft size={20} />
        </button>
        <button className="hidden text-subtext hover:text-white lg:block">
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Search */}
      <div className="glass flex flex-1 items-center gap-3 rounded-full px-5 py-3 shadow-card transition-all focus-within:border-primary/40">
        <SearchIcon size={18} className="text-subtext" />
        <input
          value={searchQuery}
          onChange={(e) => {
            onSearchChange(e.target.value);
            if (e.target.value && page !== 'search') onNavigate('search');
          }}
          placeholder="Search songs, artists, albums..."
          className="w-full bg-transparent text-sm text-white placeholder:text-subtext focus:outline-none"
        />
        {searchQuery && (
          <button onClick={() => onSearchChange('')} className="text-subtext hover:text-white">
            ×
          </button>
        )}
      </div>

      <button className="glass relative flex h-11 w-11 items-center justify-center rounded-full text-subtext shadow-card hover:text-white">
        <Bell size={18} />
        <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-secondary shadow-glow-cyan" />
      </button>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onNavigate('profile')}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-sm font-bold text-white shadow-glow"
      >
        E
      </motion.button>
    </div>
  );
}
