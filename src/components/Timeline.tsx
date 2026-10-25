import React from 'react';
import { Heart, Users, Sparkles, Gift, Camera, Star, Calendar } from 'lucide-react';
import { RELATIONSHIP_CONFIG } from '../data/relationship';
import type { TimelineMilestone } from '../types';

export const Timeline: React.FC = () => {
  const milestones = RELATIONSHIP_CONFIG.timelineMilestones;

  const renderIcon = (iconType: TimelineMilestone['iconType']) => {
    switch (iconType) {
      case 'users':
        return <Users className="w-5 h-5 text-amber-500" />;
      case 'heart':
        return <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />;
      case 'sparkles':
        return <Sparkles className="w-5 h-5 text-purple-500" />;
      case 'gift':
        return <Gift className="w-5 h-5 text-pink-500" />;
      case 'camera':
        return <Camera className="w-5 h-5 text-blue-500" />;
      default:
        return <Star className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <section id="timeline" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-pink-100/80 dark:bg-pink-950/40 text-pink-800 dark:text-pink-300 border border-pink-200 dark:border-pink-900/60 mb-3 shadow-xs">
            <Calendar className="w-3.5 h-3.5 text-pink-600 dark:text-pink-400" />
            <span>Our Milestones 💕</span>
          </div>

          <h2 className="font-serif-romantic text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-3">
            Our Relationship Timeline
          </h2>

          <p className="text-base sm:text-lg text-rose-800/80 dark:text-rose-200/80 max-w-xl mx-auto">
            From the very first conversation to every step of our love story.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Vertical Connecting Line */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2 bg-gradient-to-b from-amber-400 via-rose-500 to-purple-500 opacity-60" />

          <div className="flex flex-col gap-12 sm:gap-16">
            {milestones.map((m, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={m.id}
                  className={`relative flex items-center md:justify-between ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Heart Marker on the Center Line */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10 w-12 h-12 rounded-full bg-white dark:bg-[#150f26] border-2 border-rose-400 dark:border-rose-600 shadow-md shadow-rose-500/20 flex items-center justify-center transform transition-transform duration-300 hover:scale-125">
                    {renderIcon(m.iconType)}
                  </div>

                  {/* Milestone Card Content */}
                  <div className="ml-16 md:ml-0 md:w-[45%]">
                    <div className="glass-card glass-card-interactive rounded-3xl p-6 sm:p-7 shadow-lg border border-white/80 dark:border-white/10 relative overflow-hidden group">
                      {/* Top Tag & Date */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-bold tracking-wider uppercase text-rose-600 dark:text-rose-400">
                          {m.displayDate}
                        </span>
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 capitalize border border-rose-200/50 dark:border-rose-800/50">
                          {m.category}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-serif-romantic text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                        {m.title}
                      </h3>

                      {m.subtitle && (
                        <p className="text-xs sm:text-sm font-medium text-rose-500/90 dark:text-rose-400/90 mb-3">
                          {m.subtitle}
                        </p>
                      )}

                      {/* Description */}
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed font-normal">
                        "{m.description}"
                      </p>
                    </div>
                  </div>

                  {/* Empty Spacer for Desktop Layout */}
                  <div className="hidden md:block md:w-[45%]" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Note on Data-Driven Timeline */}
        <div className="mt-16 text-center">
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 italic">
            ✨ You can easily add more milestones (first dates, trips, birthdays) anytime in <code className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-rose-500 font-mono text-xs">src/data/relationship.ts</code>!
          </p>
        </div>
      </div>
    </section>
  );
};
