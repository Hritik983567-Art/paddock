import { describe, it, expect } from 'vitest';
import {
  evaluateSeasonRollover,
  ROLLOVER_GRACE_DAYS,
  isRegisteredCircuit,
  detectNewCircuits,
  buildF1Seasons,
} from '../app/lib/seasonRollover';

describe('Automatic 7-Day Season Rollover & New Circuit Detection', () => {
  const sample2026 = [
    {
      round: '1',
      raceName: 'Australian Grand Prix',
      date: '2026-03-08',
      time: '04:00:00Z',
      Circuit: { circuitId: 'albert_park', circuitName: 'Albert Park', Location: { country: 'Australia' } },
    },
    {
      round: '24',
      raceName: 'Abu Dhabi Grand Prix',
      date: '2026-12-06',
      time: '13:00:00Z',
      Circuit: { circuitId: 'yas_marina', circuitName: 'Yas Marina Circuit', Location: { country: 'UAE' } },
    },
  ];

  const sample2027WithNewCircuit = [
    {
      round: '1',
      raceName: 'Australian Grand Prix',
      date: '2027-03-07',
      time: '04:00:00Z',
      Circuit: { circuitId: 'albert_park', circuitName: 'Albert Park', Location: { country: 'Australia' } },
    },
    {
      round: '10',
      raceName: 'Future New Venue Grand Prix',
      date: '2027-06-20',
      time: '13:00:00Z',
      Circuit: { circuitId: 'future_circuit_2027', circuitName: 'Future Circuit', Location: { country: 'Nowhere' } },
    },
  ];

  it('stays on current season during the 7-day post-finale grace period', () => {
    const finaleMs = new Date('2026-12-06T13:00:00Z').getTime();
    const sixDaysLater = finaleMs + (ROLLOVER_GRACE_DAYS - 1) * 86400000;
    const res = evaluateSeasonRollover({
      calendarYear: 2026,
      currentYearRaces: sample2026,
      nextYearRaces: sample2027WithNewCircuit,
      nowMs: sixDaysLater,
    });
    expect(res.hasRolledOver).toBe(false);
    expect(res.activeSeason).toBe('2026');
  });

  it('rolls over automatically to next year exactly 7 days after the finale', () => {
    const finaleMs = new Date('2026-12-06T13:00:00Z').getTime();
    const sevenDaysLater = finaleMs + ROLLOVER_GRACE_DAYS * 86400000;
    const res = evaluateSeasonRollover({
      calendarYear: 2026,
      currentYearRaces: sample2026,
      nextYearRaces: sample2027WithNewCircuit,
      nowMs: sevenDaysLater,
    });
    expect(res.hasRolledOver).toBe(true);
    expect(res.activeSeason).toBe('2027');
    expect(res.previousSeason).toBe('2026');
    expect(res.nextCalendarPublished).toBe(true);
    expect(res.newCircuits).toHaveLength(1);
    expect(res.newCircuits[0].id).toBe('future_circuit_2027');
  });

  it('handles unpublished next-year schedule honestly without faking races', () => {
    const res = evaluateSeasonRollover({
      calendarYear: 2026,
      currentYearRaces: sample2026,
      nextYearRaces: [],
      nowMs: new Date('2026-12-30T00:00:00Z').getTime(),
    });
    expect(res.hasRolledOver).toBe(true);
    expect(res.activeSeason).toBe('2027');
    expect(res.nextCalendarPublished).toBe(false);
    expect(res.newCircuits).toEqual([]);
  });

  it('recognizes registered circuits and aliases including madring / madrid', () => {
    expect(isRegisteredCircuit('monza')).toBe(true);
    expect(isRegisteredCircuit('madring')).toBe(true);
    expect(isRegisteredCircuit('madrid')).toBe(true);
    expect(isRegisteredCircuit('future_circuit_2027')).toBe(false);
  });

  it('detects only unregistered circuits and builds dynamic season lists', () => {
    const detected = detectNewCircuits(sample2027WithNewCircuit);
    expect(detected.map((c) => c.id)).toEqual(['future_circuit_2027']);
    expect(buildF1Seasons(2027)[0]).toBe('2027');
    expect(buildF1Seasons(2027).at(-1)).toBe('1950');
  });
});
