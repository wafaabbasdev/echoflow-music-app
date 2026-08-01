import { motion, AnimatePresence } from 'framer-motion';
import { Search as SearchIcon, X } from 'lucide-react';
import { tracks, albums, artists, playlists, allGenres } from '@/data/music';
import { TrackCard } from '@/components/TrackCard';
import { AlbumCard } from '@/components/AlbumCard';
import { ArtistCard } from '@/components/ArtistCard';
import { PlaylistCard } from '@/components/PlaylistCard';
import { useState, useMemo } from 'react';

interface SearchPageProps {
  query: string;
  onQueryChange: (q: string) => void;
}

export function SearchPage({ query, onQueryChange }: SearchPageProps) {
  const [genre, setGenre] = useState('All');

  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return { tracks: [], albums: [], artists: [], playlists: [] };
    const filteredTracks = tracks.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.artist.toLowerCase().includes(q) ||
        t.album.toLowerCase().includes(q) ||
        (genre !== 'All' ? t.genre === genre : true)
    );
    return {
      tracks: genre !== 'All' ? filteredTracks : tracks.filter((t) => t.title.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q)),
      albums: albums.filter((a) => a.title.toLowerCase().includes(q) || a.artist.toLowerCase().includes(q)),
      artists: artists.filter((a) => a.name.toLowerCase().includes(q)),
      playlists: playlists.filter((p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)),
    };
  }, [query, genre]);

  const hasResults = results.tracks.length || results.albums.length || results.artists.length || results.playlists.length;

  return (
    <div className="space-y-6 pb-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-glow">
          <SearchIcon size={24} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Search</h1>
          <p className="text-sm text-subtext">Find your next favorite track</p>
        </div>
      </motion.div>

      {/* Genre chips */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {allGenres.map((g) => (
          <button
            key={g}
            onClick={() => setGenre(g)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
              genre === g
                ? 'bg-gradient-to-r from-primary to-accent text-white shadow-glow'
                : 'glass text-subtext hover:text-white'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {!query.trim() ? (
        <BrowseAll />
      ) : !hasResults ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <SearchIcon size={48} className="text-subtext/50" />
          <p className="mt-4 text-lg font-semibold text-white">No results found</p>
          <p className="mt-1 text-sm text-subtext">Try a different search term or genre</p>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={query + genre}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            {results.tracks.length > 0 && (
              <section>
                <h2 className="mb-4 text-xl font-bold">Songs</h2>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                  {results.tracks.map((track, i) => (
                    <TrackCard key={track.id} track={track} index={i} queueIds={results.tracks.map((t) => t.id)} />
                  ))}
                </div>
              </section>
            )}

            {results.albums.length > 0 && (
              <section>
                <h2 className="mb-4 text-xl font-bold">Albums</h2>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                  {results.albums.map((album, i) => (
                    <AlbumCard key={album.id} album={album} index={i} />
                  ))}
                </div>
              </section>
            )}

            {results.artists.length > 0 && (
              <section>
                <h2 className="mb-4 text-xl font-bold">Artists</h2>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                  {results.artists.map((artist, i) => (
                    <ArtistCard key={artist.id} artist={artist} index={i} />
                  ))}
                </div>
              </section>
            )}

            {results.playlists.length > 0 && (
              <section>
                <h2 className="mb-4 text-xl font-bold">Playlists</h2>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                  {results.playlists.map((playlist, i) => (
                    <PlaylistCard key={playlist.id} playlist={playlist} index={i} />
                  ))}
                </div>
              </section>
            )}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}

function BrowseAll() {
  return (
    <div>
      <h2 className="mb-4 text-xl font-bold">Browse All</h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {allGenres.filter((g) => g !== 'All').map((g, i) => {
          const sample = tracks.find((t) => t.genre === g);
          if (!sample) return null;
          return (
            <motion.div
              key={g}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="relative aspect-square overflow-hidden rounded-2xl"
            >
              <img src={sample.cover} alt="" className="h-full w-full object-cover opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-accent/30" />
              <div className="absolute bottom-4 left-4">
                <h3 className="text-lg font-bold text-white">{g}</h3>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
