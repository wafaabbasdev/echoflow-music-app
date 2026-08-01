import { useRef, useState, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';

interface MouseLightProps {
  children: ReactNode;
  className?: string;
  color?: string;
}

/** A container that renders a soft light following the mouse position. */
export function MouseLight({ children, className = '', color = 'rgba(124,58,237,0.25)' }: MouseLightProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const [active, setActive] = useState(false);

  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        mx.set(((e.clientX - rect.left) / rect.width) * 100);
        my.set(((e.clientY - rect.top) / rect.height) * 100);
        setActive(true);
      }}
      onMouseLeave={() => setActive(false)}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: active ? 1 : 0,
          background: useMotionTemplate`radial-gradient(circle at ${sx}% ${sy}%, ${color} 0%, transparent 50%)`,
        }}
      />
      {children}
    </div>
  );
}
