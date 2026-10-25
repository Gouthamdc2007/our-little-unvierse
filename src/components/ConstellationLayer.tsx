import React, { useState, useCallback } from 'react';

/**
 * =========================================================================
 * SECRET STAR MESSAGES — CONFIGURABLE
 * Add/remove entries freely. Each star shows on the galaxy canvas overlay.
 * =========================================================================
 */
export interface StarMessage {
  id: string;
  label: string;
  /** % of viewport width */
  x: number;
  /** % of viewport height */
  y: number;
  message: string;
  emoji: string;
}

const STAR_MESSAGES: StarMessage[] = [
  {
    id: 'star-1',
    label: 'Star of Friendship',
    x: 18,
    y: 28,
    message: 'The day we started talking (January 10, 2026), the universe quietly smiled. 🌌',
    emoji: '🫂',
  },
  {
    id: 'star-2',
    label: 'Star of Love',
    x: 75,
    y: 22,
    message: 'March 4, 2026 — the day my heart knew you were the one it had been searching for. 💜',
    emoji: '💜',
  },
  {
    id: 'star-3',
    label: 'Star of Laughter',
    x: 35,
    y: 65,
    message: 'Every time you laugh, somewhere in this universe a new star is born. ✨',
    emoji: '😊',
  },
  {
    id: 'star-4',
    label: 'Star of Nana',
    x: 60,
    y: 55,
    message: "When you call me Nana or Kanna, I feel like the luckiest person in the galaxy. 🌟",
    emoji: '💫',
  },
  {
    id: 'star-5',
    label: 'Star of Papa',
    x: 85,
    y: 70,
    message: "Papa — the name you gave me is my favorite sound in the entire universe, Amu. 🌸",
    emoji: '🌸',
  },
  {
    id: 'star-6',
    label: 'Hidden Heart',
    x: 50,
    y: 38,
    message: 'You are my home. Wherever you are, that is where my universe begins. ❤️',
    emoji: '❤️',
  },
];

interface StarTooltipProps {
  star: StarMessage;
  onClose: () => void;
}

const StarTooltip: React.FC<StarTooltipProps> = ({ star, onClose }) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
    onClick={onClose}
  >
    <div
      onClick={(e) => e.stopPropagation()}
      className="glass-card rounded-3xl p-7 max-w-sm w-full text-center border border-violet-400/30 shadow-2xl shadow-violet-900/50 animate-fade-in-up"
    >
      <div className="text-5xl mb-4">{star.emoji}</div>
      <h4 className="font-serif-romantic text-lg font-bold text-violet-200 mb-3">{star.label}</h4>
      <p className="text-sm text-slate-300 leading-relaxed font-serif-romantic italic">
        "{star.message}"
      </p>
      <button
        onClick={onClose}
        className="mt-5 px-6 py-2 rounded-full text-xs font-semibold text-white
          bg-gradient-to-r from-violet-600 to-pink-600 hover:from-violet-500 hover:to-pink-500
          shadow-md cursor-pointer transition-all"
      >
        ✨ Close
      </button>
    </div>
  </div>
);

interface ConstellationLayerProps {
  discoveredCount: number;
  onDiscover: () => void;
}

export const ConstellationLayer: React.FC<ConstellationLayerProps> = ({ discoveredCount, onDiscover }) => {
  const [activeStarId, setActiveStarId] = useState<string | null>(null);
  const [discovered, setDiscovered] = useState<Set<string>>(new Set());

  const activeStar = STAR_MESSAGES.find((s) => s.id === activeStarId) ?? null;

  const handleStarClick = useCallback((star: StarMessage) => {
    setActiveStarId(star.id);
    if (!discovered.has(star.id)) {
      setDiscovered((prev) => new Set([...prev, star.id]));
      onDiscover();
    }
  }, [discovered, onDiscover]);

  const handleClose = useCallback(() => {
    setActiveStarId(null);
  }, []);

  return (
    <>
      {/* Constellation overlay — fixed so it spans the whole viewport */}
      <div className="pointer-events-none fixed inset-0 z-5" aria-hidden="true">
        {/* Draw SVG lines between adjacent stars */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          {/* Lines between key stars */}
          {[
            [0, 1], [1, 5], [5, 2], [2, 3], [3, 4],
          ].map(([a, b], i) => (
            <line
              key={i}
              x1={`${STAR_MESSAGES[a].x}%`}
              y1={`${STAR_MESSAGES[a].y}%`}
              x2={`${STAR_MESSAGES[b].x}%`}
              y2={`${STAR_MESSAGES[b].y}%`}
              stroke="rgba(167,139,250,0.15)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
          ))}
        </svg>
      </div>

      {/* Interactive star nodes — pointer-events enabled */}
      <div className="fixed inset-0 z-5">
        {STAR_MESSAGES.map((star) => {
          const isDiscovered = discovered.has(star.id);
          return (
            <button
              key={star.id}
              onClick={() => handleStarClick(star)}
              className={`absolute pointer-events-auto constellation-star ${isDiscovered ? 'discovered' : ''}`}
              style={{
                left: `${star.x}%`,
                top:  `${star.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              aria-label={`Tap to discover: ${star.label}`}
              title={star.label}
            >
              {/* Pulse ring for undiscovered */}
              {!isDiscovered && (
                <span className="absolute inset-0 rounded-full bg-violet-400/40 star-pulse-ring" />
              )}
              {/* Star icon */}
              <span
                className={`relative block w-4 h-4 rounded-full ${
                  isDiscovered
                    ? 'bg-amber-300 shadow-[0_0_10px_4px_rgba(251,191,36,0.7)]'
                    : 'bg-violet-300 shadow-[0_0_8px_3px_rgba(167,139,250,0.6)]'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Discovery counter badge (top right) */}
      {discoveredCount > 0 && (
        <div className="fixed top-20 right-4 z-30 px-3 py-1.5 rounded-full text-[11px] font-semibold
          bg-amber-400/20 border border-amber-300/40 text-amber-300 backdrop-blur-sm animate-fade-in">
          ✨ {discoveredCount}/{STAR_MESSAGES.length} stars discovered
        </div>
      )}

      {/* Message tooltip modal */}
      {activeStar && <StarTooltip star={activeStar} onClose={handleClose} />}
    </>
  );
};
