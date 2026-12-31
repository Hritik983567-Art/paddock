import { TRACKS_REGISTRY } from './tracksRegistry';

export const ROLLOVER_GRACE_DAYS = 7;
export const ROLLOVER_GRACE_MS = ROLLOVER_GRACE_DAYS * 24 * 60 * 60 * 1000;

export const CIRCUIT_ALIAS_MAP: Record<string, string> = {
  barcelona: 'catalunya',
  spain: 'catalunya',
  catalonia: 'catalunya',
  melbourne: 'albert_park',
  australia: 'albert_park',
  spielberg: 'red_bull_ring',
  austria: 'red_bull_ring',
  mexico_city: 'rodriguez',
  mexico: 'rodriguez',
  brazil: 'interlagos',
  sao_paulo: 'interlagos',
  cota: 'americas',
  singapore: 'marina_bay',
  abu_dhabi: 'yas_marina',
  qatar: 'losail',
  ain_diab: 'ain-diab',
  madrid: 'madring',
};

export interface CalendarRaceLike {
  round?: string;
  raceName?: string;
  date?: string;
  time?: string;
  Circuit?: {
    circuitId?: string;
    circuitName?: string;
    Location?: {
      locality?: string;
      country?: string;
    };
  };
}

export interface SeasonRolloverResult {
  activeSeason: string;
  previousSeason: string;
  hasRolledOver: boolean;
  nextCalendarPublished: boolean;
  lastRaceDate: string | null;
  rolloverAtIso: string | null;
  newCircuits: Array<{ id: string; name: string; country: string }>;
}

export function normalizeCircuitId(rawId?: string): string {
  const lower = (rawId || '').trim().toLowerCase();
  return CIRCUIT_ALIAS_MAP[lower] || lower;
}

export function isRegisteredCircuit(rawId?: string): boolean {
  if (!rawId) return false;
  const id = normalizeCircuitId(rawId);
  const altDash = id.replace(/_/g, '-');
  const altUnder = id.replace(/-/g, '_');
  return Boolean(
    TRACKS_REGISTRY[id] ||
      TRACKS_REGISTRY[altDash] ||
      TRACKS_REGISTRY[altUnder]
  );
}

export function detectNewCircuits(races: CalendarRaceLike[]): Array<{ id: string; name: string; country: string }> {
  const seen = new Set<string>();
  const added: Array<{ id: string; name: string; country: string }> = [];
  for (const r of races) {
    const rawId = r?.Circuit?.circuitId;
    if (!rawId) continue;
    const norm = normalizeCircuitId(rawId);
    if (seen.has(norm)) continue;
    seen.add(norm);
    if (!isRegisteredCircuit(rawId)) {
      added.push({
        id: rawId,
        name: r.Circuit?.circuitName || rawId.replace(/_/g, ' ').toUpperCase(),
        country: r.Circuit?.Location?.country || 'TBD',
      });
    }
  }
  return added;
}

export function buildF1Seasons(maxYear: number): string[] {
  const top = Math.max(2027, maxYear);
  return Array.from({ length: top - 1950 + 1 }, (_, i) => String(top - i));
}

export function mapLocalCalendarToRaces(localData: any): Array<CalendarRaceLike & {
  Qualifying?: { date: string; time?: string };
  Sprint?: { date: string; time?: string };
  SprintQualifying?: { date: string; time?: string };
}> {
  const rows = Array.isArray(localData?.races) ? localData.races : [];
  return rows.map((r: any) => ({
    round: r.round,
    raceName: r.raceName,
    date: r.date,
    time: r.time,
    Qualifying: r.Qualifying,
    Sprint: r.Sprint,
    SprintQualifying: r.SprintQualifying || r.SprintShootout,
    Circuit: {
      circuitId: r.circuitId,
      circuitName: r.circuitName,
      Location: {
        locality: r.locality || '',
        country: r.country || '',
      },
    },
  }));
}

export function getLastRaceTimestampMs(races: CalendarRaceLike[]): { ms: number; date: string } | null {
  let latestMs = -Infinity;
  let latestDate = '';
  for (const r of races) {
    if (!r?.date) continue;
    const ms = new Date(`${r.date}T${r.time || '14:00:00Z'}`).getTime();
    if (!Number.isNaN(ms) && ms > latestMs) {
      latestMs = ms;
      latestDate = r.date;
    }
  }
  if (!Number.isFinite(latestMs)) return null;
  return { ms: latestMs, date: latestDate };
}

/**
 * Automatically rolls over to the next F1 season 7 days (1 week) after the final race
 * of the current championship year has concluded.
 */
export function evaluateSeasonRollover({
  calendarYear,
  currentYearRaces,
  nextYearRaces = [],
  nowMs = Date.now(),
}: {
  calendarYear: number;
  currentYearRaces: CalendarRaceLike[];
  nextYearRaces?: CalendarRaceLike[];
  nowMs?: number;
}): SeasonRolloverResult {
  const last = getLastRaceTimestampMs(currentYearRaces);
  if (!last) {
    return {
      activeSeason: String(calendarYear),
      previousSeason: String(calendarYear - 1),
      hasRolledOver: false,
      nextCalendarPublished: nextYearRaces.length > 0,
      lastRaceDate: null,
      rolloverAtIso: null,
      newCircuits: detectNewCircuits(nextYearRaces),
    };
  }

  const rolloverAtMs = last.ms + ROLLOVER_GRACE_MS;
  const shouldRollOver = nowMs >= rolloverAtMs;

  if (shouldRollOver) {
    const nextYear = calendarYear + 1;
    return {
      activeSeason: String(nextYear),
      previousSeason: String(calendarYear),
      hasRolledOver: true,
      nextCalendarPublished: nextYearRaces.length > 0,
      lastRaceDate: last.date,
      rolloverAtIso: new Date(rolloverAtMs).toISOString(),
      newCircuits: detectNewCircuits(nextYearRaces),
    };
  }

  return {
    activeSeason: String(calendarYear),
    previousSeason: String(calendarYear - 1),
    hasRolledOver: false,
    nextCalendarPublished: nextYearRaces.length > 0,
    lastRaceDate: last.date,
    rolloverAtIso: new Date(rolloverAtMs).toISOString(),
    newCircuits: detectNewCircuits(currentYearRaces),
  };
}
