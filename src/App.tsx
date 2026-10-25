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
import { GalaxyBackground } from './components/GalaxyBackground';
import { ConstellationLayer } from './components/ConstellationLayer';
import { GalacticReveal } from './components/GalacticReveal';

export function App() {
  const { isDark, toggleTheme } = useTheme();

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
  const [discoveredCount, setDiscoveredCount] = useState(0);

  return (
    <div className="relative min-h-screen selection:bg-violet-500/20 selection:text-violet-200">
      {/* Galaxy Animated Starfield Background */}
      <GalaxyBackground />

      {/* Interactive Constellation Layer (fixed overlay) */}
      <ConstellationLayer
        discoveredCount={discoveredCount}
        onDiscover={() => setDiscoveredCount((v) => v + 1)}
      />

      {/* Desktop Sparkle Trail Cursor */}
      <SparkleCursor />

      {/* Navigation Bar */}
      <Navbar
        isDark={isDark}
        toggleTheme={toggleTheme}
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

        {/* Friendship Counter */}
        <FriendshipSection friendshipElapsed={friendshipElapsed} />

        {/* Love Counter */}
        <LoveSection loveElapsed={loveElapsed} />

        {/* Special Date Anniversaries */}
        <AnniversaryCountdown
          upcomingAnniversary={upcomingAnniversary}
          friendshipAnniversary={friendshipAnniversary}
          loveAnniversary={loveAnniversary}
        />

        {/* Relationship Timeline */}
        <Timeline />

        {/* Personal Love Letter */}
        <LoveLetter />

        {/* Galactic Reveal — Final Section */}
        <GalacticReveal />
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

      {/* Interactive Surprise Modal */}
      <SurpriseModal
        isOpen={isSurpriseOpen}
        onClose={() => setIsSurpriseOpen(false)}
      />
    </div>
  );
}

export default App;
