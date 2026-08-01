import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  TrendingUp,
  Sparkles,
  Disc3,
  Mic2,
  ListMusic,
  Search,
  Heart,
  Clock,
  User,
  Settings,
  Music,
  X,
} from 'lucide-react';
import { type ReactNode } from 'react';

export type PageId =
  | 'home' | 'trending' | 'new' | 'albums' | 'artists'
  | 'playlists' | 'search' | 'favorites' | 'recent' | 'profile' | 'settings';

interface NavItem {
  id: PageId;
  label: string;
  icon: ReactNode;
}

const mainNav: NavItem[] = [
  { id: 'home', label: 'Home', icon: <Home size={20} /> },
  { id: 'search', label: 'Search', icon: <Search size={20} /> },
  { id: 'trending', label: 'Trending', icon: <TrendingUp size={20} /> },
  { id: 'new', label: 'New Releases', icon: <Sparkles size={20} /> },
];

const libraryNav: NavItem[] = [
  { id: 'albums', label: 'Albums', icon: <Disc3 size={20} /> },
  { id: 'artists', label: 'Artists', icon: <Mic2 size={20} /> },
  { id: 'playlists', label: 'Playlists', icon: <ListMusic size={20} /> },
];

const personalNav: NavItem[] = [
  { id: 'favorites', label: 'Favorites', icon: <Heart size={20} /> },
  { id: 'recent', label: 'Recently Played', icon: <Clock size={20} /> },
  { id: 'profile', label: 'Profile', icon: <User size={20} /> },
  { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
];

interface SidebarProps {
  current: PageId;
  onNavigate: (page: PageId) => void;
  onLogout: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({ current, onNavigate, onLogout, mobileOpen, onCloseMobile }: SidebarProps) {
  const content = (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-glow">
            <Music size={18} className="text-white" />
          </div>
          <span className="text-lg font-bold">
            Echo<span className="text-gradient">Flow</span>
          </span>
        </div>
        <button onClick={onCloseMobile} className="text-subtext hover:text-white lg:hidden">
          <X size={20} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 no-scrollbar">
        <NavSection items={mainNav} current={current} onNavigate={onNavigate} />
        <NavSection title="Library" items={libraryNav} current={current} onNavigate={onNavigate} />
        <NavSection title="Personal" items={personalNav} current={current} onNavigate={onNavigate} />
      </nav>

      {/* Logout */}
      <div className="p-3">
        <button
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-subtext transition-colors hover:bg-white/5 hover:text-white"
        >
          <Settings size={20} />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="glass m-3 mr-0 h-[calc(100vh-1.5rem)] rounded-3xl">
          {content}
        </div>
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 z-50 h-full w-72 lg:hidden"
            >
              <div className="glass-strong h-full rounded-r-3xl">
                {content}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function NavSection({
  items,
  current,
  onNavigate,
  title,
}: {
  items: NavItem[];
  current: PageId;
  onNavigate: (p: PageId) => void;
  title?: string;
}) {
  return (
    <div className="mb-4">
      {title && (
        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-subtext/70">{title}</p>
      )}
      <div className="space-y-1">
        {items.map((item) => {
          const active = current === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                active ? 'text-white' : 'text-subtext hover:text-white'
              }`}
            >
              {active && (
                <motion.div
                  layoutId="sidebarActive"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/30 to-accent/20 border border-primary/30"
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}
              <span className={`relative z-10 ${active ? 'text-secondary' : ''}`}>{item.icon}</span>
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
