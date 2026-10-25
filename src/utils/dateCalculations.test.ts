declare const process: { exitCode?: number };

import {
  calculateElapsedTime,
  calculateUpcomingAnniversary,
  padZero,
  formatFriendlyDate,
} from './dateCalculations.ts';

function runTests() {
  console.log('🧪 Starting Date & Counter Accuracy Test Suite...\n');
  let passed = 0;
  let total = 0;

  function assert(condition: boolean, testName: string, extra?: unknown) {
    total++;
    if (condition) {
      console.log(`✅ [PASS] ${testName}`);
      passed++;
    } else {
      console.error(`❌ [FAIL] ${testName}`, extra ?? '');
      process.exitCode = 1;
    }
  }

  // TEST 1: Friendship elapsed time from Jan 10, 2026 to Oct 25, 2026 14:00:00
  {
    const start = new Date('2026-01-10T00:00:00');
    const mockNow = new Date('2026-10-25T14:30:15');
    const result = calculateElapsedTime(start, mockNow);

    assert(result.isPastOrNow === true, 'Friendship timer marks past/now correctly');
    assert(result.totalDays === 288, `Friendship total days matches expected 288 (got ${result.totalDays})`);
    assert(result.years === 0, `Friendship elapsed years is 0 (got ${result.years})`);
    assert(result.months === 9, `Friendship elapsed calendar months is 9 (got ${result.months})`);
    assert(result.days === 15, `Friendship elapsed days after months is 15 (got ${result.days})`);
    assert(result.hours === 14, `Friendship elapsed hours is 14 (got ${result.hours})`);
    assert(result.minutes === 30, `Friendship elapsed minutes is 30 (got ${result.minutes})`);
    assert(result.seconds === 15, `Friendship elapsed seconds is 15 (got ${result.seconds})`);
    assert(result.totalHours === 288 * 24 + 14, `Total elapsed hours is exact (got ${result.totalHours})`);
  }

  // TEST 2: Love elapsed time from Mar 4, 2026 to Oct 25, 2026 14:30:15
  {
    const start = new Date('2026-03-04T00:00:00');
    const mockNow = new Date('2026-10-25T14:30:15');
    const result = calculateElapsedTime(start, mockNow);

    assert(result.isPastOrNow === true, 'Love timer marks past/now correctly');
    assert(result.totalDays === 235, `Love total days matches expected 235 (got ${result.totalDays})`);
    assert(result.years === 0, `Love elapsed years is 0 (got ${result.years})`);
    assert(result.months === 7, `Love elapsed calendar months is 7 (got ${result.months})`);
    assert(result.days === 21, `Love elapsed calendar days is 21 (got ${result.days})`);
  }

  // TEST 3: Future date protection (must return zeros, never negative numbers)
  {
    const start = new Date('2030-01-01T00:00:00');
    const mockNow = new Date('2026-10-25T12:00:00');
    const result = calculateElapsedTime(start, mockNow);

    assert(result.isPastOrNow === false, 'Future date is flagged isPastOrNow: false');
    assert(result.totalDays === 0, 'Future date has 0 total days');
    assert(result.hours === 0 && result.minutes === 0 && result.seconds === 0, 'Future date has 0 hours/minutes/seconds');
  }

  // TEST 4: Full 1-year transition (Jan 10, 2026 to Jan 10, 2027)
  {
    const start = new Date('2026-01-10T00:00:00');
    const mockNow = new Date('2027-01-10T00:00:00');
    const result = calculateElapsedTime(start, mockNow);

    assert(result.years === 1, `Exactly 1 year elapsed (got ${result.years})`);
    assert(result.months === 0, `0 months remaining after 1 full year (got ${result.months})`);
    assert(result.days === 0, `0 days remaining after 1 full year (got ${result.days})`);
  }

  // TEST 5: Upcoming Anniversary calculation when date this year is already past
  // On Oct 25, 2026:
  // Jan 10 anniversary already passed in 2026 -> next target MUST be Jan 10, 2027 (1st anniversary)
  {
    const mockNow = new Date('2026-10-25T12:00:00');
    const anni = calculateUpcomingAnniversary('Friendship Anniversary', 'friendship', 2026, 1, 10, mockNow);

    assert(anni.nextDate.getFullYear() === 2027, `Next anniversary advances to 2027 (got ${anni.nextDate.getFullYear()})`);
    assert(anni.nextDate.getMonth() === 0, `Next anniversary is in January (month 0, got ${anni.nextDate.getMonth()})`);
    assert(anni.nextDate.getDate() === 10, `Next anniversary date is 10 (got ${anni.nextDate.getDate()})`);
    assert(anni.anniversaryYearCount === 1, `1st anniversary calculated correctly (got ${anni.anniversaryYearCount})`);
    assert(anni.isToday === false, 'Oct 25 is not Jan 10');
    assert(anni.daysRemaining > 0, `Days remaining is positive (${anni.daysRemaining} days)`);
  }

  // TEST 6: Anniversary Day celebration (mocking clock to March 4, 2027)
  {
    const mockNow = new Date('2027-03-04T15:30:00');
    const anni = calculateUpcomingAnniversary('Love Anniversary', 'love', 2026, 3, 4, mockNow);

    assert(anni.isToday === true, 'March 4 is detected as today for Love Anniversary');
    assert(anni.anniversaryYearCount === 1, `1st Love anniversary calculated (got ${anni.anniversaryYearCount})`);
  }

  // TEST 7: Formatting & padding
  {
    assert(padZero(5) === '05', 'padZero(5) -> 05');
    assert(padZero(15) === '15', 'padZero(15) -> 15');
    const formatted = formatFriendlyDate(new Date('2027-03-04T00:00:00'));
    assert(formatted === 'March 4, 2027', `formatFriendlyDate returns 'March 4, 2027' (got '${formatted}')`);
  }

  console.log(`\n========================================`);
  console.log(`Results: ${passed}/${total} assertions passed successfully!`);
  console.log(`========================================\n`);
}

runTests();
