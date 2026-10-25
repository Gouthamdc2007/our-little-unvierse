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

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') handleClose(); };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  const triggerConfetti = () => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const colors = ['#a78bfa', '#f0abfc', '#fbbf24', '#fb7185', '#ffffff'];
      confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 }, colors });
      setTimeout(() => confetti({ particleCount: 60, spread: 120, origin: { y: 0.5 }, colors }), 500);
    } catch { /* ignore */ }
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
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-lg w-full glass-card rounded-3xl p-6 sm:p-10 shadow-2xl
          border border-violet-400/30 text-center overflow-hidden
          shadow-[0_0_60px_rgba(109,40,217,0.3)]"
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Close surprise modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Ambient galaxy glows */}
        <div className="absolute -top-16 -left-16 w-48 h-48 rounded-full bg-violet-600/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-pink-600/20 blur-3xl pointer-events-none" />

        {!isRevealed ? (
          <div className="py-4">
            {/* Animated gift */}
            <div className="relative w-28 h-28 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full bg-violet-500/30 blur-xl animate-pulse" />
              <div className="relative w-full h-full rounded-3xl
                bg-gradient-to-tr from-violet-600 via-purple-500 to-pink-500
                flex items-center justify-center shadow-xl shadow-violet-700/40 animate-float3d">
                <Gift className="w-12 h-12 text-white animate-bounce" />
                <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-amber-300 animate-spin" style={{ animationDuration: '4s' }} />
              </div>
            </div>

            <h3 className="font-serif-romantic text-2xl sm:text-3xl font-bold text-white mb-3">
              A Special Surprise
            </h3>
            <p className="text-base sm:text-lg text-violet-300/90 font-serif-romantic italic mb-8 max-w-sm mx-auto">
              "{surprise.teaserQuestion}"
            </p>

            <button
              onClick={handleOpen}
              className="px-8 py-3.5 rounded-full font-semibold text-white
                bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600
                hover:from-violet-500 hover:to-pink-500
                shadow-lg shadow-violet-700/40 hover:scale-105 active:scale-95
                transition-all flex items-center justify-center gap-2 mx-auto cursor-pointer"
            >
              <PartyPopper className="w-4 h-4" />
              <span>{surprise.openButtonText}</span>
            </button>
          </div>
        ) : (
          <div className="py-2 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-violet-600 to-pink-500
              mx-auto flex items-center justify-center
              shadow-[0_0_30px_rgba(139,92,246,0.7)] mb-5 animate-cosmic-pulse">
              <Heart className="w-8 h-8 text-white fill-white" />
            </div>

            <h3 className="font-serif-romantic text-2xl sm:text-3xl font-bold text-white mb-2">
              {surprise.modalTitle}
            </h3>

            <div className="my-6 space-y-3 text-left">
              {surprise.compliments.map((comp, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-white/5 border border-violet-400/20
                    flex items-start gap-3 shadow-xs"
                >
                  <Star className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 fill-amber-400" />
                  <p className="text-xs sm:text-sm text-slate-200 font-medium">{comp}</p>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-violet-950/60 border border-violet-400/20 mb-6">
              <p className="font-serif-romantic text-lg sm:text-xl font-bold text-galaxy-gradient">
                "{surprise.finalQuote}"
              </p>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                onClick={triggerConfetti}
                className="px-5 py-2.5 rounded-full text-xs font-semibold
                  text-violet-300 bg-violet-950/60 border border-violet-400/30
                  hover:bg-violet-900/60 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>More Stars! ✨</span>
              </button>
              <button
                onClick={handleClose}
                className="px-6 py-2.5 rounded-full text-xs font-semibold text-white
                  bg-gradient-to-r from-violet-600 to-pink-600
                  hover:from-violet-500 hover:to-pink-500
                  transition-colors shadow-sm cursor-pointer"
              >
                Close With Love 💜
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
