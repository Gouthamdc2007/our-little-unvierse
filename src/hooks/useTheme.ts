import { useState, useEffect } from 'react';

export type ThemeMode = 'light' | 'dark';
export type BackgroundMood = 'rose-blush' | 'midnight-starlight' | 'sunset-amber' | 'lavender-twilight';

export interface BackgroundThemeOption {
  id: BackgroundMood;
  name: string;
  emoji: string;
  lightDescription: string;
  darkDescription: string;
}

export const BACKGROUND_THEMES: BackgroundThemeOption[] = [
  {
    id: 'rose-blush',
    name: 'Rose & Blossom',
    emoji: '🌸',
    lightDescription: 'Soft rose blush, warm cream & gentle pink',
    darkDescription: 'Velvet midnight with glowing rose aura',
  },
  {
    id: 'midnight-starlight',
    name: 'Midnight Starlight',
    emoji: '🌌',
    lightDescription: 'Ethereal celestial daybreak & stardust',
    darkDescription: 'Deep cosmic amethyst & twinkling nebula',
  },
  {
    id: 'sunset-amber',
    name: 'Golden Sunset',
    emoji: '🌅',
    lightDescription: 'Warm golden hour, honey & peach glow',
    darkDescription: 'Candlelit twilight & warm copper romantic night',
  },
  {
    id: 'lavender-twilight',
    name: 'Lavender Dreams',
    emoji: '💜',
    lightDescription: 'Dreamy lilac mist & soft orchid petals',
    darkDescription: 'Deep royal purple & glowing violet magic',
  },
];

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = localStorage.getItem('romantic-theme-mode');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const [backgroundMood, setBackgroundMood] = useState<BackgroundMood>(() => {
    if (typeof window === 'undefined') return 'rose-blush';
    const saved = localStorage.getItem('romantic-bg-mood') as BackgroundMood;
    if (saved && ['rose-blush', 'midnight-starlight', 'sunset-amber', 'lavender-twilight'].includes(saved)) {
      return saved;
    }
    return 'rose-blush';
  });

  useEffect(() => {
    const root = document.documentElement;

    // Apply dark class
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('romantic-theme-mode', theme);

    // Remove old theme classes and add active mood class
    root.classList.remove(
      'mood-rose-blush',
      'mood-midnight-starlight',
      'mood-sunset-amber',
      'mood-lavender-twilight'
    );
    root.classList.add(`mood-${backgroundMood}`);
    localStorage.setItem('romantic-bg-mood', backgroundMood);
  }, [theme, backgroundMood]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const cycleBackgroundMood = () => {
    const moods: BackgroundMood[] = ['rose-blush', 'midnight-starlight', 'sunset-amber', 'lavender-twilight'];
    const nextIndex = (moods.indexOf(backgroundMood) + 1) % moods.length;
    setBackgroundMood(moods[nextIndex]);
  };

  return {
    theme,
    toggleTheme,
    setTheme,
    backgroundMood,
    setBackgroundMood,
    cycleBackgroundMood,
    themes: BACKGROUND_THEMES,
  };
}
