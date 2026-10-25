import React from 'react';
import { Heart, Clock, Sparkles, Flame, Infinity as InfinityIcon } from 'lucide-react';
import { RELATIONSHIP_CONFIG } from '../data/relationship';
import type { TimeBreakdown } from '../types';
import { padZero } from '../utils/dateCalculations';

interface LoveSectionProps {
  loveElapsed: TimeBreakdown;
}

export const LoveSection: React.FC<LoveSectionProps> = ({ loveElapsed }) => {
  return (
    <section id="love" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-rose-100/80 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-900/60 mb-3 shadow-xs">
            <Heart className="w-3.5 h-3.5 text-rose-600 fill-rose-600 dark:text-rose-400" />
            <span>Love Story Chapter ❤️</span>
          </div>

          <h2 className="font-serif-romantic text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-3">
            {RELATIONSHIP_CONFIG.loveSection.title}
          </h2>

          <p className="text-base sm:text-lg text-rose-800/80 dark:text-rose-200/80 max-w-xl mx-auto">
            {RELATIONSHIP_CONFIG.loveSection.subtitle}
          </p>
        </div>

        {/* Romantic Pink-to-Purple Gradient Glass Card */}
        <div className="relative rounded-3xl p-6 sm:p-10 shadow-2xl border border-rose-300/40 dark:border-rose-500/20 bg-gradient-to-br from-rose-500/10 via-pink-500/5 to-purple-600/15 backdrop-blur-xl overflow-hidden">
          {/* Ambient Glows */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/15 rounded-full blur-3xl pointer-events-none" />

          {/* Central Animated Heart Motif */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-rose-500 to-purple-500 flex items-center justify-center shadow-lg shadow-rose-500/30 animate-gentle-float">
                <Heart className="w-8 h-8 text-white fill-white animate-heart-pulse" />
              </div>
              <Sparkles className="absolute -top-1 -right-1 w-5 h-5 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
            </div>
          </div>

          {/* Hero Big Stat: Total Days of Love */}
          <div className="text-center mb-8 pb-8 border-b border-rose-200/50 dark:border-rose-900/40">
            <span className="text-xs uppercase tracking-widest font-semibold text-rose-800/70 dark:text-rose-300/70">
              Total Days of Choosing You
            </span>
            <div className="flex items-center justify-center gap-3 my-2">
              <span className="font-mono-numbers text-5xl sm:text-7xl font-extrabold bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 dark:from-rose-400 dark:via-pink-300 dark:to-purple-300 bg-clip-text text-transparent">
                {loveElapsed.totalDays.toLocaleString()}
              </span>
              <span className="font-serif-romantic text-2xl sm:text-3xl text-rose-500 italic">
                Days
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
              Live elapsed love timer starting {RELATIONSHIP_CONFIG.loveDisplayDate}
            </p>
          </div>

          {/* Detailed Calendar Decomposition */}
          <div className="mb-8">
            <h3 className="text-xs font-bold uppercase tracking-wider text-rose-700/80 dark:text-rose-300/80 mb-4 flex items-center gap-2">
              <Flame className="w-4 h-4 text-rose-500" />
              <span>Full Calendar Journey</span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-6 gap-3 sm:gap-4">
              {[
                { label: 'Years', val: loveElapsed.years },
                { label: 'Months', val: loveElapsed.months },
                { label: 'Days', val: loveElapsed.days },
                { label: 'Hours', val: padZero(loveElapsed.hours) },
                { label: 'Minutes', val: padZero(loveElapsed.minutes) },
                { label: 'Seconds', val: padZero(loveElapsed.seconds) },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 sm:p-4 rounded-2xl bg-white/70 dark:bg-[#1a1330]/75 border border-rose-200/60 dark:border-rose-900/40 text-center shadow-xs"
                >
                  <span className="font-mono-numbers text-xl sm:text-2xl font-bold bg-gradient-to-b from-rose-900 to-purple-900 dark:from-white dark:to-rose-300 bg-clip-text text-transparent">
                    {item.val}
                  </span>
                  <span className="block text-[11px] font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mt-1">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Total Elapsed Units Grid (Total Hours, Minutes, Seconds) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
            <div className="p-4 rounded-2xl bg-rose-500/10 dark:bg-rose-500/15 border border-rose-500/20 text-center">
              <span className="text-xs font-semibold text-rose-800 dark:text-rose-300 uppercase tracking-wider flex items-center justify-center gap-1.5 mb-1">
                <Clock className="w-3.5 h-3.5" /> Total Hours
              </span>
              <span className="font-mono-numbers text-xl sm:text-2xl font-bold text-rose-900 dark:text-rose-100">
                {loveElapsed.totalHours.toLocaleString()}
              </span>
              <span className="block text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">
                Hours of unconditional love
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-pink-500/10 dark:bg-pink-500/15 border border-pink-500/20 text-center">
              <span className="text-xs font-semibold text-pink-800 dark:text-pink-300 uppercase tracking-wider flex items-center justify-center gap-1.5 mb-1">
                <Sparkles className="w-3.5 h-3.5" /> Total Minutes
              </span>
              <span className="font-mono-numbers text-xl sm:text-2xl font-bold text-pink-900 dark:text-pink-100">
                {loveElapsed.totalMinutes.toLocaleString()}
              </span>
              <span className="block text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">
                Minutes cherishing you
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-purple-500/10 dark:bg-purple-500/15 border border-purple-500/20 text-center">
              <span className="text-xs font-semibold text-purple-800 dark:text-purple-300 uppercase tracking-wider flex items-center justify-center gap-1.5 mb-1">
                <InfinityIcon className="w-3.5 h-3.5" /> Total Seconds
              </span>
              <span className="font-mono-numbers text-xl sm:text-2xl font-bold text-purple-900 dark:text-purple-100">
                {loveElapsed.totalSeconds.toLocaleString()}
              </span>
              <span className="block text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">
                Every second counted
              </span>
            </div>
          </div>

          {/* Emotional Quote */}
          <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-rose-100/70 via-pink-100/70 to-purple-100/70 dark:from-[#26163b] dark:via-[#201433] dark:to-[#1a112b] border-l-4 border-rose-500 text-center sm:text-left flex flex-col sm:flex-row items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center shrink-0 shadow-sm">
              <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
            </div>
            <p className="font-serif-romantic italic text-base sm:text-lg text-gray-800 dark:text-gray-200">
              "{RELATIONSHIP_CONFIG.loveSection.message}"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
