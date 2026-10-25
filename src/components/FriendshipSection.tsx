import React from 'react';
import { Users, Clock, Calendar, Sparkles, HeartHandshake } from 'lucide-react';
import { RELATIONSHIP_CONFIG } from '../data/relationship';
import type { TimeBreakdown } from '../types';
import { padZero } from '../utils/dateCalculations';

interface FriendshipSectionProps {
  friendshipElapsed: TimeBreakdown;
}

export const FriendshipSection: React.FC<FriendshipSectionProps> = ({ friendshipElapsed }) => {
  return (
    <section id="friendship" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-100/80 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-900/60 mb-3 shadow-xs">
            <Users className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>Friendship Chapter 🫂</span>
          </div>

          <h2 className="font-serif-romantic text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-3">
            {RELATIONSHIP_CONFIG.friendshipSection.title}
          </h2>

          <p className="text-base sm:text-lg text-rose-800/80 dark:text-rose-200/80 max-w-xl mx-auto">
            {RELATIONSHIP_CONFIG.friendshipSection.subtitle}
          </p>
        </div>

        {/* Main Glass Card */}
        <div className="glass-card rounded-3xl p-6 sm:p-10 shadow-xl border border-white/70 dark:border-white/10 relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

          {/* Hero Big Stat: Total Days */}
          <div className="text-center mb-8 pb-8 border-b border-gray-100 dark:border-gray-800/80">
            <span className="text-xs uppercase tracking-widest font-semibold text-gray-500 dark:text-gray-400">
              Total Days of Treasured Friendship
            </span>
            <div className="flex items-center justify-center gap-3 my-2">
              <span className="font-mono-numbers text-5xl sm:text-7xl font-extrabold bg-gradient-to-r from-amber-600 via-rose-500 to-pink-600 bg-clip-text text-transparent">
                {friendshipElapsed.totalDays.toLocaleString()}
              </span>
              <span className="font-serif-romantic text-2xl sm:text-3xl text-rose-500 italic">
                Days
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              Measuring elapsed calendar time from the first hello on {RELATIONSHIP_CONFIG.friendshipDisplayDate}
            </p>
          </div>

          {/* Detailed Calendar Decomposition */}
          <div className="mb-8">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-4 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-rose-500" />
              <span>Calendar Elapsed Time Breakdown</span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
              {[
                { label: 'Months', val: friendshipElapsed.months },
                { label: 'Days', val: friendshipElapsed.days },
                { label: 'Hours', val: padZero(friendshipElapsed.hours) },
                { label: 'Minutes', val: padZero(friendshipElapsed.minutes) },
                { label: 'Seconds', val: padZero(friendshipElapsed.seconds) },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 sm:p-4 rounded-2xl bg-white/60 dark:bg-[#181329]/60 border border-gray-100 dark:border-gray-800 text-center shadow-xs"
                >
                  <span className="font-mono-numbers text-xl sm:text-2xl font-bold text-gray-800 dark:text-white">
                    {item.val}
                  </span>
                  <span className="block text-[11px] font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mt-1">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Total Elapsed Units Grid (Hours, Minutes, Seconds) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
            <div className="p-4 rounded-2xl bg-amber-500/5 dark:bg-amber-400/5 border border-amber-500/15 text-center">
              <span className="text-xs font-semibold text-amber-700 dark:text-amber-300 uppercase tracking-wider flex items-center justify-center gap-1.5 mb-1">
                <Clock className="w-3.5 h-3.5" /> Total Hours
              </span>
              <span className="font-mono-numbers text-xl sm:text-2xl font-bold text-amber-900 dark:text-amber-200">
                {friendshipElapsed.totalHours.toLocaleString()}
              </span>
              <span className="block text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">
                Elapsed calendar hours
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-rose-500/5 dark:bg-rose-400/5 border border-rose-500/15 text-center">
              <span className="text-xs font-semibold text-rose-700 dark:text-rose-300 uppercase tracking-wider flex items-center justify-center gap-1.5 mb-1">
                <Sparkles className="w-3.5 h-3.5" /> Total Minutes
              </span>
              <span className="font-mono-numbers text-xl sm:text-2xl font-bold text-rose-900 dark:text-rose-200">
                {friendshipElapsed.totalMinutes.toLocaleString()}
              </span>
              <span className="block text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">
                Minutes of memories
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-purple-500/5 dark:bg-purple-400/5 border border-purple-500/15 text-center">
              <span className="text-xs font-semibold text-purple-700 dark:text-purple-300 uppercase tracking-wider flex items-center justify-center gap-1.5 mb-1">
                <HeartHandshake className="w-3.5 h-3.5" /> Total Seconds
              </span>
              <span className="font-mono-numbers text-xl sm:text-2xl font-bold text-purple-900 dark:text-purple-200">
                {friendshipElapsed.totalSeconds.toLocaleString()}
              </span>
              <span className="block text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">
                Live ticking counter
              </span>
            </div>
          </div>

          {/* Emotional Quote Callout */}
          <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-50 to-rose-50 dark:from-[#211933] dark:to-[#1a142e] border-l-4 border-amber-500 text-center sm:text-left flex flex-col sm:flex-row items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center shrink-0 shadow-sm">
              <Sparkles className="w-6 h-6 text-amber-500" />
            </div>
            <p className="font-serif-romantic italic text-base sm:text-lg text-gray-800 dark:text-gray-200">
              "{RELATIONSHIP_CONFIG.friendshipSection.message}"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
