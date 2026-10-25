import React, { useState, useEffect, useCallback } from 'react';
import { X, Gift, Heart, Sparkles, Star, PartyPopper } from 'lucide-react';
import confetti from 'canvas-confetti';
import { RELATIONSHIP_CONFIG } from '../data/relationship';

interface SurpriseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SurpriseModal: React.FC<SurpriseModalProps> = ({ isOpen, onClose }) => {
  const [isRevealed, setIsRevealed] = useState(false);
  const surprise = RELATIONSHIP_CONFIG.surprise;

  const handleClose = useCallback(() => {
    setIsRevealed(false);
    onClose();
  }, [onClose]);

  // Handle escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  const triggerConfetti = () => {
    try {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      const count = 200;
      const defaults = {
        origin: { y: 0.7 },
        colors: ['#f43f5e', '#ec4899', '#f59e0b', '#d946ef', '#ffffff'],
      };

      confetti({
        ...defaults,
        particleCount: Math.floor(count * 0.5),
        spread: 60,
      });
      confetti({
        ...defaults,
        particleCount: Math.floor(count * 0.3),
        spread: 100,
      });
      confetti({
        ...defaults,
        particleCount: Math.floor(count * 0.2),
        spread: 140,
        decay: 0.91,
        scalar: 0.8,
      });
    } catch {
      // Confetti fallback
    }
  };

  const handleOpen = () => {
    setIsRevealed(true);
    triggerConfetti();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="A Romantic Surprise"
    >
      {/* Modal Container */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-lg w-full glass-card rounded-3xl p-6 sm:p-10 shadow-2xl border border-rose-200/60 dark:border-rose-900/40 text-center overflow-hidden"
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
          aria-label="Close surprise modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Ambient Glows */}
        <div className="absolute -top-12 -left-12 w-48 h-48 bg-rose-400/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-purple-400/20 rounded-full blur-2xl pointer-events-none" />

        {!isRevealed ? (
          /* Step 1: Teaser Phase with Animated Gift Box */
          <div className="py-4">
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-6">
              <div className="absolute inset-0 bg-rose-500/25 rounded-full blur-xl animate-pulse" />
              <div className="relative w-full h-full rounded-3xl bg-gradient-to-tr from-rose-500 via-pink-500 to-purple-600 flex items-center justify-center shadow-xl shadow-rose-500/30 animate-gentle-float">
                <Gift className="w-12 h-12 text-white animate-bounce" />
                <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-amber-300 animate-spin" style={{ animationDuration: '4s' }} />
              </div>
            </div>

            <h3 className="font-serif-romantic text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              A Special Surprise
            </h3>

            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 font-serif-romantic italic mb-8 max-w-sm mx-auto">
              "{surprise.teaserQuestion}"
            </p>

            <button
              onClick={handleOpen}
              className="px-8 py-3.5 rounded-full font-semibold text-white bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 shadow-lg shadow-rose-500/30 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 mx-auto cursor-pointer"
            >
              <PartyPopper className="w-4 h-4" />
              <span>{surprise.openButtonText}</span>
            </button>
          </div>
        ) : (
          /* Step 2: Revealed Romantic Celebration */
          <div className="py-2 animate-fade-in">
            {/* Celebration Icon */}
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-rose-500 to-pink-500 mx-auto flex items-center justify-center shadow-lg shadow-rose-500/30 mb-5 animate-heart-pulse">
              <Heart className="w-8 h-8 text-white fill-white" />
            </div>

            <h3 className="font-serif-romantic text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {surprise.modalTitle}
            </h3>

            {/* Compliments List */}
            <div className="my-6 space-y-3 text-left">
              {surprise.compliments.map((comp, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-white/70 dark:bg-[#1f1738]/80 border border-rose-100 dark:border-rose-900/40 flex items-start gap-3 shadow-xs"
                >
                  <Star className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 fill-amber-400" />
                  <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-200 font-medium">
                    {comp}
                  </p>
                </div>
              ))}
            </div>

            {/* Final Highlighted Quote */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-500/10 via-pink-500/10 to-purple-500/10 border border-rose-300/40 dark:border-rose-500/30 mb-6">
              <p className="font-serif-romantic text-lg sm:text-xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 dark:from-rose-400 dark:to-purple-300 bg-clip-text text-transparent">
                "{surprise.finalQuote}"
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={triggerConfetti}
                className="px-5 py-2.5 rounded-full text-xs font-semibold text-rose-700 dark:text-rose-300 bg-rose-100 dark:bg-rose-950/70 hover:bg-rose-200 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-rose-500" />
                <span>More Confetti! 🎉</span>
              </button>

              <button
                onClick={handleClose}
                className="px-6 py-2.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 transition-colors shadow-sm cursor-pointer"
              >
                Close With Love ❤️
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
