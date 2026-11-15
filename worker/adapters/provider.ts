// ==============================================================================
// PADDOCK LIVE RACE INTELLIGENCE — DATA PROVIDER ADAPTER INTERFACE
// ==============================================================================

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
  NormalizedWeather
} from '../types';

export interface ILiveDataProvider {
  readonly providerName: string;

  /**
   * Discovers the latest or currently live Formula 1 session.
   */
  getActiveSession(): Promise<NormalizedSession | null>;

  /**
   * Retrieves driver metadata for the given session.
   */
  getDrivers(sessionKey: number): Promise<NormalizedDriver[]>;

  /**
   * Fetches latest driver positions (1-20).
   */
  getPositions(sessionKey: number, sinceDate?: string): Promise<NormalizedPosition[]>;

  /**
   * Fetches interval timing deltas.
   */
  getIntervals(sessionKey: number, sinceDate?: string): Promise<NormalizedInterval[]>;

  /**
   * Fetches lap records and micro-split sectors.
   */
  getLaps(sessionKey: number, sinceDate?: string): Promise<NormalizedLap[]>;

  /**
   * Fetches tyre stints and compound usage.
   */
  getStints(sessionKey: number): Promise<NormalizedStint[]>;

  /**
   * Fetches pit stop entries and stationary durations.
   */
  getPitStops(sessionKey: number, sinceDate?: string): Promise<NormalizedPitStop[]>;

  /**
   * Fetches instantaneous car telemetry snapshots for active drivers.
   */
  getCarTelemetry(sessionKey: number, driverNumbers: number[], sinceDate?: string): Promise<NormalizedCarTelemetry[]>;

  /**
   * Fetches race director, flag and safety car announcements.
   */
  getRaceControl(sessionKey: number, sinceDate?: string): Promise<NormalizedRaceControl[]>;

  /**
   * Fetches trackside meteorological weather readings.
   */
  getWeather(sessionKey: number, sinceDate?: string): Promise<NormalizedWeather | null>;
}
