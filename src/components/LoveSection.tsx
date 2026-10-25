import React, { useEffect, useRef } from 'react';
import { Heart, Clock, Sparkles, Flame, Infinity as InfinityIcon } from 'lucide-react';
import { RELATIONSHIP_CONFIG } from '../data/relationship';
import type { TimeBreakdown } from '../types';
import { padZero } from '../utils/dateCalculations';

interface LoveSectionProps {
  loveElapsed: TimeBreakdown;
}

export const LoveSection: React.FC<LoveSectionProps> = ({ loveElapsed }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { el.classList.add('section-visible'); el.classList.remove('section-hidden'); }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="love" ref={sectionRef} className="section-hidden py-20 px-4 sm:px-6 lg:px-8 relative">
      {/* Nebula glow */}
      <div className="pointer-events-none absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-rose-600/6 rounded-full blur-[100px]" />

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold
            bg-rose-950/40 text-rose-300 border border-rose-500/30 mb-3">
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
            <span>Love Story Chapter ❤️</span>
          </div>
          <h2 className="font-serif-romantic text-3xl sm:text-5xl font-bold text-rose-galaxy mb-3">
            {RELATIONSHIP_CONFIG.loveSection.title}
          </h2>
          <p className="text-base sm:text-lg text-rose-300/80 max-w-xl mx-auto">
            {RELATIONSHIP_CONFIG.loveSection.subtitle}
          </p>
        </div>

        {/* Gradient card */}
        <div className="relative rounded-3xl p-6 sm:p-10 shadow-2xl border border-rose-500/20
          bg-gradient-to-br from-rose-950/60 via-purple-950/40 to-violet-950/60
          backdrop-blur-xl overflow-hidden">
          {/* Glows */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

          {/* Animated heart */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-rose-600 to-violet-600
                flex items-center justify-center
                shadow-[0_0_30px_rgba(244,63,94,0.6)] animate-float3d">
                <Heart className="w-8 h-8 text-white fill-white animate-heart-pulse" />
              </div>
              <Sparkles className="absolute -top-1 -right-1 w-5 h-5 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
            </div>
          </div>

          {/* Hero stat */}
          <div className="text-center mb-8 pb-8 border-b border-rose-500/20">
            <span className="text-xs uppercase tracking-widest font-semibold text-rose-300/70">
              Total Days of Choosing You
            </span>
            <div className="flex items-center justify-center gap-3 my-2">
              <span className="font-mono-numbers text-5xl sm:text-7xl font-extrabold text-rose-galaxy">
                {loveElapsed.totalDays.toLocaleString()}
              </span>
              <span className="font-serif-romantic text-2xl sm:text-3xl text-rose-400 italic">Days</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400">
              Live elapsed love timer starting {RELATIONSHIP_CONFIG.loveDisplayDate}
            </p>
          </div>

          {/* 6-unit breakdown */}
          <div className="mb-8">
            <h3 className="text-xs font-bold uppercase tracking-wider text-rose-300/80 mb-4 flex items-center gap-2">
              <Flame className="w-4 h-4 text-rose-400" />
              <span>Full Calendar Journey</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-6 gap-3 sm:gap-4">
              {[
                { label: 'Years',   val: loveElapsed.years },
                { label: 'Months',  val: loveElapsed.months },
                { label: 'Days',    val: loveElapsed.days },
                { label: 'Hours',   val: padZero(loveElapsed.hours) },
                { label: 'Minutes', val: padZero(loveElapsed.minutes) },
                { label: 'Seconds', val: padZero(loveElapsed.seconds) },
              ].map((item, idx) => (
                <div key={idx} className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-rose-500/15 text-center">
                  <span className="font-mono-numbers text-xl sm:text-2xl font-bold text-rose-200">{item.val}</span>
                  <span className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-1">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Totals */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
            {[
              {
                label: 'Total Hours',
                val: loveElapsed.totalHours.toLocaleString(),
                sub: 'Hours of unconditional love',
                Icon: Clock,
                containerCls: 'bg-rose-500/10 border-rose-500/20',
                titleCls: 'text-rose-300',
                valCls: 'text-rose-200',
              },
              {
                label: 'Total Minutes',
                val: loveElapsed.totalMinutes.toLocaleString(),
                sub: 'Minutes cherishing you',
                Icon: Sparkles,
                containerCls: 'bg-pink-500/10 border-pink-500/20',
                titleCls: 'text-pink-300',
                valCls: 'text-pink-200',
              },
              {
                label: 'Total Seconds',
                val: loveElapsed.totalSeconds.toLocaleString(),
                sub: 'Every second counted',
                Icon: InfinityIcon,
                containerCls: 'bg-violet-500/10 border-violet-500/20',
                titleCls: 'text-violet-300',
                valCls: 'text-violet-200',
              },
            ].map(({ label, val, sub, Icon, containerCls, titleCls, valCls }, i) => (
              <div key={i} className={`p-4 rounded-2xl border text-center ${containerCls}`}>
                <span className={`text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 mb-1 ${titleCls}`}>
                  <Icon className="w-3.5 h-3.5" /> {label}
                </span>
                <span className={`font-mono-numbers text-xl sm:text-2xl font-bold ${valCls}`}>{val}</span>
                <span className="block text-[10px] text-slate-400 mt-0.5">{sub}</span>
              </div>
            ))}
          </div>

          {/* Quote */}
          <div className="p-5 sm:p-6 rounded-2xl bg-rose-950/50 border-l-4 border-rose-500
            text-center sm:text-left flex flex-col sm:flex-row items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0">
              <Heart className="w-6 h-6 text-rose-400 fill-rose-400" />
            </div>
            <p className="font-serif-romantic italic text-base sm:text-lg text-rose-200/90">
              "{RELATIONSHIP_CONFIG.loveSection.message}"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
