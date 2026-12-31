import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { isRegisteredCircuit, evaluateSeasonRollover, mapLocalCalendarToRaces } from '../app/lib/seasonRollover';
import { buildF1Seasons, ALL_F1_SEASONS } from '../app/utils/api';

const root = path.resolve(__dirname, '..');

describe('Official 2027 FIA F1 Calendar Integration', () => {
  const cal2027 = JSON.parse(
    fs.readFileSync(path.join(root, 'public/data/circuits/2027/calendar.json'), 'utf8')
  );
  const cal2026 = JSON.parse(
    fs.readFileSync(path.join(root, 'public/data/circuits/2026/calendar.json'), 'utf8')
  );

  it('contains all 24 official Grands Prix and 10 Sprint weekends', () => {
    expect(cal2027.season).toBe('2027');
    expect(cal2027.totalRaces).toBe(24);
    expect(cal2027.races).toHaveLength(24);
    const sprints = cal2027.races.filter((r: any) => Boolean(r.Sprint));
    expect(sprints).toHaveLength(10);
    expect(sprints.map((r: any) => r.circuitId)).toEqual([
      'bahrain',
      'albert_park',
      'suzuka',
      'villeneuve',
      'monaco',
      'silverstone',
      'monza',
      'interlagos',
      'losail',
      'yas_marina',
    ]);
  });

  it('includes returning Portimão and Istanbul Park plus Madring, all registered in TRACKS_REGISTRY', () => {
    const ids = cal2027.races.map((r: any) => r.circuitId);
    expect(ids).toContain('portimao');
    expect(ids).toContain('istanbul');
    expect(ids).toContain('madring');
    for (const id of ids) {
      expect(isRegisteredCircuit(id), `circuitId ${id} must be registered`).toBe(true);
    }
  });

  it('includes 2027 at the top of ALL_F1_SEASONS and rolls over cleanly after 2026 finale + 7 days', () => {
    expect(ALL_F1_SEASONS[0]).toBe('2027');
    expect(buildF1Seasons(2026)[0]).toBe('2027');

    const res = evaluateSeasonRollover({
      calendarYear: 2026,
      currentYearRaces: mapLocalCalendarToRaces(cal2026),
      nextYearRaces: mapLocalCalendarToRaces(cal2027),
      nowMs: Date.parse('2026-12-30T10:00:00Z'),
    });
    expect(res.activeSeason).toBe('2027');
    expect(res.previousSeason).toBe('2026');
    expect(res.hasRolledOver).toBe(true);
    expect(res.nextCalendarPublished).toBe(true);
    expect(res.newCircuits).toEqual([]);
  });
});
