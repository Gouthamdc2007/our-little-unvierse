import { useState, useRef, useEffect, useCallback } from 'react';
import { RELATIONSHIP_CONFIG, SOUTH_INDIAN_ROMANTIC_PLAYLIST } from '../data/relationship';
import type { SouthIndianSong } from '../types';

export function useAudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [volume, setVolumeState] = useState(RELATIONSHIP_CONFIG.music.defaultVolume);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [activeSong, setActiveSong] = useState<SouthIndianSong>(
    SOUTH_INDIAN_ROMANTIC_PLAYLIST[0]
  );
  const [isSynthesizerFallback, setIsSynthesizerFallback] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const activeSongRef = useRef<SouthIndianSong>(SOUTH_INDIAN_ROMANTIC_PLAYLIST[0]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const synthTimerRef = useRef<number | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const volumeRef = useRef<number>(RELATIONSHIP_CONFIG.music.defaultVolume);

  // Keep refs in sync with state
  useEffect(() => {
    activeSongRef.current = activeSong;
  }, [activeSong]);

  useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);

  // Soulful South Indian Flute & Strings Synthesizer (Carnatic / Kalyani Raga romance notes)
  const startRomanticSouthIndianSynth = useCallback(() => {
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContextClass();
      }

      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      if (!gainNodeRef.current) {
        const masterGain = ctx.createGain();
        masterGain.gain.value = volumeRef.current * 0.45;
        masterGain.connect(ctx.destination);
        gainNodeRef.current = masterGain;
      }

      // Melodic notes (Hz): Kalyani / D major romantic phrases
      const melodicPhrases = [
        // "Inkem Inkem Inkem Kaavaale..."
        [
          { f: 369.99, d: 0.5 },
          { f: 440.00, d: 0.5 },
          { f: 493.88, d: 0.7 },
          { f: 440.00, d: 0.5 },
          { f: 369.99, d: 0.6 },
          { f: 329.63, d: 0.5 },
          { f: 293.66, d: 0.9 },
        ],
        // "Munbe Vaa En Anbe Vaa..."
        [
          { f: 329.63, d: 0.5 },
          { f: 369.99, d: 0.5 },
          { f: 440.00, d: 0.6 },
          { f: 369.99, d: 0.5 },
          { f: 329.63, d: 0.5 },
          { f: 293.66, d: 0.9 },
        ],
        // "Oonu Vaa En Uyire Vaa..."
        [
          { f: 440.00, d: 0.5 },
          { f: 493.88, d: 0.6 },
          { f: 554.37, d: 0.7 },
          { f: 587.33, d: 0.9 },
          { f: 554.37, d: 0.5 },
          { f: 493.88, d: 0.6 },
          { f: 440.00, d: 1.1 },
        ],
      ];

      const droneChords = [
        [146.83, 220.00, 293.66], // D chord
        [123.47, 185.00, 246.94], // Bm chord
        [98.00, 146.83, 196.00],  // G chord
      ];

      let phraseIndex = 0;

      const playPhrase = () => {
        if (!ctx || ctx.state === 'closed' || !gainNodeRef.current) return;
        const currentNotes = melodicPhrases[phraseIndex % melodicPhrases.length];
        const currentChord = droneChords[phraseIndex % droneChords.length];
        phraseIndex++;

        const now = ctx.currentTime;

        // Drone chords
        currentChord.forEach((freq) => {
          const osc = ctx.createOscillator();
          const noteGain = ctx.createGain();

          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now);

          noteGain.gain.setValueAtTime(0.0001, now);
          noteGain.gain.exponentialRampToValueAtTime(0.18, now + 0.6);
          noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.2);

          osc.connect(noteGain);
          noteGain.connect(gainNodeRef.current!);

          osc.start(now);
          osc.stop(now + 4.3);
        });

        // Flute melody
        let timeOffset = 0;
        currentNotes.forEach((note) => {
          const noteTime = now + timeOffset;
          const osc = ctx.createOscillator();
          const noteGain = ctx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(note.f, noteTime);

          noteGain.gain.setValueAtTime(0.0001, noteTime);
          noteGain.gain.exponentialRampToValueAtTime(0.45, noteTime + 0.08);
          noteGain.gain.exponentialRampToValueAtTime(0.0001, noteTime + note.d);

          osc.connect(noteGain);
          noteGain.connect(gainNodeRef.current!);

          osc.start(noteTime);
          osc.stop(noteTime + note.d + 0.05);

          timeOffset += note.d * 0.95;
        });
      };

      playPhrase();
      if (synthTimerRef.current) clearInterval(synthTimerRef.current);
      synthTimerRef.current = window.setInterval(playPhrase, 4300);
    } catch {
      // Audio context blocked
    }
  }, []);

  const stopRomanticSynth = useCallback(() => {
    if (synthTimerRef.current) {
      clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
  }, []);

  // Forward declaration ref for advancing playlist
  const advanceToNextSongRef = useRef<() => void>(() => {});

  // Initialize persistent Audio element ONCE on mount
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audio.volume = volumeRef.current;
    audio.src = activeSongRef.current.audioSrc;
    audioRef.current = audio;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
      setIsLoading(false);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      if (audio.duration && Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
    };

    const handleWaiting = () => {
      setIsLoading(true);
    };

    const handlePlaying = () => {
      setIsLoading(false);
      setIsPlaying(true);
      setIsSynthesizerFallback(false);
    };

    const handlePause = () => {
      setIsPlaying(false);
      setIsLoading(false);
    };

    const handleEnded = () => {
      // Advance to next song when current track ends
      advanceToNextSongRef.current();
    };

    const handleError = () => {
      // Only handle if this is an actual playback failure on active audio source
      if (audio.error && audio.error.code !== 0) {
        console.warn(`Audio stream failed for ${activeSongRef.current.title}. Falling back to flute melody synthesizer.`);
        setIsLoading(false);
        setIsSynthesizerFallback(true);
      }
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.pause();
      audio.src = '';
      stopRomanticSynth();
    };
  }, [stopRomanticSynth]);

  // Volume setter
  const setVolume = useCallback((val: number) => {
    const clamped = Math.max(0, Math.min(1, val));
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = clamped * 0.45;
    }
  }, []);

  // Select and immediately play a song
  const selectSong = useCallback((song: SouthIndianSong) => {
    setActiveSong(song);
    activeSongRef.current = song;
    setIsSynthesizerFallback(false);
    stopRomanticSynth();
    setCurrentTime(0);
    setIsLoading(true);

    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.src = song.audioSrc;
      audio.currentTime = 0;
      audio.load();

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setIsLoading(false);
          })
          .catch((err: unknown) => {
            const error = err as Error;
            if (error.name === 'AbortError') {
              // Harmless interruption when quickly clicking songs
              return;
            }
            console.warn('Audio playback error, falling back to romantic flute synth:', err);
            setIsLoading(false);
            setIsSynthesizerFallback(true);
            startRomanticSouthIndianSynth();
            setIsPlaying(true);
          });
      }
    }
  }, [startRomanticSouthIndianSynth, stopRomanticSynth]);

  // Skip to next song in playlist
  const nextSong = useCallback(() => {
    const currentIndex = SOUTH_INDIAN_ROMANTIC_PLAYLIST.findIndex(
      (s) => s.id === activeSongRef.current.id
    );
    const nextIndex = (currentIndex + 1) % SOUTH_INDIAN_ROMANTIC_PLAYLIST.length;
    selectSong(SOUTH_INDIAN_ROMANTIC_PLAYLIST[nextIndex]);
  }, [selectSong]);

  // Skip to previous song in playlist
  const prevSong = useCallback(() => {
    const currentIndex = SOUTH_INDIAN_ROMANTIC_PLAYLIST.findIndex(
      (s) => s.id === activeSongRef.current.id
    );
    const prevIndex =
      (currentIndex - 1 + SOUTH_INDIAN_ROMANTIC_PLAYLIST.length) %
      SOUTH_INDIAN_ROMANTIC_PLAYLIST.length;
    selectSong(SOUTH_INDIAN_ROMANTIC_PLAYLIST[prevIndex]);
  }, [selectSong]);

  // Connect advanceToNextSongRef so ended handler can trigger it
  useEffect(() => {
    advanceToNextSongRef.current = nextSong;
  }, [nextSong]);

  // Toggle play/pause
  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      stopRomanticSynth();
      setIsPlaying(false);
      setIsLoading(false);
    } else {
      if (isSynthesizerFallback) {
        startRomanticSouthIndianSynth();
        setIsPlaying(true);
        return;
      }

      setIsLoading(true);
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setIsLoading(false);
          })
          .catch((err: unknown) => {
            const error = err as Error;
            if (error.name === 'AbortError') {
              return;
            }
            console.warn('Audio playback error, falling back to romantic flute synth:', err);
            setIsLoading(false);
            setIsSynthesizerFallback(true);
            startRomanticSouthIndianSynth();
            setIsPlaying(true);
          });
      }
    }
  }, [isPlaying, isSynthesizerFallback, startRomanticSouthIndianSynth, stopRomanticSynth]);

  // Seek to specific timestamp
  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = time;
      setCurrentTime(time);
    }
  }, []);

  return {
    isPlaying,
    isLoading,
    currentTime,
    duration,
    seek,
    volume,
    setVolume,
    activeSong,
    selectSong,
    nextSong,
    prevSong,
    playlist: SOUTH_INDIAN_ROMANTIC_PLAYLIST,
    togglePlay,
    isSynthesizerFallback,
  };
}
