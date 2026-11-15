// ==============================================================================
// PADDOCK LIVE RACE INTELLIGENCE — INGESTION ENGINE
// ==============================================================================

import { ILiveDataProvider } from './adapters/provider';
import { getWorkerSupabaseClient } from './supabaseClient';
import { SupabaseClient } from '@supabase/supabase-js';

export class IngestionEngine {
  private readonly provider: ILiveDataProvider;
  private readonly supabase: SupabaseClient | null;
  private isRunning = false;
  private currentSessionKey: number | null = null;
  private activeDriverNumbers: number[] = [];

  // Timestamp trackers for incremental query optimizations
  private lastPositionDate?: string;
  private lastIntervalDate?: string;
  private lastLapDate?: string;
  private lastPitDate?: string;
  private lastRaceControlDate?: string;
  private lastTelemetryDate?: string;

  constructor(provider: ILiveDataProvider) {
    this.provider = provider;
    this.supabase = getWorkerSupabaseClient();
  }

  async start(): Promise<void> {
    if (this.isRunning) return;
    this.isRunning = true;
    console.log(`[IngestionEngine] Started ingestion using provider: ${this.provider.providerName}`);

    while (this.isRunning) {
      try {
        await this.cycle();
      } catch (err: any) {
        console.error('[IngestionEngine] Unexpected error in cycle:', err.message);
      }

      // Dynamic loop throttling: fast (1500ms) when live, relaxed (15000ms) when standby
      const delayMs = this.currentSessionKey ? 2000 : 15000;
      await new Promise(res => setTimeout(res, delayMs));
    }
  }

  stop(): void {
    console.log('[IngestionEngine] Stopping worker ingestion loop...');
    this.isRunning = false;
  }

