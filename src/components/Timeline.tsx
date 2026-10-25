import React, { useEffect, useRef } from 'react';
import { Heart, Users, Sparkles, Star, Calendar } from 'lucide-react';
import { RELATIONSHIP_CONFIG } from '../data/relationship';
import type { TimelineMilestone } from '../types';

export const Timeline: React.FC = () => {
  const milestones = RELATIONSHIP_CONFIG.timelineMilestones;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { el.classList.add('section-visible'); el.classList.remove('section-hidden'); }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const renderIcon = (iconType: TimelineMilestone['iconType']) => {
    switch (iconType) {
      case 'users':    return <Users className="w-5 h-5 text-amber-400" />;
      case 'heart':   return <Heart className="w-5 h-5 text-rose-400 fill-rose-400" />;
      case 'sparkles': return <Sparkles className="w-5 h-5 text-violet-400" />;
      case 'star':    return <Star className="w-5 h-5 text-amber-400 fill-amber-400" />;
      default:        return <Star className="w-5 h-5 text-violet-400" />;
    }
  };

  const categoryColor: Record<TimelineMilestone['category'], string> = {
    friendship: 'border-amber-400/40 bg-amber-950/40 text-amber-300',
    love:       'border-rose-400/40 bg-rose-950/40 text-rose-300',
    milestone:  'border-violet-400/40 bg-violet-950/40 text-violet-300',
    future:     'border-slate-400/40 bg-slate-950/40 text-slate-300',
  };

  return (
    <section id="timeline" ref={sectionRef} className="section-hidden py-20 px-4 sm:px-6 lg:px-8 relative">
      {/* Nebula */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-900/6 rounded-full blur-[100px]" />

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold
            bg-violet-950/40 text-violet-300 border border-violet-500/30 mb-3">
            <Calendar className="w-3.5 h-3.5 text-violet-400" />
            <span>Our Milestones 💕</span>
          </div>
          <h2 className="font-serif-romantic text-3xl sm:text-5xl font-bold text-galaxy-gradient mb-3">
            Our Relationship Timeline
          </h2>
          <p className="text-base sm:text-lg text-violet-300/80 max-w-xl mx-auto">
            From the very first conversation to every step of our love story.
          </p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2
            bg-gradient-to-b from-amber-400 via-violet-500 to-rose-500 opacity-30" />

          <div className="flex flex-col gap-12 sm:gap-16">
            {milestones.map((m, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={m.id}
                  className={`relative flex items-center md:justify-between ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Timeline marker */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10
                    w-12 h-12 rounded-full glass-card border border-violet-400/30
                    shadow-[0_0_20px_rgba(139,92,246,0.3)]
                    flex items-center justify-center
                    transform transition-transform duration-300 hover:scale-125">
                    {renderIcon(m.iconType)}
                  </div>

                  {/* Card */}
                  <div className="ml-16 md:ml-0 md:w-[45%]">
                    <div className="glass-card glass-card-interactive rounded-3xl p-6 sm:p-7 shadow-lg
                      border border-violet-400/15 relative overflow-hidden group">
                      {/* Top tag & date */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-bold tracking-wider uppercase text-violet-300">
                          {m.displayDate}
                        </span>
                        <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full capitalize border ${categoryColor[m.category]}`}>
                          {m.category}
                        </span>
                      </div>

                      <h3 className="font-serif-romantic text-xl sm:text-2xl font-bold text-white mb-1
                        group-hover:text-violet-300 transition-colors">
                        {m.title}
                      </h3>

                      {m.subtitle && (
                        <p className="text-xs sm:text-sm font-medium text-violet-400/90 mb-3">
                          {m.subtitle}
                        </p>
                      )}

                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                        "{m.description}"
                      </p>
                    </div>
                  </div>

                  <div className="hidden md:block md:w-[45%]" />
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-xs sm:text-sm text-slate-500 italic">
            ✨ You can easily add more milestones in{' '}
            <code className="px-1.5 py-0.5 rounded bg-violet-950/60 text-violet-300 font-mono text-xs">
              src/data/relationship.ts
            </code>
          </p>
        </div>
      </div>
    </section>
  );
};
