import React, { useState, useEffect } from 'react';
import {
  Heart,
  Moon,
  Sun,
  Menu,
  X,
  Volume2,
  VolumeX,
  Gift,
  Clock,
  Sparkles,
  Mail,
  CalendarHeart,
  Palette,
} from 'lucide-react';
import { RELATIONSHIP_CONFIG } from '../data/relationship';
import type { ThemeMode, BackgroundMood } from '../hooks/useTheme';

interface NavbarProps {
  theme: ThemeMode;
  toggleTheme: () => void;
  backgroundMood: BackgroundMood;
  cycleBackgroundMood: () => void;
  isPlayingMusic: boolean;
  toggleMusic: () => void;
  onOpenSurprise: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  toggleTheme,
  backgroundMood,
  cycleBackgroundMood,
  isPlayingMusic,
  toggleMusic,
  onOpenSurprise,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Our Love', href: '#hero', icon: Heart },
    { name: 'Friendship', href: '#friendship', icon: Sparkles },
    { name: 'Love Story', href: '#love', icon: Clock },
    { name: 'Anniversary', href: '#anniversary', icon: CalendarHeart },
    { name: 'Timeline', href: '#timeline', icon: CalendarHeart },
    { name: 'Love Letter', href: '#letter', icon: Mail },
  ];

  const getMoodLabel = (mood: BackgroundMood) => {
    switch (mood) {
      case 'rose-blush':
        return '🌸 Rose Blossom';
      case 'midnight-starlight':
        return '🌌 Starlight Nebula';
      case 'sunset-amber':
        return '🌅 Golden Sunset';
      case 'lavender-twilight':
        return '💜 Lavender Dream';
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/85 dark:bg-[#0f0b1a]/85 backdrop-blur-md shadow-sm py-3 border-b border-rose-100/60 dark:border-rose-950/40'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 rounded-lg p-1"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-rose-500 to-pink-400 flex items-center justify-center shadow-md shadow-rose-500/20 group-hover:scale-105 transition-transform duration-300 shrink-0">
              <Heart className="w-5 h-5 text-white fill-white animate-pulse" />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-serif-romantic text-lg sm:text-xl font-bold tracking-tight bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 dark:from-rose-400 dark:via-pink-300 dark:to-purple-300 bg-clip-text text-transparent leading-tight">
                {RELATIONSHIP_CONFIG.title}
              </span>
              <span className="text-[11px] font-medium text-rose-500/90 dark:text-rose-400/90">
                {RELATIONSHIP_CONFIG.coupleNicknames} ({RELATIONSHIP_CONFIG.coupleFullName})
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className="px-3 py-1.5 rounded-full text-xs lg:text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-all duration-200 flex items-center gap-1.5"
                >
                  <Icon className="w-3.5 h-3.5 opacity-70" />
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Surprise Quick Button */}
            <button
              onClick={onOpenSurprise}
              title="A Little Surprise"
              className="relative hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-rose-700 dark:text-rose-300 bg-rose-100/80 dark:bg-rose-950/60 border border-rose-200/80 dark:border-rose-800/40 hover:bg-rose-200 dark:hover:bg-rose-900/60 transition-all duration-200 cursor-pointer shadow-sm hover:scale-105 active:scale-95"
            >
              <Gift className="w-3.5 h-3.5 text-rose-500 animate-bounce" />
              <span>Surprise 💌</span>
            </button>

            {/* Background Theme Mood Switcher */}
            <button
              onClick={cycleBackgroundMood}
              title={`Switch Background Theme (Current: ${getMoodLabel(backgroundMood)})`}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium text-gray-700 dark:text-gray-300 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-all cursor-pointer border border-gray-200/70 dark:border-gray-800/80 shadow-2xs"
              aria-label="Change background theme"
            >
              <Palette className="w-3.5 h-3.5 text-rose-500" />
              <span className="hidden lg:inline text-[11px]">{getMoodLabel(backgroundMood)}</span>
            </button>

            {/* Music Player Button */}
            <button
              onClick={toggleMusic}
              title={isPlayingMusic ? 'Pause romantic love song' : 'Play Telugu/Tamil romantic love song'}
              className="p-2 rounded-full text-gray-700 dark:text-gray-300 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer relative"
              aria-label="Toggle music"
            >
              {isPlayingMusic ? (
                <div className="flex items-center gap-1">
                  <Volume2 className="w-5 h-5 text-rose-500" />
                  <span className="flex gap-0.5 items-end h-3" aria-hidden="true">
                    <span className="w-0.5 bg-rose-500 h-2 animate-pulse" />
                    <span className="w-0.5 bg-rose-500 h-3 animate-ping" />
                    <span className="w-0.5 bg-rose-500 h-1.5 animate-pulse" />
                  </span>
                </div>
              ) : (
                <VolumeX className="w-5 h-5 opacity-70" />
              )}
            </button>

            {/* Light / Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-full text-gray-700 dark:text-gray-300 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
              aria-label="Toggle dark mode"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-amber-400" />
              ) : (
                <Moon className="w-5 h-5 text-indigo-600" />
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-3 pb-6 bg-white/95 dark:bg-[#120d20]/95 backdrop-blur-xl border-b border-rose-100 dark:border-rose-950 shadow-xl transition-all">
          <nav className="flex flex-col gap-2 pt-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-gray-800 dark:text-gray-200 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center gap-3 transition-colors"
                >
                  <Icon className="w-4 h-4 text-rose-500" />
                  {link.name}
                </a>
              );
            })}

            {/* Background Theme Switcher inside Mobile Drawer */}
            <div className="pt-2 border-t border-gray-100 dark:border-gray-800 mt-2 flex flex-col gap-2">
              <button
                onClick={() => cycleBackgroundMood()}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-gray-700 dark:text-gray-200 bg-gray-100/80 dark:bg-gray-800/80 flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-rose-500" />
                  <span>Theme Mood</span>
                </span>
                <span className="text-rose-600 dark:text-rose-400 font-bold">
                  {getMoodLabel(backgroundMood)}
                </span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSurprise();
                }}
                className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-rose-600 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/50 flex items-center justify-center gap-2"
              >
                <Gift className="w-4 h-4 text-rose-500 animate-bounce" />
                <span>Open A Little Surprise 💌</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
