import React, { useState, useEffect } from 'react';
import { Heart, ArrowUp, Sparkles } from 'lucide-react';
import { RELATIONSHIP_CONFIG } from '../data/relationship';
import type { TimeBreakdown } from '../types';

interface FooterProps {
  friendshipElapsed: TimeBreakdown;
  loveElapsed: TimeBreakdown;
}

export const Footer: React.FC<FooterProps> = ({ friendshipElapsed, loveElapsed }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative pt-16 pb-24 border-t border-rose-100 dark:border-rose-950/60 bg-white/40 dark:bg-[#0c0817]/40 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Floating Heart Button to return to top */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-6 left-6 z-40 p-3 rounded-full glass-card border border-rose-200/80 dark:border-rose-900/60 shadow-lg text-rose-500 hover:text-rose-600 hover:scale-110 active:scale-95 transition-all cursor-pointer group"
            aria-label="Scroll back to top"
            title="Return to top"
          >
            {/* Circular Progress Ring */}
            <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-gray-200 dark:text-gray-700"
                strokeWidth="3"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-rose-500 transition-all duration-150"
                strokeDasharray={`${scrollProgress}, 100`}
                strokeWidth="3"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <ArrowUp className="w-4 h-4 text-rose-500 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </button>
        )}

        {/* Central Logo */}
        <div className="flex items-center justify-center gap-2 mb-2">
          <Heart className="w-5 h-5 text-rose-500 fill-rose-500 animate-pulse" />
          <span className="font-serif-romantic text-xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 dark:from-rose-400 dark:to-purple-300 bg-clip-text text-transparent">
            {RELATIONSHIP_CONFIG.title}
          </span>
        </div>

        {/* Dedicated Names Subtitle */}
        <p className="text-sm font-semibold text-rose-600 dark:text-rose-400 mb-2">
          {RELATIONSHIP_CONFIG.partnerOneName} & {RELATIONSHIP_CONFIG.partnerTwoName}
          <span className="block text-xs font-normal text-gray-500 dark:text-gray-400 mt-0.5">
            ({RELATIONSHIP_CONFIG.coupleNicknames} • Kanna & Amu)
          </span>
        </p>

        {/* Tagline */}
        <p className="font-serif-romantic italic text-base sm:text-lg text-rose-800/80 dark:text-rose-200/80 max-w-md mx-auto mb-6">
          "{RELATIONSHIP_CONFIG.secondaryTagline}"
        </p>

        {/* Quick Relationship Stats Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <div className="px-3.5 py-1.5 rounded-full bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900/40 text-xs font-semibold text-rose-700 dark:text-rose-300">
            🤝 {friendshipElapsed.totalDays.toLocaleString()} Days of Friendship
          </div>
          <div className="px-3.5 py-1.5 rounded-full bg-purple-50 dark:bg-purple-950/50 border border-purple-200 dark:border-purple-900/40 text-xs font-semibold text-purple-700 dark:text-purple-300">
            ❤️ {loveElapsed.totalDays.toLocaleString()} Days of Love
          </div>
          <div className="px-3.5 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-900/40 text-xs font-semibold text-amber-700 dark:text-amber-300">
            ✨ Endless Happiness Ahead
          </div>
        </div>

        {/* Copyright & Made with Love */}
        <div className="text-xs text-gray-500 dark:text-gray-400 flex flex-col sm:flex-row items-center justify-center gap-2">
          <span>
            Crafted with all my heart by Nana (Goutham) for his beloved Papa (Thulasi).
          </span>
          <span className="hidden sm:inline">•</span>
          <span className="flex items-center gap-1 font-semibold text-rose-600 dark:text-rose-400">
            <span>Made with endless love</span>
            <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500 animate-bounce" />
          </span>
        </div>

        <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-3 flex items-center justify-center gap-1">
          <Sparkles className="w-3 h-3 text-amber-400" />
          <span>Our Love Story — Forever & Always</span>
        </p>
      </div>
    </footer>
  );
};
