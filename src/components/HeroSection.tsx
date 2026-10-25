import React, { useState, useEffect, useCallback } from 'react';
import { Heart, Sparkles, Gift, ArrowDown, Star } from 'lucide-react';
import { RELATIONSHIP_CONFIG } from '../data/relationship';
import type { TimeBreakdown } from '../types';
import { padZero } from '../utils/dateCalculations';

interface HeroSectionProps {
  loveElapsed: TimeBreakdown;
  onOpenSurprise: () => void;
}

const GALAXY_FACTS = [
  'Every star you see has been burning for millions of years — just like my love for you.',
  'In the Milky Way alone, there are 100 billion stars. You outshine every single one.',
  'Light from distant stars takes years to reach us — but my heart found you instantly.',
  "The universe is 13.8 billion years old. I'd wait every second of it for you.",
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  loveElapsed,
  onOpenSurprise,
}) => {
  const quote = RELATIONSHIP_CONFIG.mainTagline;
  const [displayedQuote, setDisplayedQuote] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [factIndex, setFactIndex] = useState(0);
  const [showFact, setShowFact] = useState(true);

  // Typing animation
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

  // Rotate galaxy facts
  useEffect(() => {
    const timer = setInterval(() => {
      setShowFact(false);
      setTimeout(() => {
        setFactIndex((i) => (i + 1) % GALAXY_FACTS.length);
        setShowFact(true);
      }, 400);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const scrollToTimeline = useCallback(() => {
    document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const counterUnits = [
    { label: 'Years',   value: loveElapsed.years },
    { label: 'Months',  value: loveElapsed.months },
    { label: 'Days',    value: loveElapsed.days },
    { label: 'Hours',   value: padZero(loveElapsed.hours) },
    { label: 'Minutes', value: padZero(loveElapsed.minutes) },
    { label: 'Seconds', value: padZero(loveElapsed.seconds) },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 text-center overflow-hidden"
    >
      {/* Large nebula glows for depth */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-violet-700/10 blur-[100px] animate-soft-glow" />
        <div className="absolute top-2/3 right-0 w-[400px] h-[400px] rounded-full bg-pink-600/8 blur-[80px] animate-soft-glow" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-0 w-[300px] h-[300px] rounded-full bg-purple-800/10 blur-[70px] animate-soft-glow" style={{ animationDelay: '3s' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {/* Couple Names Badge */}
        <div className="animate-fade-in-up mb-6" style={{ animationDelay: '0.1s', animationFillMode: 'both', opacity: 0 }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold
            bg-white/5 border border-violet-400/30 text-violet-200 shadow-lg shadow-violet-900/30 backdrop-blur-sm">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="text-slate-300">{RELATIONSHIP_CONFIG.partnerOneName}</span>
            <span className="text-[10px] text-violet-400">(Nana · Kanna)</span>
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 animate-heart-pulse" />
            <span className="text-slate-300">{RELATIONSHIP_CONFIG.partnerTwoName}</span>
            <span className="text-[10px] text-violet-400">(Papa · Amu)</span>
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          </div>
        </div>

        {/* Animated Central Galaxy Heart */}
        <div className="relative mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'both', opacity: 0 }}>
          {/* Orbit rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-40 h-40 rounded-full border border-violet-500/20 animate-spin" style={{ animationDuration: '20s' }} />
          </div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-28 h-28 rounded-full border border-pink-400/20 animate-spin" style={{ animationDuration: '14s', animationDirection: 'reverse' }} />
          </div>

          {/* Pulsing ring */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-20 h-20 rounded-full bg-violet-500/20 animate-ripple" />
          </div>

          {/* Core */}
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full
            bg-gradient-to-tr from-violet-600 via-purple-500 to-pink-500
            shadow-[0_0_40px_rgba(139,92,246,0.6),0_0_80px_rgba(139,92,246,0.3)]
            flex items-center justify-center animate-float3d">
            <Heart className="w-10 h-10 sm:w-12 sm:h-12 text-white fill-white animate-heart-pulse drop-shadow-xl" />
          </div>

          {/* Orbiting sparkle */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div style={{ animation: 'galaxyOrbit 8s linear infinite' }}>
              <Sparkles className="w-4 h-4 text-amber-300" />
            </div>
          </div>
        </div>

        {/* Title */}
        <h1
          className="font-serif-romantic text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-4 animate-fade-in-up"
          style={{ animationDelay: '0.35s', animationFillMode: 'both', opacity: 0 }}
        >
          <span className="text-galaxy-gradient">{RELATIONSHIP_CONFIG.title}</span>
        </h1>

        {/* Subtitle */}
        <p
          className="font-serif-romantic italic text-lg sm:text-2xl text-violet-300/90 max-w-2xl mb-3 animate-fade-in-up"
          style={{ animationDelay: '0.5s', animationFillMode: 'both', opacity: 0 }}
        >
          "{RELATIONSHIP_CONFIG.heroSubtitle}"
        </p>

        {/* Typing Tagline */}
        <div className="min-h-[2rem] flex items-center justify-center mb-8 animate-fade-in-up"
          style={{ animationDelay: '0.65s', animationFillMode: 'both', opacity: 0 }}>
          <p className="text-sm sm:text-base font-medium text-slate-300/80">
            {displayedQuote}
            <span className={`inline-block w-1.5 h-4 ml-1 bg-violet-400 align-middle ${isTypingComplete ? 'animate-pulse' : 'opacity-100'}`} />
          </p>
        </div>

        {/* Love Live Counter Glass Card */}
        <div
          className="w-full max-w-3xl glass-card rounded-3xl p-6 sm:p-8 mb-8 animate-fade-in-up animate-cosmic-pulse"
          style={{ animationDelay: '0.8s', animationFillMode: 'both', opacity: 0 }}
        >
          {/* Header row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6 pb-4 border-b border-violet-500/20">
            <div className="flex items-center gap-2">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500" />
              </span>
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-rose-300">
                Loving You Every Second Since {RELATIONSHIP_CONFIG.loveDisplayDate}
              </span>
            </div>
            <div className="px-3 py-1 rounded-full text-xs font-semibold bg-rose-950/60 border border-rose-500/30 text-rose-300 flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
              <span>{loveElapsed.totalDays.toLocaleString()} Days of Love</span>
            </div>
          </div>

          {/* 6-unit grid */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-4">
            {counterUnits.map((unit, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl
                  bg-white/5 border border-violet-500/15 shadow-inner"
              >
                <span className="font-mono-numbers text-2xl sm:text-4xl font-bold text-galaxy-gradient">
                  {unit.value}
                </span>
                <span className="text-[11px] sm:text-xs font-medium text-slate-400 mt-1 uppercase tracking-wider">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          <p className="text-xs sm:text-sm text-slate-500 mt-5 italic">
            "Nana &amp; Papa — every second is a heartbeat closer to forever."
          </p>
        </div>

        {/* Rotating galaxy fact */}
        <div
          className="mb-8 px-5 py-3 rounded-2xl glass-card max-w-xl w-full text-center animate-fade-in-up"
          style={{ animationDelay: '1s', animationFillMode: 'both', opacity: 0 }}
        >
          <p
            className={`text-xs sm:text-sm text-violet-300/80 italic font-serif-romantic transition-opacity duration-400 ${showFact ? 'opacity-100' : 'opacity-0'}`}
          >
            ✨ {GALAXY_FACTS[factIndex]}
          </p>
        </div>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto animate-fade-in-up"
          style={{ animationDelay: '1.1s', animationFillMode: 'both', opacity: 0 }}
        >
          <button
            onClick={scrollToTimeline}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-white
              bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600
              hover:from-violet-500 hover:to-pink-500
              shadow-lg shadow-violet-700/40 hover:shadow-violet-500/50
              transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200
              flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>Our Journey ❤️</span>
            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </button>

          <button
            onClick={onOpenSurprise}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold
              text-violet-200 bg-white/5 hover:bg-white/10
              border border-violet-400/30 hover:border-violet-400/60
              shadow-md hover:shadow-lg hover:shadow-violet-700/30
              transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200
              flex items-center justify-center gap-2 cursor-pointer group backdrop-blur-sm"
          >
            <Gift className="w-4 h-4 text-violet-400 group-hover:rotate-12 transition-transform" />
            <span>A Little Surprise 💌</span>
          </button>
        </div>
      </div>
    </section>
  );
};
