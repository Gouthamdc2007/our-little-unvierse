import React, { useState } from 'react';
import { Mail, MailOpen, Heart, Sparkles, Feather } from 'lucide-react';
import { RELATIONSHIP_CONFIG } from '../data/relationship';

export const LoveLetter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const letter = RELATIONSHIP_CONFIG.loveLetter;

  return (
    <section id="letter" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-rose-100/80 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-900/60 mb-3 shadow-xs">
            <Mail className="w-3.5 h-3.5 text-rose-500" />
            <span>Words From The Heart 💌</span>
          </div>

          <h2 className="font-serif-romantic text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-3">
            {letter.title}
          </h2>

          <p className="text-base sm:text-lg text-rose-800/80 dark:text-rose-200/80 max-w-xl mx-auto">
            A handwritten note sealed with love, written just for you.
          </p>
        </div>

        {/* Envelope & Letter Container */}
        <div className="flex flex-col items-center">
          {!isOpen ? (
            /* Closed Romantic Envelope */
            <div className="w-full max-w-md relative group cursor-pointer" onClick={() => setIsOpen(true)}>
              {/* Outer Envelope Glow */}
              <div className="absolute inset-0 bg-rose-400/20 rounded-3xl blur-2xl group-hover:bg-rose-500/30 transition-all duration-500" />

              <div className="relative glass-card rounded-3xl p-8 sm:p-12 text-center border-2 border-rose-200/80 dark:border-rose-900/60 shadow-2xl transition-all duration-300 group-hover:-translate-y-2">
                {/* Wax Seal Stamp */}
                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-rose-600 to-red-500 shadow-lg shadow-rose-600/30 flex items-center justify-center mb-6 relative group-hover:scale-110 transition-transform duration-300">
                  <div className="w-16 h-16 rounded-full border-2 border-dashed border-rose-300/60 flex items-center justify-center">
                    <Heart className="w-8 h-8 text-white fill-white animate-pulse" />
                  </div>
                  <Sparkles className="absolute -top-1 -right-1 w-5 h-5 text-amber-300 animate-bounce" />
                </div>

                <h3 className="font-serif-romantic text-2xl font-bold text-gray-800 dark:text-white mb-2">
                  Sealed with Love
                </h3>

                <p className="text-sm text-gray-600 dark:text-gray-300 mb-6 font-serif-romantic italic">
                  "To my favorite person in the entire universe..."
                </p>

                {/* Open Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsOpen(true);
                  }}
                  className="px-8 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 shadow-md shadow-rose-500/25 transform group-hover:scale-105 transition-all flex items-center justify-center gap-2 mx-auto cursor-pointer"
                >
                  <MailOpen className="w-4 h-4" />
                  <span>Open My Letter</span>
                </button>
              </div>
            </div>
          ) : (
            /* Opened Paper Letter */
            <div className="w-full max-w-2xl relative animate-fade-in">
              {/* Paper Glow */}
              <div className="absolute inset-0 bg-rose-400/10 rounded-3xl blur-2xl pointer-events-none" />

              <div className="relative parchment-paper rounded-3xl p-8 sm:p-14 shadow-2xl border border-amber-200/60 dark:border-purple-900/50">
                {/* Letter Header with Stamp */}
                <div className="flex items-center justify-between pb-6 mb-6 border-b border-amber-300/40 dark:border-purple-800/40">
                  <div className="flex items-center gap-2 text-rose-500">
                    <Feather className="w-5 h-5" />
                    <span className="font-serif-romantic italic text-sm text-gray-500 dark:text-gray-400">
                      Handwritten Note
                    </span>
                  </div>

                  <div className="px-3 py-1 rounded-full bg-rose-100/70 dark:bg-rose-950/60 text-[11px] font-semibold text-rose-700 dark:text-rose-300 flex items-center gap-1">
                    <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
                    <span>Forever & Always</span>
                  </div>
                </div>

                {/* Salutation */}
                <h3 className="font-serif-romantic text-2xl sm:text-3xl font-bold text-gray-900 dark:text-rose-100 mb-6">
                  {letter.salutation}
                </h3>

                {/* Letter Body Paragraphs */}
                <div className="space-y-4 text-gray-800 dark:text-gray-200 text-base sm:text-lg leading-relaxed font-serif-romantic">
                  {letter.paragraphs.map((p, idx) => (
                    <p key={idx} className="indent-4 first:indent-0">
                      {p}
                    </p>
                  ))}
                </div>

                {/* Handwritten Signature */}
                <div className="mt-10 pt-6 border-t border-amber-200/40 dark:border-purple-800/30 flex flex-col items-end">
                  <span className="font-signature-romantic text-4xl sm:text-5xl text-rose-600 dark:text-rose-400 transform -rotate-3 select-none">
                    {letter.signature}
                  </span>
                  <span className="text-xs text-gray-400 dark:text-gray-500 mt-1 font-serif-romantic italic">
                    With all my heart
                  </span>
                </div>

                {/* Fold Back Button */}
                <div className="mt-8 pt-4 text-center">
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-xs font-semibold text-rose-500 hover:text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                  >
                    Fold letter back into envelope ✉️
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
