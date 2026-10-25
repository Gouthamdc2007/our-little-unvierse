import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Heart, Sparkles, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

/**
 * GalacticReveal — final section of the website.
 * A dramatic galaxy-themed final romantic reveal with animated heart,
 * constellation burst, and a customizable final message.
 */

const FINAL_MESSAGE = {
  title: 'You Are My Universe',
  subtitle: 'And in the vast infinity of space and time, I am endlessly grateful this universe brought me to you.',
  confession: `Thulasi (Papa, Amu) — you are not just part of my world. 
You ARE my world. 

From the first message we exchanged on January 10, 2026, 
to the beautiful truth of March 4, 2026, and every single day since — 
you have made my little corner of the universe 
infinitely more beautiful, warm, and worth exploring.

Thank you for being my best friend, my love, and my home.

This website is just a small token — a galaxy built 
entirely out of love, for the most extraordinary star I've ever found.`,
  quote: '"In all the universe, across all the stars and galaxies, there is no place I would rather be than right next to you."',
  signature: 'With my whole heart, always — Nana (Kanna) ❤️',
};

function triggerGalacticConfetti() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#a78bfa', '#f0abfc', '#fbbf24', '#60a5fa', '#fb7185', '#ffffff'];
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors });
    setTimeout(() => confetti({ particleCount: 80, spread: 120, origin: { y: 0.5 }, colors }), 400);
    setTimeout(() => confetti({ particleCount: 60, spread: 60, origin: { y: 0.7 }, colors }), 800);
  } catch { /* ignore */ }
}

