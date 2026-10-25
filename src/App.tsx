import { useState } from 'react';
import { useRelationshipTimer } from './hooks/useRelationshipTimer';
import { useTheme } from './hooks/useTheme';
import { useAudioPlayer } from './hooks/useAudioPlayer';

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FriendshipSection } from './components/FriendshipSection';
import { LoveSection } from './components/LoveSection';
import { AnniversaryCountdown } from './components/AnniversaryCountdown';
import { Timeline } from './components/Timeline';
import { LoveLetter } from './components/LoveLetter';
import { SurpriseModal } from './components/SurpriseModal';
import { MusicPlayer } from './components/MusicPlayer';
import { Footer } from './components/Footer';
import { SparkleCursor } from './components/SparkleCursor';
import { FloatingHeartsBackground } from './components/FloatingHeartsBackground';

export function App() {
  const {
    theme,
    toggleTheme,
    backgroundMood,
    cycleBackgroundMood,
  } = useTheme();

  const {
    friendshipElapsed,
    loveElapsed,
    upcomingAnniversary,
    friendshipAnniversary,
    loveAnniversary,
  } = useRelationshipTimer();

  const {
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
    playlist,
    togglePlay,
    isSynthesizerFallback,
  } = useAudioPlayer();

  const [isSurpriseOpen, setIsSurpriseOpen] = useState(false);

  return (
    <div className="relative min-h-screen selection:bg-rose-500/20 selection:text-rose-600 dark:selection:text-rose-300">
      {/* Background Animated Floating Hearts & Stars */}
      <FloatingHeartsBackground />

      {/* Desktop Sparkle Trail Cursor */}
      <SparkleCursor />

      {/* Navigation Bar */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        backgroundMood={backgroundMood}
        cycleBackgroundMood={cycleBackgroundMood}
        isPlayingMusic={isPlaying}
        toggleMusic={togglePlay}
        onOpenSurprise={() => setIsSurpriseOpen(true)}
      />

      {/* Main Content */}
      <main className="relative z-10 flex flex-col gap-12 sm:gap-20">
        {/* Hero Section */}
        <HeroSection
          loveElapsed={loveElapsed}
          onOpenSurprise={() => setIsSurpriseOpen(true)}
        />

        {/* Section 4: Friendship Counter */}
        <FriendshipSection friendshipElapsed={friendshipElapsed} />

        {/* Section 5: Love Counter */}
        <LoveSection loveElapsed={loveElapsed} />

        {/* Section 10: Special Date Anniversaries */}
        <AnniversaryCountdown
          upcomingAnniversary={upcomingAnniversary}
          friendshipAnniversary={friendshipAnniversary}
          loveAnniversary={loveAnniversary}
        />

        {/* Section 6: Our Relationship Timeline */}
        <Timeline />

        {/* Section 8: Personal Love Letter */}
        <LoveLetter />
      </main>

      {/* Footer */}
      <Footer
        friendshipElapsed={friendshipElapsed}
        loveElapsed={loveElapsed}
      />

      {/* Floating Audio Player with Telugu & Tamil Love Songs */}
      <MusicPlayer
        isPlaying={isPlaying}
        isLoading={isLoading}
        currentTime={currentTime}
        duration={duration}
        seek={seek}
        togglePlay={togglePlay}
        volume={volume}
        setVolume={setVolume}
        activeSong={activeSong}
        selectSong={selectSong}
        nextSong={nextSong}
        prevSong={prevSong}
        playlist={playlist}
        isSynthesizerFallback={isSynthesizerFallback}
      />

      {/* Section 9: Interactive Surprise Modal */}
      <SurpriseModal
        isOpen={isSurpriseOpen}
        onClose={() => setIsSurpriseOpen(false)}
      />
    </div>
  );
}

export default App;
