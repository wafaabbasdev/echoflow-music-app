import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return Math.min(100, p + Math.random() * 12 + 4);
      });
    }, 120);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
    >
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0 opacity-40"
        animate={{
          background: [
            'radial-gradient(circle at 30% 40%, #7C3AED 0%, transparent 50%)',
            'radial-gradient(circle at 70% 60%, #22D3EE 0%, transparent 50%)',
            'radial-gradient(circle at 50% 50%, #A855F7 0%, transparent 50%)',
            'radial-gradient(circle at 30% 40%, #7C3AED 0%, transparent 50%)',
          ],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Floating rings */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-white/10"
          style={{ width: 200 + i * 120, height: 200 + i * 120 }}
          animate={{ rotate: 360, scale: [1, 1.05, 1] }}
          transition={{ duration: 10 + i * 4, repeat: Infinity, ease: 'linear' }}
        />
      ))}

      {/* Logo */}
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
          className="relative mb-8 flex h-24 w-24 items-center justify-center"
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary to-accent opacity-50 blur-2xl" />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-primary to-accent shadow-glow">
            {/* Sound wave icon */}
            <div className="flex items-end gap-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.span
                  key={i}
                  className="w-1.5 rounded-full bg-white"
                  animate={{ height: [8, 28, 8] }}
                  transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.1 }}
                />
              ))}
            </div>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-4xl font-bold tracking-tight"
        >
          Echo<span className="text-gradient">Flow</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-2 text-sm text-subtext"
        >
          Feel Every Beat
        </motion.p>

        {/* Progress bar */}
        <div className="mt-10 h-1 w-48 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-secondary"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-3 text-xs text-subtext">{Math.round(progress)}%</p>
      </div>
    </motion.div>
  );
}
