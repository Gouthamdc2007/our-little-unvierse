import React, { useEffect, useState } from 'react';

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  char: string;
}

export const SparkleCursor: React.FC = () => {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const [isTouchDevice] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const touchCheck = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return touchCheck || reducedMotion;
  });

  useEffect(() => {
    if (isTouchDevice) return;

    const chars = ['✨', '💖', '⭐', '🌸', '💫'];
    const colors = ['#f43f5e', '#ec4899', '#f59e0b', '#d946ef', '#fb7185'];
    let counter = 0;
    let lastTime = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastTime < 50) return; // Throttle to maintain 60fps performance
      lastTime = now;

      counter++;
      const newSparkle: Sparkle = {
        id: counter,
        x: e.clientX,
        y: e.clientY,
        size: Math.floor(Math.random() * 8) + 12,
        color: colors[Math.floor(Math.random() * colors.length)],
        char: chars[Math.floor(Math.random() * chars.length)],
      };

      setSparkles((prev) => [...prev.slice(-12), newSparkle]);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const cleanupInterval = setInterval(() => {
      setSparkles((prev) => (prev.length > 0 ? prev.slice(1) : []));
    }, 120);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(cleanupInterval);
    };
  }, [isTouchDevice]);

  if (isTouchDevice || sparkles.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {sparkles.map((s) => (
        <span
          key={s.id}
          className="absolute -translate-x-1/2 -translate-y-1/2 select-none transition-all duration-700 ease-out animate-pulse"
          style={{
            left: `${s.x}px`,
            top: `${s.y}px`,
            fontSize: `${s.size}px`,
            opacity: 0.85,
            textShadow: `0 0 8px ${s.color}`,
          }}
        >
          {s.char}
        </span>
      ))}
    </div>
  );
};
