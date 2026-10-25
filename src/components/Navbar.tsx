import React, { useState, useEffect, useCallback } from 'react';
import {
  Heart, Moon, Sun, Menu, X, Volume2, VolumeX,
  Gift, Clock, Sparkles, Mail, CalendarHeart, Star,
} from 'lucide-react';
import { RELATIONSHIP_CONFIG } from '../data/relationship';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
  isPlayingMusic: boolean;
  toggleMusic: () => void;
  onOpenSurprise: () => void;
}

const NAV_LINKS = [
  { name: 'Our Love',     href: '#hero',           icon: Heart },
  { name: 'Friendship',   href: '#friendship',     icon: Star },
  { name: 'Love Story',   href: '#love',           icon: Clock },
  { name: 'Anniversary',  href: '#anniversary',    icon: CalendarHeart },
  { name: 'Timeline',     href: '#timeline',       icon: CalendarHeart },
  { name: 'Love Letter',  href: '#letter',         icon: Mail },
  { name: 'The Universe', href: '#galactic-reveal',icon: Sparkles },
];

export const Navbar: React.FC<NavbarProps> = ({
  isDark,
  toggleTheme,
  isPlayingMusic,
  toggleMusic,
  onOpenSurprise,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobileMenuOpen(false); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileMenuOpen]);

  const handleNavClick = useCallback((href: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#07061a]/90 backdrop-blur-xl border-b border-violet-500/15 shadow-lg shadow-violet-900/30'
            : 'bg-transparent'
        }`}
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a
              href="#hero"
              onClick={(e) => { e.preventDefault(); handleNavClick('#hero'); }}
              className="flex items-center gap-2 cursor-pointer group"
              aria-label="Our Little Universe – back to top"
            >
              <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-violet-600 to-pink-500
                flex items-center justify-center shadow-[0_0_16px_rgba(139,92,246,0.6)]
                group-hover:shadow-[0_0_24px_rgba(139,92,246,0.9)] transition-all">
                <Heart className="w-4 h-4 text-white fill-white animate-heart-pulse" />
              </div>
              <span className="font-serif-romantic font-bold text-sm sm:text-base text-galaxy-gradient hidden sm:block">
                {RELATIONSHIP_CONFIG.title}
              </span>
            </a>

            {/* Desktop nav links */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium
                      text-slate-400 hover:text-violet-300 hover:bg-violet-500/10
                      transition-all cursor-pointer"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {link.name}
                  </button>
                );
              })}
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2">
              {/* Music toggle */}
              <button
                onClick={toggleMusic}
                className={`p-2 rounded-full transition-all cursor-pointer ${
                  isPlayingMusic
                    ? 'bg-violet-500/20 text-violet-300 hover:bg-violet-500/30'
                    : 'text-slate-400 hover:text-violet-300 hover:bg-violet-500/10'
                }`}
                aria-label={isPlayingMusic ? 'Pause music' : 'Play music'}
              >
                {isPlayingMusic
                  ? <Volume2 className="w-4 h-4" />
                  : <VolumeX className="w-4 h-4" />}
              </button>

              {/* Surprise */}
              <button
                onClick={onOpenSurprise}
                className="hidden sm:flex p-2 rounded-full text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all cursor-pointer"
                aria-label="Open surprise"
              >
                <Gift className="w-4 h-4" />
              </button>

              {/* Theme toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-slate-400 hover:text-amber-300 hover:bg-amber-400/10 transition-all cursor-pointer"
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="lg:hidden p-2 rounded-full text-slate-400 hover:text-violet-300 hover:bg-violet-500/10 transition-all cursor-pointer"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 lg:hidden animate-fade-in" onClick={() => setMobileMenuOpen(false)}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <nav
            className="absolute top-16 left-0 right-0 bg-[#0b0820]/95 border-b border-violet-500/20 shadow-xl py-4 px-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
                      text-slate-300 hover:text-violet-300 hover:bg-violet-500/10 transition-all cursor-pointer"
                  >
                    <Icon className="w-4 h-4 text-violet-400" />
                    {link.name}
                  </button>
                );
              })}
              <div className="mt-2 pt-2 border-t border-violet-500/15 flex gap-3 px-4">
                <button
                  onClick={() => { onOpenSurprise(); setMobileMenuOpen(false); }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold
                    text-rose-300 bg-rose-950/50 border border-rose-500/30 cursor-pointer"
                >
                  <Gift className="w-3.5 h-3.5" />
                  Surprise 💌
                </button>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};
