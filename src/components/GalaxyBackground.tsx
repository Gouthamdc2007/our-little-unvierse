import React, { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  alphaSpeed: number;
  twinkleOffset: number;
}

interface NebulaOrb {
  x: number;
  y: number;
  r: number;
  color: string;
  alpha: number;
  drift: number;
  driftPhase: number;
}

export const GalaxyBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let t = 0;

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Generate stars
    const STAR_COUNT = Math.min(280, Math.floor((w * h) / 5000));
    const stars: Star[] = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.5 + 0.3,
      alpha: Math.random() * 0.6 + 0.3,
      alphaSpeed: (Math.random() * 0.008 + 0.003) * (Math.random() > 0.5 ? 1 : -1),
      twinkleOffset: Math.random() * Math.PI * 2,
    }));

    // A few larger "special" stars
    const brightStars: Star[] = Array.from({ length: 20 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2 + 1.5,
      alpha: Math.random() * 0.5 + 0.5,
      alphaSpeed: (Math.random() * 0.012 + 0.004) * (Math.random() > 0.5 ? 1 : -1),
      twinkleOffset: Math.random() * Math.PI * 2,
    }));

    // Nebula orbs
    const nebulae: NebulaOrb[] = [
      { x: w * 0.15, y: h * 0.25, r: 280, color: 'rgba(109,40,217,', alpha: 0.14, drift: 20, driftPhase: 0 },
      { x: w * 0.8,  y: h * 0.15, r: 220, color: 'rgba(236,72,153,',  alpha: 0.11, drift: 15, driftPhase: 1 },
      { x: w * 0.6,  y: h * 0.75, r: 320, color: 'rgba(139,92,246,',  alpha: 0.12, drift: 25, driftPhase: 2 },
      { x: w * 0.1,  y: h * 0.8,  r: 200, color: 'rgba(76,29,149,',   alpha: 0.15, drift: 18, driftPhase: 3 },
    ];

    const drawNebulae = () => {
      nebulae.forEach((n) => {
        const dx = Math.sin(t * 0.0003 + n.driftPhase) * n.drift;
        const dy = Math.cos(t * 0.0004 + n.driftPhase) * n.drift;
        const grad = ctx.createRadialGradient(n.x + dx, n.y + dy, 0, n.x + dx, n.y + dy, n.r);
        grad.addColorStop(0, `${n.color}${n.alpha})`);
        grad.addColorStop(0.5, `${n.color}${n.alpha * 0.5})`);
        grad.addColorStop(1, `${n.color}0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(n.x + dx, n.y + dy, n.r, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const drawStars = (list: Star[]) => {
      list.forEach((s) => {
        const a = reducedMotion
          ? s.alpha
          : 0.5 + 0.5 * Math.sin(t * 0.001 + s.twinkleOffset);
        ctx.globalAlpha = Math.max(0.1, Math.min(1, a));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = '#e2e8f0';
        ctx.fill();
      });
    };

    const drawBrightStars = (list: Star[]) => {
      list.forEach((s) => {
        const a = reducedMotion
          ? s.alpha
          : 0.6 + 0.4 * Math.sin(t * 0.0015 + s.twinkleOffset);
        ctx.globalAlpha = Math.max(0.2, Math.min(1, a));

        // Glow halo
        const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 6);
        grad.addColorStop(0, 'rgba(240,171,252,0.8)');
        grad.addColorStop(0.4, 'rgba(167,139,250,0.3)');
        grad.addColorStop(1, 'rgba(167,139,250,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 6, 0, Math.PI * 2);
        ctx.fill();

        // Core
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const render = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = 1;

      drawNebulae();
      ctx.globalAlpha = 1;
      drawStars(stars);
      drawBrightStars(brightStars);

      ctx.globalAlpha = 1;
      if (!reducedMotion) t++;
      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  );
};
