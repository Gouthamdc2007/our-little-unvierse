import React, { useState } from 'react';
import {
  Music,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Heart,
  Loader2,
  Tv,
  X,
} from 'lucide-react';
import type { SouthIndianSong } from '../types';

interface MusicPlayerProps {
  isPlaying: boolean;
  isLoading: boolean;
  currentTime: number;
  duration: number;
  seek: (t: number) => void;
  togglePlay: () => void;
  volume: number;
  setVolume: (v: number) => void;
  activeSong: SouthIndianSong;
  selectSong: (song: SouthIndianSong) => void;
  nextSong?: () => void;
  prevSong?: () => void;
  playlist: SouthIndianSong[];
  isSynthesizerFallback: boolean;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  isPlaying,
  isLoading,
  currentTime,
  duration,
  seek,
  togglePlay,
  volume,
  setVolume,
  activeSong,
  selectSong,
  nextSong,
  prevSong,
  playlist,
  isSynthesizerFallback,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [scrubTime, setScrubTime] = useState(0);

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0 || !Number.isFinite(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const displayedTime = isScrubbing ? scrubTime : currentTime;

  const handleSeekCommit = () => {
    if (isScrubbing) {
      seek(scrubTime);
      setIsScrubbing(false);
    }
  };

  return (
    <>
      <aside
        className="fixed bottom-6 right-6 z-40"
        aria-label="Telugu & Tamil romantic music player"
      >
        <div className="relative">
          {/* Expanded Panel */}
          {isExpanded && (
            <div className="absolute bottom-16 right-0 w-84 sm:w-96 glass-card rounded-3xl p-5 shadow-2xl border border-rose-200/80 dark:border-rose-900/50 mb-2 animate-fade-in text-gray-800 dark:text-gray-100 max-h-[85vh] overflow-y-auto">
              {/* Header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-violet-500/20">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-violet-600 to-pink-600 flex items-center justify-center text-white shadow-xs">
                    <Music className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-violet-400 block leading-none">
                      Romantic Love Tracks
                    </span>
                    <span className="text-[10px] text-violet-300/60">
                      For Nana & Papa (Goutham & Thulasi)
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setIsExpanded(false)}
                  className="p-1.5 rounded-lg text-violet-400 hover:text-violet-200 hover:bg-violet-950/50 transition-colors cursor-pointer"
                  aria-label="Minimize music player"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>

              {/* Currently Active Song Box */}
              <div className="p-4 rounded-2xl bg-[#130d24]/90 border border-violet-500/30 mb-3 shadow-xs">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow-2xs">
                    {activeSong.language} Romance
                  </span>
                  <span className="text-[11px] text-violet-300/70 font-medium truncate">
                    {activeSong.movie}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-white truncate">
                  {activeSong.title}
                </h4>

                <p className="text-xs text-violet-300 font-serif-romantic italic my-1.5">
                  "{activeSong.lyricsHighlight}"
                </p>

                <div className="flex items-center justify-between text-[11px] text-violet-300/60 mt-2">
                  <span className="truncate">Singer: {activeSong.singer}</span>
                  {activeSong.youtubeId && (
                    <button
                      onClick={() => setShowVideoModal(true)}
                      className="px-2 py-0.5 rounded-full bg-violet-950/80 text-violet-300 text-[10px] font-semibold flex items-center gap-1 hover:bg-violet-900 transition-colors cursor-pointer shrink-0 ml-1 border border-violet-500/30"
                    >
                      <Tv className="w-3 h-3 text-violet-400" />
                      <span>Original Video</span>
                    </button>
                  )}
                </div>

                {/* Progress Bar & Seek with Anti-Jitter Scrub Protection */}
                {duration > 0 && (
                  <div className="mt-3">
                    <input
                      type="range"
                      min="0"
                      max={duration || 100}
                      step="0.1"
                      value={displayedTime}
                      onPointerDown={() => {
                        setIsScrubbing(true);
                        setScrubTime(currentTime);
                      }}
                      onChange={(e) => {
                        setScrubTime(parseFloat(e.target.value));
                      }}
                      onPointerUp={handleSeekCommit}
                      onTouchEnd={handleSeekCommit}
                      onMouseUp={handleSeekCommit}
                      className="w-full accent-violet-500 h-1.5 bg-gray-700 rounded-lg cursor-pointer"
                      aria-label="Track progress slider"
                    />
                    <div className="flex justify-between text-[10px] text-violet-300/60 font-mono mt-1">
                      <span>{formatTime(displayedTime)}</span>
                      <span>{formatTime(duration)}</span>
                    </div>
                  </div>
                )}

                {/* Song Navigation Buttons inside Card */}
                <div className="flex items-center justify-center gap-4 mt-3 pt-2 border-t border-violet-500/20">
                  {prevSong && (
                    <button
                      onClick={prevSong}
                      className="p-1.5 rounded-full text-violet-300 hover:text-white hover:bg-violet-900/50 transition-colors cursor-pointer"
                      aria-label="Previous song"
                    >
                      <SkipBack className="w-4 h-4" />
                    </button>
                  )}

                  <button
                    onClick={togglePlay}
                    className="w-9 h-9 rounded-full bg-gradient-to-tr from-violet-600 to-pink-600 text-white flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : isPlaying ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4 ml-0.5" />
                    )}
                  </button>

                  {nextSong && (
                    <button
                      onClick={nextSong}
                      className="p-1.5 rounded-full text-violet-300 hover:text-white hover:bg-violet-900/50 transition-colors cursor-pointer"
                      aria-label="Next song"
                    >
                      <SkipForward className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Volume Slider */}
              <div className="flex items-center gap-3 mb-4 px-1">
                <button
                  onClick={() => setVolume(volume > 0 ? 0 : 0.75)}
                  className="text-violet-300 hover:text-violet-100 transition-colors cursor-pointer"
                  aria-label={volume > 0 ? 'Mute volume' : 'Unmute volume'}
                >
                  {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="w-full accent-violet-500 h-1.5 bg-gray-700 rounded-lg cursor-pointer"
                  aria-label="Volume level"
                />
                <span className="text-[11px] font-mono text-violet-300/60 w-8 text-right">
                  {Math.round(volume * 100)}%
                </span>
              </div>

              {/* Romantic Playlist */}
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-violet-300/60 mb-2 flex items-center gap-1">
                  <Heart className="w-3 h-3 text-pink-500 fill-pink-500" />
                  <span>Choose Your Song (Telugu & Tamil)</span>
                </span>

                <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                  {playlist.map((song) => {
                    const isCurrent = song.id === activeSong.id;
                    return (
                      <button
                        key={song.id}
                        onClick={() => selectSong(song)}
                        className={`w-full text-left p-2.5 rounded-xl text-xs transition-all flex items-center justify-between gap-2 cursor-pointer ${
                          isCurrent
                            ? 'bg-gradient-to-r from-violet-600 to-pink-600 text-white font-semibold shadow-xs'
                            : 'bg-[#18112c]/60 hover:bg-violet-950/40 text-gray-200 border border-violet-500/15'
                        }`}
                      >
                        <div className="truncate">
                          <span className="truncate block font-medium">
                            {song.title}
                          </span>
                          <span
                            className={`text-[10px] block truncate ${
                              isCurrent ? 'text-violet-100' : 'text-violet-300/60'
                            }`}
                          >
                            {song.movie} • {song.singer}
                          </span>
                        </div>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full shrink-0 font-medium ${
                            isCurrent
                              ? 'bg-white/25 text-white'
                              : song.language === 'Telugu'
                              ? 'bg-amber-950/60 text-amber-300 border border-amber-500/20'
                              : 'bg-purple-950/60 text-purple-300 border border-purple-500/20'
                          }`}
                        >
                          {song.language}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Audio Source Status */}
              <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-[10px] text-gray-400 dark:text-gray-500">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  <span>
                    {isSynthesizerFallback ? 'Romantic Flute Melody Mode' : 'Authentic Vocals & Music'}
                  </span>
                </span>
                <span>Nana & Papa ❤️</span>
              </div>
            </div>
          )}

          {/* Floating Pill Button */}
          <div className="flex items-center gap-1.5 p-1.5 sm:p-2 rounded-full glass-card border border-violet-500/30 shadow-lg shadow-violet-900/30 hover:shadow-violet-700/40 transition-all">
            {prevSong && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevSong();
                }}
                className="w-7 h-7 hidden sm:flex items-center justify-center rounded-full text-violet-300 hover:text-white hover:bg-violet-900/40 transition-colors cursor-pointer"
                aria-label="Previous track"
              >
                <SkipBack className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              onClick={togglePlay}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-violet-600 to-pink-600 text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer shadow-md shadow-violet-700/30"
              aria-label={isPlaying ? 'Pause music' : 'Play romantic Telugu/Tamil love song'}
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 ml-0.5" />
              )}
            </button>

            {nextSong && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextSong();
                }}
                className="w-7 h-7 hidden sm:flex items-center justify-center rounded-full text-violet-300 hover:text-white hover:bg-violet-900/40 transition-colors cursor-pointer"
                aria-label="Next track"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Equalizer & Song Title */}
            <div
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-2 px-2 cursor-pointer select-none max-w-[150px] sm:max-w-[200px]"
            >
              <div className="truncate text-left">
                <span className="text-xs font-semibold text-white truncate block">
                  {activeSong.title}
                </span>
                <span className="text-[10px] text-violet-300 block truncate leading-tight">
                  {activeSong.language} • {isPlaying ? 'Playing with Love' : 'Tap to Play'}
                </span>
              </div>

              {isPlaying ? (
                <span className="flex items-end gap-0.5 h-4 w-4 shrink-0" aria-hidden="true">
                  <span className="w-1 bg-violet-400 rounded-full animate-pulse h-2" />
                  <span className="w-1 bg-pink-400 rounded-full animate-bounce h-4" />
                  <span className="w-1 bg-violet-400 rounded-full animate-pulse h-3" />
                </span>
              ) : (
                <Music className="w-4 h-4 text-violet-400 shrink-0" />
              )}

              {isExpanded ? (
                <ChevronDown className="w-3.5 h-3.5 text-violet-400 shrink-0" />
              ) : (
                <ChevronUp className="w-3.5 h-3.5 text-violet-400 shrink-0" />
              )}
            </div>
          </div>
        </div>
      </aside>

      {/* Optional YouTube Video Modal */}
      {showVideoModal && activeSong.youtubeId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in"
          onClick={() => setShowVideoModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#140e24] rounded-3xl overflow-hidden border border-rose-500/30 shadow-2xl"
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-800">
              <div>
                <h3 className="text-sm font-bold text-white">{activeSong.title}</h3>
                <p className="text-xs text-rose-400">
                  {activeSong.movie} • {activeSong.singer}
                </p>
              </div>
              <button
                onClick={() => setShowVideoModal(false)}
                className="p-1.5 rounded-full text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
                aria-label="Close video player"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video w-full">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeSong.youtubeId}?autoplay=1`}
                title={activeSong.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
