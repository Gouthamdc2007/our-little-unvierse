import React, { useEffect } from 'react';
import { Heart, ArrowUp, Star } from 'lucide-react';
import { RELATIONSHIP_CONFIG } from '../data/relationship';
import type { TimeBreakdown } from '../types';

interface FooterProps {
  friendshipElapsed: TimeBreakdown;
  loveElapsed: TimeBreakdown;
}

export const Footer: React.FC<FooterProps> = ({ friendshipElapsed, loveElapsed }) => {
  const [showScrollTop, setShowScrollTop] = React.useState(false);
  const [scrollProgress, setScrollProgress] = React.useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) setScrollProgress((window.scrollY / totalScroll) * 100);
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative pt-16 pb-24 border-t border-violet-500/15 bg-black/30 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Scroll-to-top button */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-24 left-6 z-40 p-3 rounded-full glass-card
              border border-violet-400/30 shadow-lg shadow-violet-900/30
              text-violet-400 hover:text-violet-200 hover:scale-110 active:scale-95
              transition-all cursor-pointer group"
            aria-label="Scroll back to top"
          >
            <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
              <path className="text-white/10" strokeWidth="3" stroke="currentColor" fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path className="text-violet-400 transition-all duration-150"
                strokeDasharray={`${scrollProgress}, 100`}
                strokeWidth="3" strokeLinecap="round" stroke="currentColor" fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <ArrowUp className="w-4 h-4 text-violet-400 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </button>
        )}

        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-2">
          <Heart className="w-5 h-5 text-rose-400 fill-rose-400 animate-pulse" />
          <span className="font-serif-romantic text-xl font-bold text-galaxy-gradient">
            {RELATIONSHIP_CONFIG.title}
          </span>
          <Heart className="w-5 h-5 text-rose-400 fill-rose-400 animate-pulse" />
        </div>

        {/* Names */}
        <p className="text-sm font-semibold text-violet-300 mb-2">
          {RELATIONSHIP_CONFIG.partnerOneName} &amp; {RELATIONSHIP_CONFIG.partnerTwoName}
          <span className="block text-xs font-normal text-slate-400 mt-0.5">
            (Nana / Kanna &amp; Papa / Amu)
          </span>
        </p>

        {/* Tagline */}
        <p className="font-serif-romantic italic text-base sm:text-lg text-violet-300/80 max-w-md mx-auto mb-6">
          "{RELATIONSHIP_CONFIG.secondaryTagline}"
        </p>

        {/* Stat badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <div className="px-3.5 py-1.5 rounded-full bg-amber-950/50 border border-amber-500/30 text-xs font-semibold text-amber-300">
            🫂 {friendshipElapsed.totalDays.toLocaleString()} Days of Friendship
          </div>
          <div className="px-3.5 py-1.5 rounded-full bg-rose-950/50 border border-rose-500/30 text-xs font-semibold text-rose-300">
            💜 {loveElapsed.totalDays.toLocaleString()} Days of Love
          </div>
          <div className="px-3.5 py-1.5 rounded-full bg-violet-950/50 border border-violet-500/30 text-xs font-semibold text-violet-300">
            ✨ Endless Happiness Ahead
          </div>
        </div>

        {/* Copyright */}
        <div className="text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-center gap-2">
          <span>Crafted with all my heart by Nana (Goutham) for his beloved Papa (Thulasi).</span>
          <span className="hidden sm:inline">·</span>
          <span className="flex items-center gap-1 font-semibold text-violet-400">
            <span>Made with endless love</span>
            <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400 animate-bounce" />
          </span>
        </div>

        <p className="text-[11px] text-slate-600 mt-3 flex items-center justify-center gap-1">
          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
          <span>Our Love Story — Forever &amp; Always</span>
          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
        </p>
      </div>
    </footer>
  );
};
