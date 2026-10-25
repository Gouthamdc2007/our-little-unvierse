import React, { useState } from 'react';
import { CalendarHeart, Sparkles, PartyPopper, Clock } from 'lucide-react';
import type { AnniversaryInfo } from '../types';
import { formatFriendlyDate, padZero } from '../utils/dateCalculations';

interface AnniversaryCountdownProps {
  upcomingAnniversary: AnniversaryInfo;
  friendshipAnniversary: AnniversaryInfo;
  loveAnniversary: AnniversaryInfo;
}

export const AnniversaryCountdown: React.FC<AnniversaryCountdownProps> = ({
  upcomingAnniversary,
  friendshipAnniversary,
  loveAnniversary,
}) => {
  const [selectedTab, setSelectedTab] = useState<'next' | 'friendship' | 'love'>('next');

  const activeAnniversary =
    selectedTab === 'next'
      ? upcomingAnniversary
      : selectedTab === 'friendship'
      ? friendshipAnniversary
      : loveAnniversary;

  // Ordinal suffix (1st, 2nd, etc.)
  const getOrdinal = (n: number) => {
    const s = ['th', 'st', 'nd', 'rd'];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  };

  return (
    <section id="anniversary" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-rose-100/80 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-900/60 mb-3 shadow-xs">
            <PartyPopper className="w-3.5 h-3.5 text-rose-500" />
            <span>Special Milestones Ahead 🎂</span>
          </div>

          <h2 className="font-serif-romantic text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-3">
            Counting Down to Forever
          </h2>

          <p className="text-base sm:text-lg text-rose-800/80 dark:text-rose-200/80 max-w-xl mx-auto">
            Every anniversary is another chapter of friendship, love, and laughter.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center mb-8">
          <div className="p-1 rounded-full bg-white/80 dark:bg-[#181329]/80 border border-gray-200 dark:border-gray-800 shadow-sm flex items-center gap-1">
            <button
              onClick={() => setSelectedTab('next')}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedTab === 'next'
                  ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-300 hover:text-rose-500'
              }`}
            >
              🌟 Next Upcoming
            </button>
            <button
              onClick={() => setSelectedTab('friendship')}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedTab === 'friendship'
                  ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-300 hover:text-rose-500'
              }`}
            >
              🫂 Friendship (Jan 10)
            </button>
            <button
              onClick={() => setSelectedTab('love')}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedTab === 'love'
                  ? 'bg-gradient-to-r from-rose-600 to-purple-600 text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-300 hover:text-rose-500'
              }`}
            >
              ❤️ Love Story (Mar 4)
            </button>
          </div>
        </div>

        {/* Main Countdown Display Card */}
        <div className="glass-card rounded-3xl p-6 sm:p-10 shadow-xl border border-white/80 dark:border-white/10 relative overflow-hidden">
          {activeAnniversary.isToday ? (
            /* Celebratory Banner when Today is the Anniversary! */
            <div className="p-8 text-center rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 text-white shadow-lg animate-pulse">
              <PartyPopper className="w-12 h-12 mx-auto mb-3 animate-bounce" />
              <h3 className="font-serif-romantic text-3xl sm:text-4xl font-bold mb-2">
                🎉 Happy {getOrdinal(activeAnniversary.anniversaryYearCount)} Anniversary! 🎉
              </h3>
              <p className="text-base sm:text-lg max-w-lg mx-auto opacity-95">
                Today is our special day! Thank you for every moment, smile, and heartbeat we've shared.
              </p>
            </div>
          ) : (
            <>
              {/* Target info */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-6 border-b border-gray-100 dark:border-gray-800">
                <div className="text-center sm:text-left">
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-500 flex items-center justify-center sm:justify-start gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    <span>
                      {getOrdinal(activeAnniversary.anniversaryYearCount)} {activeAnniversary.title}
                    </span>
                  </span>
                  <h3 className="font-serif-romantic text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-1">
                    {formatFriendlyDate(activeAnniversary.nextDate)}
                  </h3>
                </div>

                <div className="px-4 py-2 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900/50 flex items-center gap-2 text-rose-700 dark:text-rose-300">
                  <CalendarHeart className="w-5 h-5 text-rose-500" />
                  <span className="text-xs sm:text-sm font-semibold">
                    {activeAnniversary.daysRemaining} days to celebrate
                  </span>
                </div>
              </div>

              {/* Countdown Numbers Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
                {[
                  { label: 'Days Remaining', val: activeAnniversary.daysRemaining },
                  { label: 'Hours', val: padZero(activeAnniversary.hoursRemaining) },
                  { label: 'Minutes', val: padZero(activeAnniversary.minutesRemaining) },
                  { label: 'Seconds', val: padZero(activeAnniversary.secondsRemaining) },
                ].map((unit, i) => (
                  <div
                    key={i}
                    className="p-4 sm:p-6 rounded-2xl bg-white/70 dark:bg-[#1a1330]/75 border border-rose-100 dark:border-rose-900/40 text-center shadow-xs"
                  >
                    <span className="font-mono-numbers text-3xl sm:text-5xl font-bold bg-gradient-to-b from-gray-900 via-rose-900 to-purple-900 dark:from-white dark:via-rose-200 dark:to-purple-200 bg-clip-text text-transparent">
                      {unit.val}
                    </span>
                    <span className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mt-2">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="text-center text-xs sm:text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center gap-1.5">
                <Clock className="w-4 h-4 text-rose-500" />
                <span>Automatically updates for next year once this date arrives.</span>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
