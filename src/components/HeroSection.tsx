import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Gift, ArrowDown, Calendar } from 'lucide-react';
import { RELATIONSHIP_CONFIG } from '../data/relationship';
import type { TimeBreakdown } from '../types';
import { padZero } from '../utils/dateCalculations';

interface HeroSectionProps {
  loveElapsed: TimeBreakdown;
  onOpenSurprise: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  loveElapsed,
  onOpenSurprise,
}) => {
  // Typing effect for the romantic quote
  const quote = RELATIONSHIP_CONFIG.mainTagline;
  const [displayedQuote, setDisplayedQuote] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= quote.length) {
        setDisplayedQuote(quote.slice(0, index));
        index++;
      } else {
        setIsTypingComplete(true);
        clearInterval(interval);
      }
    }, 45);

    return () => clearInterval(interval);
  }, [quote]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 text-center overflow-hidden"
    >
      {/* Background Soft Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 sm:w-[500px] sm:h-[500px] bg-gradient-to-tr from-rose-400/20 via-pink-400/15 to-purple-400/20 rounded-full blur-3xl pointer-events-none animate-soft-glow" />
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-amber-300/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {/* Animated Central Heart Badge */}
        <div className="relative mb-5">
          <div className="absolute inset-0 bg-rose-500/20 rounded-full blur-xl animate-pulse" />
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-rose-500 via-pink-500 to-purple-500 p-1 shadow-xl shadow-rose-500/30 flex items-center justify-center animate-gentle-float">
            <div className="w-full h-full rounded-full bg-white dark:bg-[#151024] flex items-center justify-center">
              <Heart className="w-10 h-10 sm:w-12 sm:h-12 text-rose-500 fill-rose-500 animate-heart-pulse drop-shadow-[0_4px_10px_rgba(244,63,94,0.4)]" />
            </div>
          </div>
          {/* Sparkles around heart */}
          <Sparkles className="absolute -top-1 -right-1 w-6 h-6 text-amber-400 animate-bounce" />
        </div>

        {/* Personalized Couple Nicknames Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-white/80 dark:bg-rose-950/60 border border-rose-200/80 dark:border-rose-800/60 text-rose-800 dark:text-rose-200 shadow-sm mb-4">
          <span className="font-semibold">{RELATIONSHIP_CONFIG.partnerOneName}</span>
          <span className="text-[11px] text-rose-500 dark:text-rose-400">(Nana / Kanna)</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 mx-0.5 animate-pulse" />
          <span className="font-semibold">{RELATIONSHIP_CONFIG.partnerTwoName}</span>
          <span className="text-[11px] text-rose-500 dark:text-rose-400">(Papa / Amu)</span>
        </div>

        {/* Website Title */}
        <h1 className="font-serif-romantic text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
          <span className="bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 dark:from-rose-400 dark:via-pink-300 dark:to-purple-300 bg-clip-text text-transparent">
            {RELATIONSHIP_CONFIG.title}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="font-serif-romantic italic text-lg sm:text-2xl text-rose-800/80 dark:text-rose-200/80 max-w-2xl mb-3">
          "{RELATIONSHIP_CONFIG.heroSubtitle}"
        </p>

        {/* Typing Tagline */}
        <div className="min-h-[2rem] flex items-center justify-center mb-8">
          <p className="text-sm sm:text-base font-medium text-gray-600 dark:text-gray-300">
            {displayedQuote}
            <span
              className={`inline-block w-1.5 h-4 ml-1 bg-rose-500 align-middle ${
                isTypingComplete ? 'animate-pulse' : 'opacity-100'
              }`}
            />
          </p>
        </div>

        {/* Love Live Counter Glass Card */}
        <div className="w-full max-w-3xl glass-card rounded-3xl p-6 sm:p-8 mb-10 shadow-xl border border-white/60 dark:border-white/10 relative overflow-hidden">
          {/* Subtle decorative heart watermark */}
          <Heart className="absolute -right-12 -bottom-12 w-48 h-48 text-rose-500/[0.04] dark:text-rose-400/[0.04] pointer-events-none select-none" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6 pb-4 border-b border-rose-100 dark:border-gray-800">
            <div className="flex items-center gap-2">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
              </span>
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                Loving You Every Second Since {RELATIONSHIP_CONFIG.loveDisplayDate}
              </span>
            </div>

            <div className="px-3 py-1 rounded-full text-xs font-semibold bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>Total: {loveElapsed.totalDays.toLocaleString()} Days of Love</span>
            </div>
          </div>

          {/* 6-Unit Live Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-4">
            {[
              { label: 'Years', value: loveElapsed.years },
              { label: 'Months', value: loveElapsed.months },
              { label: 'Days', value: loveElapsed.days },
              { label: 'Hours', value: padZero(loveElapsed.hours) },
              { label: 'Minutes', value: padZero(loveElapsed.minutes) },
              { label: 'Seconds', value: padZero(loveElapsed.seconds) },
            ].map((unit, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl bg-white/70 dark:bg-[#1a142e]/70 border border-rose-100/70 dark:border-rose-900/40 shadow-sm"
              >
                <span className="font-mono-numbers text-2xl sm:text-4xl font-bold bg-gradient-to-b from-gray-900 to-rose-900 dark:from-white dark:to-rose-300 bg-clip-text text-transparent">
                  {unit.value}
                </span>
                <span className="text-[11px] sm:text-xs font-medium text-gray-500 dark:text-gray-400 mt-1 uppercase tracking-wider">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-5 italic">
            "Nana & Papa — every second is a heartbeat closer to forever."
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <a
            href="#timeline"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-white bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 hover:from-rose-600 hover:via-pink-600 hover:to-purple-700 shadow-lg shadow-rose-500/25 hover:shadow-rose-500/40 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>Our Journey ❤️</span>
            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </a>

          <button
            onClick={onOpenSurprise}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-rose-700 dark:text-rose-200 bg-white/80 dark:bg-white/10 hover:bg-white dark:hover:bg-white/15 border border-rose-200/80 dark:border-rose-700/50 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer group"
          >
            <Gift className="w-4 h-4 text-rose-500 group-hover:rotate-12 transition-transform" />
            <span>A Little Surprise 💌</span>
          </button>
        </div>
      </div>
    </section>
  );
};
