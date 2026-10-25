import React, { useState, useEffect } from 'react';
import { Mail, MailOpen, Heart, Sparkles, Feather } from 'lucide-react';
import { RELATIONSHIP_CONFIG } from '../data/relationship';

export const LoveLetter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [typedText, setTypedText] = useState('');
  const letter = RELATIONSHIP_CONFIG.loveLetter;

  // Full letter text for typing animation
  const fullText = [letter.salutation, '', ...letter.paragraphs, '', letter.signature].join('\n');

  // Typing effect when letter opens
  useEffect(() => {
    if (!isOpen) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const id = setTimeout(() => setTypedText(fullText), 0);
      return () => clearTimeout(id);
    }

    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 22);
    return () => clearInterval(timer);
  }, [isOpen, fullText]);

  // Entrance animation
  const sectionRef = React.useRef<HTMLElement>(null);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('section-visible');
          el.classList.remove('section-hidden');
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="letter" ref={sectionRef} className="section-hidden py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold
            bg-rose-950/40 text-rose-300 border border-rose-500/30 mb-3">
            <Mail className="w-3.5 h-3.5 text-rose-400" />
            <span>Words From The Heart 💜</span>
          </div>
          <h2 className="font-serif-romantic text-3xl sm:text-5xl font-bold text-galaxy-gradient mb-3">
            {letter.title}
          </h2>
          <p className="text-base sm:text-lg text-violet-300/80 max-w-xl mx-auto">
            A handwritten note sealed with love, written just for you.
          </p>
        </div>

        <div className="flex flex-col items-center">
          {!isOpen ? (
            /* Closed Envelope */
            <div className="w-full max-w-md relative group cursor-pointer" onClick={() => setIsOpen(true)}>
              <div className="absolute inset-0 bg-violet-600/20 rounded-3xl blur-2xl group-hover:bg-violet-500/30 transition-all duration-500" />
              <div className="relative glass-card rounded-3xl p-8 sm:p-12 text-center border border-violet-400/25
                shadow-2xl shadow-violet-900/40 transition-all duration-300 group-hover:-translate-y-2">
                {/* Wax seal */}
                <div className="w-20 h-20 mx-auto rounded-full
                  bg-gradient-to-tr from-violet-700 to-pink-600
                  shadow-[0_0_30px_rgba(139,92,246,0.6)]
                  flex items-center justify-center mb-6 relative group-hover:scale-110 transition-transform duration-300">
                  <div className="w-16 h-16 rounded-full border-2 border-dashed border-violet-300/50 flex items-center justify-center">
                    <Heart className="w-8 h-8 text-white fill-white animate-pulse" />
                  </div>
                  <Sparkles className="absolute -top-1 -right-1 w-5 h-5 text-amber-300 animate-bounce" />
                </div>

                <h3 className="font-serif-romantic text-2xl font-bold text-white mb-2">
                  Sealed with Love
                </h3>
                <p className="text-sm text-violet-300/80 mb-6 font-serif-romantic italic">
                  "To my favorite person in the entire universe..."
                </p>

                <button
                  onClick={(e) => { e.stopPropagation(); setIsOpen(true); }}
                  className="px-8 py-3 rounded-full font-semibold text-white
                    bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600
                    hover:from-violet-500 hover:to-pink-500
                    shadow-md shadow-violet-700/30 group-hover:scale-105
                    transition-all flex items-center justify-center gap-2 mx-auto cursor-pointer"
                >
                  <MailOpen className="w-4 h-4" />
                  <span>Open My Letter</span>
                </button>
              </div>
            </div>
          ) : (
            /* Open Letter */
            <div className="w-full max-w-2xl relative animate-letter-reveal">
              <div className="absolute inset-0 bg-violet-600/10 rounded-3xl blur-2xl pointer-events-none" />
              <div className="relative parchment-paper rounded-3xl p-8 sm:p-14 shadow-2xl
                shadow-violet-900/40">
                {/* Header */}
                <div className="flex items-center justify-between pb-6 mb-6 border-b border-violet-500/20">
                  <div className="flex items-center gap-2 text-violet-400">
                    <Feather className="w-5 h-5" />
                    <span className="font-serif-romantic italic text-sm text-slate-400">
                      Handwritten Note
                    </span>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-rose-950/60 text-[11px] font-semibold
                    text-rose-300 border border-rose-500/30 flex items-center gap-1">
                    <Heart className="w-3 h-3 fill-rose-400 text-rose-400" />
                    <span>Forever &amp; Always</span>
                  </div>
                </div>

                {/* Typed letter body */}
                <div className="font-serif-romantic text-base sm:text-lg text-slate-200 leading-relaxed whitespace-pre-wrap">
                  {typedText}
                  <span className="inline-block w-1.5 h-5 ml-0.5 bg-violet-400 align-middle animate-pulse" />
                </div>

                {/* Skip animation */}
                {typedText.length < fullText.length && (
                  <button
                    onClick={() => setTypedText(fullText)}
                    className="mt-6 text-xs text-slate-500 hover:text-violet-400 cursor-pointer underline"
                  >
                    Skip animation →
                  </button>
                )}

                {/* Fold back */}
                <div className="mt-8 pt-4 text-center">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      setTypedText('');
                    }}
                    className="text-xs font-semibold text-violet-400 hover:text-violet-300 cursor-pointer hover:underline"
                  >
                    Fold letter back into envelope 💌
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
