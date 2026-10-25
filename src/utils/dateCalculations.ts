import type { AnniversaryInfo, TimeBreakdown } from '../types';

/**
 * Calculates exact calendar elapsed time between a start date and the current moment.
 * Accurately measures calendar years, calendar months, days, hours, minutes, and seconds.
 */
export function calculateElapsedTime(startDate: Date, now: Date = new Date()): TimeBreakdown {
  const startMs = startDate.getTime();
  const nowMs = now.getTime();

  if (nowMs < startMs) {
    return {
      years: 0,
      months: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalDays: 0,
      totalHours: 0,
      totalMinutes: 0,
      totalSeconds: 0,
      isPastOrNow: false,
    };
  }

  const diffMs = nowMs - startMs;
  const totalSeconds = Math.floor(diffMs / 1000);
  const totalMinutes = Math.floor(diffMs / (1000 * 60));
  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  // Calendar decomposition
  const cursor = new Date(startDate.getTime());
  let years = 0;
  let months = 0;

  // Step full calendar years
  while (true) {
    const nextYearDate = new Date(cursor.getTime());
    nextYearDate.setFullYear(nextYearDate.getFullYear() + 1);
    if (nextYearDate.getTime() <= nowMs) {
      cursor.setTime(nextYearDate.getTime());
      years++;
    } else {
      break;
    }
  }

  // Step full calendar months
  while (true) {
    const curYear = cursor.getFullYear();
    const curMonth = cursor.getMonth();
    const curDate = cursor.getDate();

    let targetYear = curYear;
    let targetMonth = curMonth + 1;
    if (targetMonth > 11) {
      targetMonth = 0;
      targetYear++;
    }

    // Days in target month
    const daysInTargetMonth = new Date(targetYear, targetMonth + 1, 0).getDate();
    const clampedDay = Math.min(curDate, daysInTargetMonth);

    const nextMonthDate = new Date(
      targetYear,
      targetMonth,
      clampedDay,
      cursor.getHours(),
      cursor.getMinutes(),
      cursor.getSeconds(),
      cursor.getMilliseconds()
    );

    if (nextMonthDate.getTime() <= nowMs) {
      cursor.setTime(nextMonthDate.getTime());
      months++;
    } else {
      break;
    }
  }

  // Step full calendar days
  const remainingTimeAfterMonths = nowMs - cursor.getTime();
  const days = Math.floor(remainingTimeAfterMonths / (1000 * 60 * 60 * 24));
  cursor.setDate(cursor.getDate() + days);

  // Remaining time for hours, minutes, seconds
  let remainingMs = Math.max(0, nowMs - cursor.getTime());
  const hours = Math.floor(remainingMs / (1000 * 60 * 60));
  remainingMs -= hours * (1000 * 60 * 60);

  const minutes = Math.floor(remainingMs / (1000 * 60));
  remainingMs -= minutes * (1000 * 60);

  const seconds = Math.floor(remainingMs / 1000);

  return {
    years,
    months,
    days,
    hours,
    minutes,
    seconds,
    totalDays,
    totalHours,
    totalMinutes,
    totalSeconds,
    isPastOrNow: true,
  };
}

/**
 * Calculates upcoming anniversary countdown.
 * Automatically shifts to next year once the anniversary date has ended.
 */
export function calculateUpcomingAnniversary(
  title: string,
  type: 'friendship' | 'love',
  startYear: number,
  month1Indexed: number,
  day: number,
  now: Date = new Date()
): AnniversaryInfo {
  const currentYear = now.getFullYear();

  // Check if today is the anniversary (same month and day)
  const isToday = now.getMonth() === month1Indexed - 1 && now.getDate() === day;

  // Check if this year's anniversary day is past
  let targetYear = currentYear;
  const anniversaryThisYearEnd = new Date(targetYear, month1Indexed - 1, day, 23, 59, 59, 999);

  // If this year's anniversary is already past (after 23:59:59), move target to next year
  if (now.getTime() > anniversaryThisYearEnd.getTime()) {
    targetYear = currentYear + 1;
  }

  const nextAnniversaryDate = new Date(targetYear, month1Indexed - 1, day, 0, 0, 0, 0);
  const anniversaryYearCount = targetYear - startYear;

  const diffMs = Math.max(0, nextAnniversaryDate.getTime() - now.getTime());
  const totalSecondsRemaining = Math.floor(diffMs / 1000);

  const daysRemaining = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hoursRemaining = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutesRemaining = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  const secondsRemaining = Math.floor((diffMs % (1000 * 60)) / 1000);

  return {
    title,
    type,
    nextDate: nextAnniversaryDate,
    anniversaryYearCount,
    daysRemaining,
    hoursRemaining,
    minutesRemaining,
    secondsRemaining,
    isToday,
    totalSecondsRemaining,
  };
}

/**
 * Format numbers with zero padding
 */
export function padZero(num: number): string {
  return num < 10 ? `0${num}` : `${num}`;
}

/**
 * Format date to human-readable string
 */
export function formatFriendlyDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}
