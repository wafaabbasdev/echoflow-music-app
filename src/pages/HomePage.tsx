import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Play, Pause, Sparkles, TrendingUp } from 'lucide-react';
import { usePlayer } from '@/context/PlayerContext';
import { tracks, trendingTracks, newReleases, albums, playlists, artists, heroImages, formatPlays } from '@/data/music';
import { TrackCard } from '@/components/TrackCard';
import { AlbumCard } from '@/components/AlbumCard';
import { PlaylistCard } from '@/components/PlaylistCard';
import { ArtistCard } from '@/components/ArtistCard';
import { FloatingParticles } from '@/components/FloatingParticles';
import type { PageId } from '@/components/Sidebar';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { playTrack } = usePlayer();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const featured = tracks[3];
  const quickPicks = trendingTracks.slice(0, 6);

  return (
    <div className="space-y-12 pb-6">
      {/* Hero */}
      <motion.div ref={heroRef} className="relative h-[60vh] min-h-[420px] overflow-hidden rounded-3xl">
        <motion.div style={{ y: heroY, scale: heroScale }} className="absolute inset-0">
          <img src={heroImages.concert1} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
        </motion.div>

        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-secondary/15 px-3 py-1.5 text-xs font-medium text-secondary"
          >
            <Sparkles size={14} /> Featured Today
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="max-w-2xl text-4xl font-bold leading-tight sm:text-6xl"
          >
            Feel Every <span className="text-gradient">Beat</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-3 max-w-lg text-sm text-subtext sm:text-base"
          >
            Stream the world's best music. Discover new artists, curated playlists, and immersive sound — all in one place.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => playTrack(featured.id, trendingTracks.map((t) => t.id))}
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 font-semibold text-white shadow-glow"
            >
              <Play size={18} className="fill-white" /> Play Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('trending')}
              className="flex items-center gap-2 rounded-full glass px-6 py-3 font-semibold text-white"
            >
              <TrendingUp size={18} /> Trending
            </motion.button>
          </motion.div>
        </motion.div>

        <FloatingParticles count={10} />
      </motion.div>

      {/* Quick picks */}
      <Section title="Quick Picks" action={() => onNavigate('trending')}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {quickPicks.map((track, i) => (
            <QuickPickRow key={track.id} track={track} index={i} queueIds={quickPicks.map((t) => t.id)} />
          ))}
        </div>
      </Section>

      {/* Trending */}
      <Section title="Trending Now" action={() => onNavigate('trending')}>
        <HorizontalScroll>
          {trendingTracks.slice(0, 10).map((track, i) => (
            <div key={track.id} className="w-44 shrink-0 sm:w-52">
              <TrackCard track={track} index={i} queueIds={trendingTracks.map((t) => t.id)} />
            </div>
          ))}
        </HorizontalScroll>
      </Section>

      {/* New releases */}
      <Section title="New Releases" action={() => onNavigate('new')}>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {newReleases.slice(0, 6).map((track, i) => (
            <TrackCard key={track.id} track={track} index={i} queueIds={newReleases.map((t) => t.id)} />
          ))}
        </div>
      </Section>

      {/* Featured albums */}
      <Section title="Featured Albums" action={() => onNavigate('albums')}>
        <HorizontalScroll>
          {albums.slice(0, 8).map((album, i) => (
            <div key={album.id} className="w-44 shrink-0 sm:w-52">
              <AlbumCard album={album} index={i} />
            </div>
          ))}
        </HorizontalScroll>
      </Section>

      {/* Featured playlists */}
      <Section title="Curated Playlists" action={() => onNavigate('playlists')}>
        <HorizontalScroll>
          {playlists.slice(0, 6).map((playlist, i) => (
            <div key={playlist.id} className="w-44 shrink-0 sm:w-52">
              <PlaylistCard playlist={playlist} index={i} />
            </div>
          ))}
        </HorizontalScroll>
      </Section>

      {/* Top artists */}
      <Section title="Top Artists" action={() => onNavigate('artists')}>
        <HorizontalScroll>
          {artists.slice(0, 8).map((artist, i) => (
            <div key={artist.id} className="w-36 shrink-0 sm:w-44">
              <ArtistCard artist={artist} index={i} />
            </div>
          ))}
        </HorizontalScroll>
      </Section>
    </div>
  );
}

function Section({ title, children, action }: { title: string; children: React.ReactNode; action?: () => void }) {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between px-1">
        <h2 className="text-xl font-bold text-white sm:text-2xl">{title}</h2>
        {action && (
          <button onClick={action} className="text-sm text-subtext hover:text-secondary transition-colors">
            See all →
          </button>
        )}
      </div>
      {children}
    </section>
  );
}

function HorizontalScroll({ children }: { children: React.ReactNode }) {
  return (
    <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
      {children}
    </div>
  );
}

function QuickPickRow({ track, index, queueIds }: { track: typeof tracks[0]; index: number; queueIds: string[] }) {
  const { currentTrack, isPlaying, playTrack, togglePlay } = usePlayer();
  const isCurrent = currentTrack?.id === track.id;
  const isCurrentPlaying = isCurrent && isPlaying;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      onClick={() => (isCurrent ? togglePlay() : playTrack(track.id, queueIds))}
      className="group flex cursor-pointer items-center gap-3 rounded-2xl glass p-2 transition-all hover:bg-white/5"
    >
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
        <img src={track.cover} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
          {isCurrentPlaying ? <Pause size={18} className="fill-white text-white" /> : <Play size={18} className="fill-white text-white" />}
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <h4 className={`truncate text-sm font-semibold ${isCurrent ? 'text-secondary' : 'text-white'}`}>{track.title}</h4>
        <p className="truncate text-xs text-subtext">{track.artist}</p>
      </div>
      <span className="pr-2 text-xs text-subtext">{formatPlays(track.plays)}</span>
    </motion.div>
  );
}
