// ==============================================================================
// PADDOCK LIVE RACE INTELLIGENCE — OPENF1 DATA PROVIDER ADAPTER
// Official Documentation Reference: https://openf1.org/docs/
// ==============================================================================

import { ILiveDataProvider } from './provider';
import {
  NormalizedSession,
  NormalizedDriver,
  NormalizedPosition,
  NormalizedInterval,
  NormalizedLap,
  NormalizedStint,
  NormalizedPitStop,
  NormalizedCarTelemetry,
  NormalizedRaceControl,
  NormalizedWeather,
  TyreCompound
} from '../types';

export class OpenF1Provider implements ILiveDataProvider {
  readonly providerName = 'OpenF1';
  private readonly baseUrl: string;
  private readonly requestTimeoutMs: number;

  constructor(baseUrl = 'https://api.openf1.org/v1', requestTimeoutMs = 5000) {
    this.baseUrl = baseUrl.replace(/\/$/, '');
    this.requestTimeoutMs = requestTimeoutMs;
  }

  private async fetchWithTimeout<T>(endpoint: string): Promise<T | null> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.requestTimeoutMs);

    try {
      const url = `${this.baseUrl}${endpoint}`;
      const response = await fetch(url, {
        signal: controller.signal,
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'Paddock-Live-Ingestion-Worker/1.0'
        }
      });

      if (!response.ok) {
        if (response.status === 404 || response.status === 204) return null;
        console.warn(`[OpenF1Provider] Warning: ${endpoint} returned status ${response.status}`);
        return null;
      }

      const data = await response.json();
      return data as T;
    } catch (err: any) {
      if (err.name === 'AbortError') {
        console.warn(`[OpenF1Provider] Request timeout for ${endpoint}`);
      } else {
        console.warn(`[OpenF1Provider] Network error fetching ${endpoint}:`, err.message);
      }
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  async getActiveSession(): Promise<NormalizedSession | null> {
    const rawSessions = await this.fetchWithTimeout<any[]>('/sessions?session_key=latest');
    if (!Array.isArray(rawSessions) || rawSessions.length === 0) return null;

    const s = rawSessions[0];
    const now = Date.now();
    const startMs = s.date_start ? new Date(s.date_start).getTime() : 0;
    const endMs = s.date_end ? new Date(s.date_end).getTime() : (startMs > 0 ? startMs + 3 * 3600 * 1000 : 0);
    const isActive = startMs > 0 && now >= (startMs - 30 * 60 * 1000) && now <= (endMs + 60 * 60 * 1000);

    let sessionType: NormalizedSession['sessionType'] = 'Race';
    const rawType = (s.session_type || s.session_name || '').toLowerCase();
    if (rawType.includes('qualifying')) sessionType = 'Qualifying';
    else if (rawType.includes('sprint')) sessionType = 'Sprint';
    else if (rawType.includes('practice') || rawType.includes('fp')) sessionType = 'Practice';

    return {
      sessionKey: s.session_key,
      sessionName: s.session_name || 'Grand Prix Session',
      sessionType,
      circuitKey: s.circuit_key || 0,
      circuitShortName: s.circuit_short_name || 'Circuit',
      countryName: s.country_name || 'F1 Championship',
      dateStart: s.date_start || new Date().toISOString(),
      dateEnd: s.date_end || new Date().toISOString(),
      gmtOffset: s.gmt_offset || '+00:00',
      isActive,
      flagStatus: 'GREEN',
      totalLaps: s.total_laps || 70,
      currentLap: 0,
      updatedAt: new Date().toISOString()
    };
  }

  async getDrivers(sessionKey: number): Promise<NormalizedDriver[]> {
    const raw = await this.fetchWithTimeout<any[]>(`/drivers?session_key=${sessionKey}`);
    if (!Array.isArray(raw)) return [];

    return raw.map((d: any) => ({
      sessionKey,
      driverNumber: d.driver_number,
      broadcastName: d.broadcast_name || d.full_name || `Driver #${d.driver_number}`,
      fullName: d.full_name || d.broadcast_name || `Driver #${d.driver_number}`,
      nameAcronym: d.name_acronym || `CAR${d.driver_number}`,
      teamName: d.team_name || 'Formula 1 Team',
      teamColour: d.team_colour ? `#${d.team_colour.replace('#', '')}` : '#FFFFFF',
      headshotUrl: d.headshot_url || undefined,
      updatedAt: new Date().toISOString()
    }));
  }

  async getPositions(sessionKey: number, sinceDate?: string): Promise<NormalizedPosition[]> {
    let endpoint = `/position?session_key=${sessionKey}`;
    if (sinceDate) {
      endpoint += `&date>=${encodeURIComponent(sinceDate)}`;
    }
    const raw = await this.fetchWithTimeout<any[]>(endpoint);
    if (!Array.isArray(raw)) return [];

    // Deduplicate to latest recorded position per driver
    const latestMap = new Map<number, NormalizedPosition>();
    for (const p of raw) {
      latestMap.set(p.driver_number, {
        sessionKey,
        driverNumber: p.driver_number,
        position: p.position,
        date: p.date || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }

    return Array.from(latestMap.values());
  }

  async getIntervals(sessionKey: number, sinceDate?: string): Promise<NormalizedInterval[]> {
    let endpoint = `/intervals?session_key=${sessionKey}`;
    if (sinceDate) {
      endpoint += `&date>=${encodeURIComponent(sinceDate)}`;
    }
    const raw = await this.fetchWithTimeout<any[]>(endpoint);
    if (!Array.isArray(raw)) return [];

    const latestMap = new Map<number, NormalizedInterval>();
    for (const inv of raw) {
      latestMap.set(inv.driver_number, {
        sessionKey,
        driverNumber: inv.driver_number,
        gapToLeader: typeof inv.gap_to_leader === 'number' ? inv.gap_to_leader : null,
        intervalToAhead: typeof inv.interval === 'number' ? inv.interval : null,
        date: inv.date || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }

    return Array.from(latestMap.values());
  }

  async getLaps(sessionKey: number, sinceDate?: string): Promise<NormalizedLap[]> {
    let endpoint = `/laps?session_key=${sessionKey}`;
    if (sinceDate) {
      endpoint += `&date_start>=${encodeURIComponent(sinceDate)}`;
    }
    const raw = await this.fetchWithTimeout<any[]>(endpoint);
    if (!Array.isArray(raw)) return [];

    return raw.map((l: any) => ({
      sessionKey,
      driverNumber: l.driver_number,
      lapNumber: l.lap_number,
      lapDuration: typeof l.lap_duration === 'number' && l.lap_duration > 0 ? l.lap_duration : null,
      durationSector1: typeof l.duration_sector_1 === 'number' && l.duration_sector_1 > 0 ? l.duration_sector_1 : null,
      durationSector2: typeof l.duration_sector_2 === 'number' && l.duration_sector_2 > 0 ? l.duration_sector_2 : null,
      durationSector3: typeof l.duration_sector_3 === 'number' && l.duration_sector_3 > 0 ? l.duration_sector_3 : null,
      isPitOutLap: Boolean(l.is_pit_out_lap),
      stSpeed: typeof l.st_speed === 'number' ? l.st_speed : null,
      dateStart: l.date_start,
      updatedAt: new Date().toISOString()
    }));
  }

  async getStints(sessionKey: number): Promise<NormalizedStint[]> {
    const raw = await this.fetchWithTimeout<any[]>(`/stints?session_key=${sessionKey}`);
    if (!Array.isArray(raw)) return [];

    return raw.map((s: any) => {
      let compound: TyreCompound = 'UNKNOWN';
      const rawComp = (s.compound || '').toUpperCase();
      if (rawComp.startsWith('SOFT') || rawComp === 'S') compound = 'S';
      else if (rawComp.startsWith('MEDIUM') || rawComp === 'M') compound = 'M';
      else if (rawComp.startsWith('HARD') || rawComp === 'H') compound = 'H';
      else if (rawComp.startsWith('INTER') || rawComp === 'I') compound = 'I';
      else if (rawComp.startsWith('WET') || rawComp === 'W') compound = 'W';

      return {
        sessionKey,
        driverNumber: s.driver_number,
        stintNumber: s.stint_number,
        compound,
        tyreAgeAtStart: s.tyre_age_at_start || 0,
        lapStart: s.lap_start || 1,
        lapEnd: s.lap_end || null,
        updatedAt: new Date().toISOString()
      };
    });
  }

  async getPitStops(sessionKey: number, sinceDate?: string): Promise<NormalizedPitStop[]> {
    let endpoint = `/pit?session_key=${sessionKey}`;
    if (sinceDate) {
      endpoint += `&date>=${encodeURIComponent(sinceDate)}`;
    }
    const raw = await this.fetchWithTimeout<any[]>(endpoint);
    if (!Array.isArray(raw)) return [];

    return raw.map((p: any) => ({
      sessionKey,
      driverNumber: p.driver_number,
      lapNumber: p.lap_number,
      pitDuration: typeof p.pit_duration === 'number' ? p.pit_duration : null,
      date: p.date || new Date().toISOString()
    }));
  }

  async getCarTelemetry(sessionKey: number, driverNumbers: number[], sinceDate?: string): Promise<NormalizedCarTelemetry[]> {
    // Fetch telemetry for active drivers; OpenF1 supports per-driver car_data queries
    const results: NormalizedCarTelemetry[] = [];
    const targetDrivers = driverNumbers.slice(0, 10); // Batch in chunks to respect provider limits

    await Promise.all(
      targetDrivers.map(async (dNum) => {
        let endpoint = `/car_data?session_key=${sessionKey}&driver_number=${dNum}`;
        if (sinceDate) {
          endpoint += `&date>=${encodeURIComponent(sinceDate)}`;
        }
        const raw = await this.fetchWithTimeout<any[]>(endpoint);
        if (Array.isArray(raw) && raw.length > 0) {
          // Take the latest sample for real-time instantaneous gauge display
          const latest = raw[raw.length - 1];
          results.push({
            sessionKey,
            driverNumber: dNum,
            speed: latest.speed || 0,
            throttle: latest.throttle || 0,
            brake: latest.brake || 0,
            gear: latest.n_gear || 0,
            rpm: latest.rpm || 0,
            drs: latest.drs || 0,
            date: latest.date || new Date().toISOString(),
            updatedAt: new Date().toISOString()
          });
        }
      })
    );

    return results;
  }

  async getRaceControl(sessionKey: number, sinceDate?: string): Promise<NormalizedRaceControl[]> {
    let endpoint = `/race_control?session_key=${sessionKey}`;
    if (sinceDate) {
      endpoint += `&date>=${encodeURIComponent(sinceDate)}`;
    }
    const raw = await this.fetchWithTimeout<any[]>(endpoint);
    if (!Array.isArray(raw)) return [];

    return raw.map((rc: any) => ({
      sessionKey,
      category: rc.category || 'General',
      flag: rc.flag || null,
      message: rc.message || '',
      scope: rc.scope || null,
      sector: typeof rc.sector === 'number' ? rc.sector : null,
      lapNumber: typeof rc.lap_number === 'number' ? rc.lap_number : null,
      date: rc.date || new Date().toISOString()
    }));
  }

  async getWeather(sessionKey: number, sinceDate?: string): Promise<NormalizedWeather | null> {
    let endpoint = `/weather?session_key=${sessionKey}`;
    if (sinceDate) {
      endpoint += `&date>=${encodeURIComponent(sinceDate)}`;
    }
    const raw = await this.fetchWithTimeout<any[]>(endpoint);
    if (!Array.isArray(raw) || raw.length === 0) return null;

    const latest = raw[raw.length - 1];
    return {
      sessionKey,
      airTemperature: typeof latest.air_temperature === 'number' ? latest.air_temperature : null,
      trackTemperature: typeof latest.track_temperature === 'number' ? latest.track_temperature : null,
      humidity: typeof latest.humidity === 'number' ? latest.humidity : null,
      pressure: typeof latest.pressure === 'number' ? latest.pressure : null,
      rainfall: Boolean(latest.rainfall),
      windDirection: typeof latest.wind_direction === 'number' ? latest.wind_direction : null,
      windSpeed: typeof latest.wind_speed === 'number' ? latest.wind_speed : null,
      date: latest.date || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }
}