  private async cycle(): Promise<void> {
    // 1. Check or discover active session
    const activeSession = await this.provider.getActiveSession();
    if (!activeSession) {
      this.currentSessionKey = null;
      console.log('[IngestionEngine] No active session currently reported by provider.');
      return;
    }

    const sessionKey = activeSession.sessionKey;
    const isNewSession = this.currentSessionKey !== sessionKey;
    this.currentSessionKey = sessionKey;

    if (this.supabase) {
      // Upsert session record
      await this.supabase.from('live_sessions').upsert({
        session_key: activeSession.sessionKey,
        session_name: activeSession.sessionName,
        session_type: activeSession.sessionType,
        circuit_key: activeSession.circuitKey,
        circuit_short_name: activeSession.circuitShortName,
        country_name: activeSession.countryName,
        date_start: activeSession.dateStart,
        date_end: activeSession.dateEnd,
        gmt_offset: activeSession.gmtOffset,
        is_active: activeSession.isActive,
        flag_status: activeSession.flagStatus,
        total_laps: activeSession.totalLaps,
        updated_at: new Date().toISOString()
      });
    }

    // 2. Fetch driver metadata once per session or on discovery
    if (isNewSession || this.activeDriverNumbers.length === 0) {
      const drivers = await this.provider.getDrivers(sessionKey);
      if (drivers.length > 0) {
        this.activeDriverNumbers = drivers.map(d => d.driverNumber);
        if (this.supabase) {
          const dbDrivers = drivers.map(d => ({
            session_key: d.sessionKey,
            driver_number: d.driverNumber,
            broadcast_name: d.broadcastName,
            full_name: d.fullName,
            name_acronym: d.nameAcronym,
            team_name: d.teamName,
            team_colour: d.teamColour,
            headshot_url: d.headshotUrl,
            updated_at: new Date().toISOString()
          }));
          await this.supabase.from('live_drivers').upsert(dbDrivers);
        }
        console.log(`[IngestionEngine] Cached ${drivers.length} drivers for session ${sessionKey}`);
      }
    }

    // 3. Parallel fetch of high-frequency and state telemetry
    const [
      positions,
      intervals,
      laps,
      stints,
      pitStops,
      telemetry,
      raceControl,
      weather
    ] = await Promise.all([
      this.provider.getPositions(sessionKey, this.lastPositionDate),
      this.provider.getIntervals(sessionKey, this.lastIntervalDate),
      this.provider.getLaps(sessionKey, this.lastLapDate),
      this.provider.getStints(sessionKey),
      this.provider.getPitStops(sessionKey, this.lastPitDate),
      this.activeDriverNumbers.length > 0
        ? this.provider.getCarTelemetry(sessionKey, this.activeDriverNumbers, this.lastTelemetryDate)
        : Promise.resolve([]),
      this.provider.getRaceControl(sessionKey, this.lastRaceControlDate),
      this.provider.getWeather(sessionKey)
    ]);

    // 4. Batch push to Supabase
    if (this.supabase) {
      const updates: PromiseLike<any>[] = [];

      if (positions.length > 0) {
        this.lastPositionDate = positions[positions.length - 1].date;
        updates.push(
          this.supabase.from('live_positions').upsert(
            positions.map(p => ({
              session_key: p.sessionKey,
              driver_number: p.driverNumber,
              position: p.position,
              date: p.date,
              updated_at: new Date().toISOString()
            }))
          )
        );
      }

      if (intervals.length > 0) {
        this.lastIntervalDate = intervals[intervals.length - 1].date;
        updates.push(
          this.supabase.from('live_intervals').upsert(
            intervals.map(inv => ({
              session_key: inv.sessionKey,
              driver_number: inv.driverNumber,
              gap_to_leader: inv.gapToLeader,
              interval_to_ahead: inv.intervalToAhead,
              date: inv.date,
              updated_at: new Date().toISOString()
            }))
          )
        );
      }

      if (laps.length > 0) {
        if (laps[laps.length - 1].dateStart) {
          this.lastLapDate = laps[laps.length - 1].dateStart;
        }
        updates.push(
          this.supabase.from('live_laps').upsert(
            laps.map(l => ({
              session_key: l.sessionKey,
              driver_number: l.driverNumber,
              lap_number: l.lapNumber,
              lap_duration: l.lapDuration,
              duration_sector_1: l.durationSector1,
              duration_sector_2: l.durationSector2,
              duration_sector_3: l.durationSector3,
              is_pit_out_lap: l.isPitOutLap,
              st_speed: l.stSpeed,
              date_start: l.dateStart,
              updated_at: new Date().toISOString()
            }))
          )
        );
      }

      if (stints.length > 0) {
        updates.push(
          this.supabase.from('live_stints').upsert(
            stints.map(s => ({
              session_key: s.sessionKey,
              driver_number: s.driverNumber,
              stint_number: s.stintNumber,
              compound: s.compound,
              tyre_age_at_start: s.tyreAgeAtStart,
              lap_start: s.lapStart,
              lap_end: s.lapEnd,
              updated_at: new Date().toISOString()
            }))
          )
        );
      }

      if (pitStops.length > 0) {
        this.lastPitDate = pitStops[pitStops.length - 1].date;
        updates.push(
          this.supabase.from('live_pit_stops').upsert(
            pitStops.map(p => ({
              session_key: p.sessionKey,
              driver_number: p.driverNumber,
              lap_number: p.lapNumber,
              pit_duration: p.pitDuration,
              compound_fitted: p.compoundFitted,
              date: p.date
            })),
            { onConflict: 'session_key,driver_number,lap_number' }
          )
        );
      }

      if (telemetry.length > 0) {
        this.lastTelemetryDate = telemetry[telemetry.length - 1].date;
        updates.push(
          this.supabase.from('live_telemetry').upsert(
            telemetry.map(t => ({
              session_key: t.sessionKey,
              driver_number: t.driverNumber,
              speed: t.speed,
              throttle: t.throttle,
              brake: t.brake,
              gear: t.gear,
              rpm: t.rpm,
              drs: t.drs,
              date: t.date,
              updated_at: new Date().toISOString()
            }))
          )
        );
      }

      if (raceControl.length > 0) {
        this.lastRaceControlDate = raceControl[raceControl.length - 1].date;
        updates.push(
          this.supabase.from('live_race_control').insert(
            raceControl.map(rc => ({
              session_key: rc.sessionKey,
              category: rc.category,
              flag: rc.flag,
              message: rc.message,
              scope: rc.scope,
              sector: rc.sector,
              lap_number: rc.lapNumber,
              date: rc.date
            }))
          )
        );
      }

      if (weather) {
        updates.push(
          this.supabase.from('live_weather').upsert({
            session_key: weather.sessionKey,
            air_temperature: weather.airTemperature,
            track_temperature: weather.trackTemperature,
            humidity: weather.humidity,
            pressure: weather.pressure,
            rainfall: weather.rainfall ? 1 : 0,
            wind_direction: weather.windDirection,
            wind_speed: weather.windSpeed,
            date: weather.date,
            updated_at: new Date().toISOString()
          })
        );
      }

      await Promise.allSettled(updates);
    }
  }
}