export const GalacticReveal: React.FC = () => {
  const [revealed, setRevealed] = useState(false);
  const [phase, setPhase] = useState(0); // 0=idle, 1=animating, 2=revealed
  const sectionRef = useRef<HTMLElement>(null);

  // Intersection observer to trigger entrance
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('section-visible');
          el.classList.remove('section-hidden');
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleReveal = () => {
    if (phase !== 0) return;
    setPhase(1);
    setTimeout(() => {
      setRevealed(true);
      setPhase(2);
      triggerGalacticConfetti();
    }, 800);
  };

  const handleReplay = () => {
    setRevealed(false);
    setPhase(0);
    setTimeout(() => {
      handleReveal();
    }, 300);
  };

  const stars = useMemo(() => Array.from({ length: 12 }, (_, i) => ({
    angle: (i / 12) * Math.PI * 2,
    r: 80 + (i * 7) % 40,
    size: 3 + (i % 4),
    delay: i * 80,
  })), []);

  return (
    <section
      ref={sectionRef}
      id="galactic-reveal"
      className="section-hidden py-24 px-4 sm:px-6 lg:px-8 relative"
    >
      {/* Background nebula */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/20 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-violet-800/8 blur-[120px] animate-soft-glow" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Header badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold
          bg-violet-950/60 border border-violet-400/30 text-violet-300 shadow-lg mb-6">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>The Final Chapter of Our Universe</span>
        </div>

        <h2 className="font-serif-romantic text-3xl sm:text-5xl font-bold mb-4 text-galaxy-gradient">
          A Message Written in Starlight
        </h2>
        <p className="text-base sm:text-lg text-violet-300/80 max-w-xl mx-auto mb-12">
          The universe has infinite stories. This one is my favorite.
        </p>

        {!revealed ? (
          /* Pre-reveal state */
          <div className="flex flex-col items-center">
            {/* Pulsing galaxy heart */}
            <div className="relative mb-10 cursor-pointer group" onClick={handleReveal}>
              {/* Ripple rings */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {[0, 0.4, 0.8].map((delay, i) => (
                  <div
                    key={i}
                    className="absolute w-36 h-36 rounded-full border border-violet-400/30 animate-ripple"
                    style={{ animationDelay: `${delay}s` }}
                  />
                ))}
              </div>

              {/* Orbiting mini-stars */}
              {stars.slice(0, 6).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-amber-300"
                  style={{
                    top: '50%',
                    left: '50%',
                    transform: `rotate(${(i/6)*360}deg) translateX(72px) translateY(-50%)`,
                    animation: `galaxyOrbit ${12 + i * 2}s linear infinite`,
                    animationDelay: `${i * 0.5}s`,
                    boxShadow: '0 0 8px 2px rgba(251,191,36,0.6)',
                  }}
                />
              ))}

              {/* Main heart */}
              <div
                className={`relative w-36 h-36 rounded-full
                  bg-gradient-to-tr from-violet-600 via-purple-500 to-pink-500
                  flex items-center justify-center
                  shadow-[0_0_60px_rgba(139,92,246,0.8),0_0_120px_rgba(139,92,246,0.4)]
                  transition-all duration-300
                  group-hover:shadow-[0_0_80px_rgba(240,171,252,0.9),0_0_160px_rgba(139,92,246,0.6)]
                  group-hover:scale-105
                  ${phase === 1 ? 'animate-pulse scale-110' : 'animate-gentle-float'}`}
              >
                <Heart className="w-16 h-16 text-white fill-white drop-shadow-xl animate-heart-pulse" />
              </div>
            </div>

            <p className="text-sm text-slate-400 mb-6 italic">
              Tap the heart to reveal your final message from the universe ✨
            </p>

            <button
              onClick={handleReveal}
              disabled={phase !== 0}
              className="px-10 py-4 rounded-full font-semibold text-white
                bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600
                hover:from-violet-500 hover:to-pink-500
                shadow-xl shadow-violet-700/50 hover:shadow-violet-500/60
                transform hover:-translate-y-1 active:translate-y-0
                transition-all duration-300 cursor-pointer
                disabled:opacity-50 disabled:cursor-not-allowed
                flex items-center gap-3 mx-auto"
            >
              <Star className="w-5 h-5 fill-amber-300 text-amber-300" />
              <span>Reveal My Universe</span>
              <Star className="w-5 h-5 fill-amber-300 text-amber-300" />
            </button>
          </div>
        ) : (
          /* Revealed state */
          <div className="animate-letter-reveal space-y-8">
            {/* Glowing heart */}
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-violet-600 to-pink-500
                flex items-center justify-center
                shadow-[0_0_50px_rgba(139,92,246,0.9),0_0_100px_rgba(139,92,246,0.5)]
                animate-cosmic-pulse">
                <Heart className="w-10 h-10 text-white fill-white" />
              </div>
            </div>

            {/* Title */}
            <div>
              <h3 className="font-serif-romantic text-3xl sm:text-4xl font-bold text-galaxy-gradient mb-3">
                {FINAL_MESSAGE.title}
              </h3>
              <p className="text-base sm:text-lg text-violet-300/90 italic max-w-xl mx-auto">
                {FINAL_MESSAGE.subtitle}
              </p>
            </div>

            {/* Confession card */}
            <div className="glass-card rounded-3xl p-7 sm:p-10 text-left border border-violet-400/25
              shadow-[0_0_40px_rgba(109,40,217,0.25)]">
              <pre className="font-serif-romantic text-sm sm:text-base text-slate-300 leading-relaxed whitespace-pre-wrap">
                {FINAL_MESSAGE.confession}
              </pre>
            </div>

            {/* Quote */}
            <div className="px-6 py-5 rounded-2xl bg-violet-950/40 border border-violet-400/20">
              <p className="font-serif-romantic text-lg sm:text-xl font-bold text-violet-200 italic">
                {FINAL_MESSAGE.quote}
              </p>
            </div>

            {/* Signature */}
            <div className="text-right">
              <span className="font-signature-romantic text-3xl sm:text-4xl text-rose-400 drop-shadow-lg">
                {FINAL_MESSAGE.signature}
              </span>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={triggerGalacticConfetti}
                className="px-6 py-2.5 rounded-full text-sm font-semibold
                  text-violet-300 bg-violet-950/60 border border-violet-400/30
                  hover:bg-violet-900/60 transition-all cursor-pointer flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                Celebrate Again! 🎉
              </button>
              <button
                onClick={handleReplay}
                className="px-6 py-2.5 rounded-full text-sm font-semibold
                  text-white bg-gradient-to-r from-violet-600 to-pink-600
                  hover:from-violet-500 hover:to-pink-500
                  shadow-md cursor-pointer transition-all flex items-center gap-2"
              >
                <Heart className="w-4 h-4 fill-white" />
                Replay the Reveal
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
