import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CursorGlow() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 120, damping: 20, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 120, damping: 20, mass: 0.3 });
  const enabled = useRef(false);

  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;
    enabled.current = true;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [x, y]);

  if (!enabled.current) return null;

  return (
    <motion.div
      className="pointer-events-none fixed z-[9999] h-[400px] w-[400px] rounded-full"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
        background:
          'radial-gradient(circle, rgba(124,58,237,0.12) 0%, rgba(34,211,238,0.06) 40%, transparent 70%)',
        mixBlendMode: 'screen',
      }}
    />
  );
}
