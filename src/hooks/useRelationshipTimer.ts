import { useState, useEffect } from 'react';
import { RELATIONSHIP_CONFIG } from '../data/relationship';
import {
  calculateElapsedTime,
  calculateUpcomingAnniversary,
} from '../utils/dateCalculations';
import type { AnniversaryInfo, TimeBreakdown } from '../types';

export interface UseRelationshipTimerReturn {
  now: Date;
  friendshipElapsed: TimeBreakdown;
  loveElapsed: TimeBreakdown;
  upcomingAnniversary: AnniversaryInfo;
  friendshipAnniversary: AnniversaryInfo;
  loveAnniversary: AnniversaryInfo;
}

export function useRelationshipTimer(): UseRelationshipTimerReturn {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    // Update every 1000ms
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const friendshipElapsed = calculateElapsedTime(RELATIONSHIP_CONFIG.friendshipDate, now);
  const loveElapsed = calculateElapsedTime(RELATIONSHIP_CONFIG.loveDate, now);

  const friendshipAnniversary = calculateUpcomingAnniversary(
    'Friendship Anniversary',
    'friendship',
    RELATIONSHIP_CONFIG.friendshipStartYear,
    RELATIONSHIP_CONFIG.friendshipMonth,
    RELATIONSHIP_CONFIG.friendshipDay,
    now
  );

  const loveAnniversary = calculateUpcomingAnniversary(
    'Love & Proposal Anniversary',
    'love',
    RELATIONSHIP_CONFIG.loveStartYear,
    RELATIONSHIP_CONFIG.loveMonth,
    RELATIONSHIP_CONFIG.loveDay,
    now
  );

  // Pick the closest upcoming anniversary
  const upcomingAnniversary =
    friendshipAnniversary.totalSecondsRemaining <= loveAnniversary.totalSecondsRemaining
      ? friendshipAnniversary
      : loveAnniversary;

  return {
    now,
    friendshipElapsed,
    loveElapsed,
    upcomingAnniversary,
    friendshipAnniversary,
    loveAnniversary,
  };
}
