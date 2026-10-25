export interface TimeBreakdown {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
  isPastOrNow: boolean;
}

export interface AnniversaryInfo {
  title: string;
  type: 'friendship' | 'love';
  nextDate: Date;
  anniversaryYearCount: number;
  daysRemaining: number;
  hoursRemaining: number;
  minutesRemaining: number;
  secondsRemaining: number;
  isToday: boolean;
  totalSecondsRemaining: number;
}

export interface TimelineMilestone {
  id: string;
  dateStr: string;
  displayDate: string;
  title: string;
  subtitle?: string;
  description: string;
  category: 'friendship' | 'love' | 'milestone' | 'future';
  iconType: 'users' | 'heart' | 'sparkles' | 'gift' | 'camera' | 'star';
  isHighlighted?: boolean;
}

export interface SurpriseMessage {
  prompt: string;
  title: string;
  message: string;
  compliments: string[];
  finalQuote: string;
}

export interface SouthIndianSong {
  id: string;
  title: string;
  movie: string;
  language: 'Telugu' | 'Tamil';
  singer: string;
  composer: string;
  lyricsHighlight: string;
  audioSrc: string;
  youtubeId?: string;
}
