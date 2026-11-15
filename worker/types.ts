// ==============================================================================
// PADDOCK LIVE RACE INTELLIGENCE — WORKER NORMALIZED DOMAIN TYPES
// ==============================================================================

export type TyreCompound = 'S' | 'M' | 'H' | 'I' | 'W' | 'UNKNOWN';

export interface NormalizedSession {
  sessionKey: number;
  sessionName: string;
  sessionType: 'Practice' | 'Qualifying' | 'Sprint' | 'Race';
  circuitKey: number;
  circuitShortName: string;
  countryName: string;
  dateStart: string;
  dateEnd: string;
  gmtOffset: string;
  isActive: boolean;
  flagStatus: 'GREEN' | 'YELLOW' | 'DOUBLE YELLOW' | 'RED' | 'SAFETY CAR' | 'VSC' | 'CHEQUERED';
  totalLaps: number;
  currentLap: number;
  updatedAt: string;
}

export interface NormalizedDriver {
  sessionKey: number;
  driverNumber: number;
  broadcastName: string;
  fullName: string;
  nameAcronym: string;
  teamName: string;
  teamColour: string;
  headshotUrl?: string;
  updatedAt: string;
}

export interface NormalizedPosition {
  sessionKey: number;
  driverNumber: number;
  position: number;
  date: string;
  updatedAt: string;
}

export interface NormalizedInterval {
  sessionKey: number;
  driverNumber: number;
  gapToLeader: number | null;
  intervalToAhead: number | null;
  date: string;
  updatedAt: string;
}

export interface NormalizedLap {
  sessionKey: number;
  driverNumber: number;
  lapNumber: number;
  lapDuration: number | null;
  durationSector1: number | null;
  durationSector2: number | null;
  durationSector3: number | null;
  isPitOutLap: boolean;
  stSpeed: number | null;
  isPersonalFastest?: boolean;
  isSessionFastest?: boolean;
  dateStart?: string;
  updatedAt: string;
}

export interface NormalizedStint {
  sessionKey: number;
  driverNumber: number;
  stintNumber: number;
  compound: TyreCompound;
  tyreAgeAtStart: number;
  lapStart: number;
  lapEnd: number | null;
  updatedAt: string;
}

export interface NormalizedPitStop {
  sessionKey: number;
  driverNumber: number;
  lapNumber: number;
  pitDuration: number | null;
  compoundFitted?: TyreCompound;
  date: string;
}

export interface NormalizedCarTelemetry {
  sessionKey: number;
  driverNumber: number;
  speed: number;
  throttle: number;
  brake: number;
  gear: number;
  rpm: number;
  drs: number; // 0, 10, 12, 14
  date: string;
  updatedAt: string;
}

export interface NormalizedRaceControl {
  sessionKey: number;
  category: string;
  flag: string | null;
  message: string;
  scope: string | null;
  sector: number | null;
  lapNumber: number | null;
  date: string;
}

export interface NormalizedWeather {
  sessionKey: number;
  airTemperature: number | null;
  trackTemperature: number | null;
  humidity: number | null;
  pressure: number | null;
  rainfall: boolean;
  windDirection: number | null;
  windSpeed: number | null;
  date: string;
  updatedAt: string;
}
