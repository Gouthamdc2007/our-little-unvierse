import React, { useEffect, useRef } from 'react';
import { Users, Clock, Sparkles, HeartHandshake, Calendar } from 'lucide-react';
import { RELATIONSHIP_CONFIG } from '../data/relationship';
import type { TimeBreakdown } from '../types';
import { padZero } from '../utils/dateCalculations';

interface FriendshipSectionProps {
  friendshipElapsed: TimeBreakdown;
}

export const FriendshipSection: React.FC<FriendshipSectionProps> = ({ friendshipElapsed }) => {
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
    <section id="friendship" ref={sectionRef} className="section-hidden py-20 px-4 sm:px-6 lg:px-8 relative">
      {/* Nebula glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-amber-500/6 rounded-full blur-[80px]" />

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold
            bg-amber-950/40 text-amber-300 border border-amber-500/30 mb-3">
            <Users className="w-3.5 h-3.5 text-amber-400" />
            <span>Friendship Chapter 🫂</span>
          </div>
          <h2 className="font-serif-romantic text-3xl sm:text-5xl font-bold text-galaxy-gradient mb-3">
            {RELATIONSHIP_CONFIG.friendshipSection.title}
          </h2>
          <p className="text-base sm:text-lg text-violet-300/80 max-w-xl mx-auto">
            {RELATIONSHIP_CONFIG.friendshipSection.subtitle}
          </p>
        </div>

        <div className="glass-card rounded-3xl p-6 sm:p-10 shadow-xl border border-violet-500/15 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-500/6 rounded-full blur-3xl pointer-events-none" />

          {/* Hero big stat */}
          <div className="text-center mb-8 pb-8 border-b border-violet-500/15">
            <span className="text-xs uppercase tracking-widest font-semibold text-slate-400">
              Total Days of Treasured Friendship
            </span>
            <div className="flex items-center justify-center gap-3 my-2">
              <span className="font-mono-numbers text-5xl sm:text-7xl font-extrabold text-galaxy-gradient">
                {friendshipElapsed.totalDays.toLocaleString()}
              </span>
              <span className="font-serif-romantic text-2xl sm:text-3xl text-amber-400 italic">Days</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500">
              Measuring elapsed calendar time from the first hello on {RELATIONSHIP_CONFIG.friendshipDisplayDate}
            </p>
          </div>

          {/* Time breakdown grid */}
          <div className="mb-8">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-violet-400" />
              <span>Calendar Elapsed Time Breakdown</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
              {[
                { label: 'Months',  val: friendshipElapsed.months },
                { label: 'Days',    val: friendshipElapsed.days },
                { label: 'Hours',   val: padZero(friendshipElapsed.hours) },
                { label: 'Minutes', val: padZero(friendshipElapsed.minutes) },
                { label: 'Seconds', val: padZero(friendshipElapsed.seconds) },
              ].map((item, idx) => (
                <div key={idx} className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-violet-500/15 text-center">
                  <span className="font-mono-numbers text-xl sm:text-2xl font-bold text-violet-200">{item.val}</span>
                  <span className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider mt-1">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Total units */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
            {[
              {
                label: 'Total Hours',
                val: friendshipElapsed.totalHours.toLocaleString(),
                sub: 'Elapsed calendar hours',
                icon: Clock,
                containerCls: 'bg-amber-500/10 border-amber-500/20',
                titleCls: 'text-amber-300',
                valCls: 'text-amber-200',
              },
              {
                label: 'Total Minutes',
                val: friendshipElapsed.totalMinutes.toLocaleString(),
                sub: 'Minutes of memories',
                icon: Sparkles,
                containerCls: 'bg-rose-500/10 border-rose-500/20',
                titleCls: 'text-rose-300',
                valCls: 'text-rose-200',
              },
              {
                label: 'Total Seconds',
                val: friendshipElapsed.totalSeconds.toLocaleString(),
                sub: 'Live ticking counter',
                icon: HeartHandshake,
                containerCls: 'bg-violet-500/10 border-violet-500/20',
                titleCls: 'text-violet-300',
                valCls: 'text-violet-200',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className={`p-4 rounded-2xl border text-center ${item.containerCls}`}>
                  <span className={`text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 mb-1 ${item.titleCls}`}>
                    <Icon className="w-3.5 h-3.5" /> {item.label}
                  </span>
                  <span className={`font-mono-numbers text-xl sm:text-2xl font-bold ${item.valCls}`}>{item.val}</span>
                  <span className="block text-[10px] text-slate-400 mt-0.5">{item.sub}</span>
                </div>
              );
            })}
          </div>

          {/* Quote */}
          <div className="p-5 sm:p-6 rounded-2xl bg-violet-950/40 border-l-4 border-amber-400 text-center sm:text-left flex flex-col sm:flex-row items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6 text-amber-400" />
            </div>
            <p className="font-serif-romantic italic text-base sm:text-lg text-violet-200">
              "{RELATIONSHIP_CONFIG.friendshipSection.message}"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
