import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { newReleases } from '@/data/music';
import { TrackCard } from '@/components/TrackCard';

export function NewReleasesPage() {
  const queueIds = newReleases.map((t) => t.id);

  return (
    <div className="space-y-6 pb-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-glow">
          <Sparkles size={24} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">New Releases</h1>
          <p className="text-sm text-subtext">Fresh tracks dropping in 2026</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {newReleases.map((track, i) => (
          <TrackCard key={track.id} track={track} index={i} queueIds={queueIds} />
        ))}
      </div>
    </div>
  );
}
