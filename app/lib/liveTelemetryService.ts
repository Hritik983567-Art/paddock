// ==============================================================================
// PADDOCK LIVE RACE INTELLIGENCE — CLIENT-SIDE REALTIME TELEMETRY SERVICE
// Subscribes to Supabase Realtime streams with resilient fallback to polling & DEMO
// ==============================================================================

'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { supabase } from './supabase';
import {
  DEMO_SESSION_INFO,
  DEMO_DRIVERS,
  DEMO_WEATHER,
  DEMO_STINTS,
  DEMO_PIT_STOPS,
  DEMO_RACE_CONTROL
} from './demoLiveSessionData';

// --- Domain Models & Types ---

export type ConnectionStatus = 'LIVE' | 'DELAYED' | 'DISCONNECTED' | 'DEMO';
export type TelemetryMode = 'LIVE' | 'HISTORICAL' | 'DEMO';

export interface SectorTime {
  value: string;
  isPersonalFastest?: boolean;
  isOverallFastest?: boolean;
}

export interface LiveTelemetrySample {
  speed: number;
  throttle: number;
  brake: number;
  gear: number;
  rpm: number;
  drs: number;
  date?: string;
}

export interface LiveDriver {
  driverId: string;
  code: string;
  name: string;
  number: string;
  teamId: string;
  teamName: string;
  position: number;
  gapToLeader: number | string;
  intervalToAhead: number | string;
  positionChange: number;
  lastLapTime: string;
  bestLapTime: string;
  isFastestLap?: boolean;
  isFastestSector?: boolean;
  sector1?: SectorTime;
  sector2?: SectorTime;
  sector3?: SectorTime;
  speedTrap?: number;
  tyre: 'S' | 'M' | 'H' | 'I' | 'W' | string;
  tyreAge: number;
  status: 'RACING' | 'IN PIT' | 'PIT STOP' | 'OUT' | 'RETIRED' | 'STOPPED';
  pitStops: number;
  telemetry: LiveTelemetrySample;
}

export interface LiveWeatherData {
  airTemp: string;
  trackTemp: string;
  humidity: string;
  pressure: string;
  windSpeed: string;
  windDirection: string;
  rainfall: string;
}

export interface StintDetail {
  stintNumber: number;
  compound: string;
  lapStart: number;
  lapEnd?: number;
  tyreAge: number;
}

export interface StintRecord {
  driverNumber: number;
  driverCode: string;
  stints: StintDetail[];
}

export interface PitStopEvent {
  id: string;
  driverNumber: number;
  driverCode: string;
  teamId: string;
  lap: number;
  duration: number;
  compoundFitted?: string;
  timestamp: string;
}

export interface RaceControlEvent {
  id: string;
  category: string;
  flag: 'GREEN' | 'YELLOW' | 'DOUBLE YELLOW' | 'RED' | 'VSC' | 'SAFETY CAR' | 'CHEQUERED' | 'PURPLE' | string;
  message: string;
  lap?: number;
  timestamp: string;
}

export interface LiveSessionState {
  sessionKey: number;
  sessionName: string;
  circuitId: string;
  circuitName: string;
  country: string;
  sessionType: string;
  totalLaps: number;
  currentLap: number;
  flagStatus: string;
  trackCondition: string;
  lastUpdateTimestamp: string;
  connectionStatus: ConnectionStatus;
  mode: TelemetryMode;
  drivers: LiveDriver[];
  weather: LiveWeatherData;
  stints: StintRecord[];
  pitStops: PitStopEvent[];
  raceControl: RaceControlEvent[];
}

// Compound color palette
export const TYRE_COMPOUND_COLORS: Record<string, { bg: string; text: string; border: string; name: string }> = {
  S: { bg: 'bg-red-500', text: 'text-white', border: 'border-red-400', name: 'Soft' },
  M: { bg: 'bg-yellow-400', text: 'text-slate-950', border: 'border-yellow-300', name: 'Medium' },
  H: { bg: 'bg-white', text: 'text-slate-950', border: 'border-slate-300', name: 'Hard' },
  I: { bg: 'bg-emerald-500', text: 'text-white', border: 'border-emerald-400', name: 'Intermediate' },
  W: { bg: 'bg-blue-600', text: 'text-white', border: 'border-blue-400', name: 'Wet' },
};

export function getCompoundMeta(compound: string) {
  const c = compound?.toUpperCase() || 'M';
  return TYRE_COMPOUND_COLORS[c] || { bg: 'bg-slate-700', text: 'text-white', border: 'border-slate-500', name: 'Unknown' };
}

// --- Main Hook ---

export function useLiveTelemetry(initialMode: TelemetryMode = 'DEMO') {
  const [mode, setMode] = useState<TelemetryMode>(initialMode);
  const [session, setSession] = useState<LiveSessionState>(() => ({
    ...DEMO_SESSION_INFO,
    lastUpdateTimestamp: new Date().toLocaleTimeString(),
    connectionStatus: initialMode === 'DEMO' ? 'DEMO' : 'DISCONNECTED',
    mode: initialMode,
    drivers: DEMO_DRIVERS,
    weather: DEMO_WEATHER,
    stints: DEMO_STINTS,
    pitStops: DEMO_PIT_STOPS,
    raceControl: DEMO_RACE_CONTROL
  }));

  const lastPingRef = useRef<number>(Date.now());
  const subscriptionRef = useRef<any>(null);

  // Switch to DEMO dataset
  const loadDemo = useCallback(() => {
    setSession(prev => ({
      ...prev,
      ...DEMO_SESSION_INFO,
      connectionStatus: 'DEMO',
      mode: 'DEMO',
      drivers: DEMO_DRIVERS,
      weather: DEMO_WEATHER,
      stints: DEMO_STINTS,
      pitStops: DEMO_PIT_STOPS,
      raceControl: DEMO_RACE_CONTROL,
      lastUpdateTimestamp: new Date().toLocaleTimeString()
    }));
  }, []);

  // Connect to live Supabase Realtime channel or fallback to API polling
  useEffect(() => {
    if (mode === 'DEMO') {
      loadDemo();
      return;
    }

    let isMounted = true;
    lastPingRef.current = Date.now();

    // 1. Setup Supabase Realtime channel if available
    try {
      const channel = supabase
        .channel('live-race-intelligence')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'live_positions' },
          (payload: any) => {
            if (!isMounted) return;
            lastPingRef.current = Date.now();
            setSession(prev => {
              const updated = [...prev.drivers];
              const idx = updated.findIndex(d => d.number === String(payload.new?.driver_number));
              if (idx !== -1 && payload.new?.position) {
                const oldPos = updated[idx].position;
                updated[idx] = {
                  ...updated[idx],
                  position: payload.new.position,
                  positionChange: oldPos ? oldPos - payload.new.position : 0
                };
                updated.sort((a, b) => a.position - b.position);
              }
              return {
                ...prev,
                connectionStatus: 'LIVE',
                drivers: updated,
                lastUpdateTimestamp: new Date().toLocaleTimeString()
              };
            });
          }
        )
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'live_telemetry' },
          (payload: any) => {
            if (!isMounted) return;
            lastPingRef.current = Date.now();
            setSession(prev => {
              const updated = [...prev.drivers];
              const idx = updated.findIndex(d => d.number === String(payload.new?.driver_number));
              if (idx !== -1 && payload.new) {
                updated[idx] = {
                  ...updated[idx],
                  telemetry: {
                    speed: payload.new.speed ?? updated[idx].telemetry.speed,
                    throttle: payload.new.throttle ?? updated[idx].telemetry.throttle,
                    brake: payload.new.brake ?? updated[idx].telemetry.brake,
                    gear: payload.new.gear ?? updated[idx].telemetry.gear,
                    rpm: payload.new.rpm ?? updated[idx].telemetry.rpm,
                    drs: payload.new.drs ?? updated[idx].telemetry.drs,
                    date: payload.new.date
                  }
                };
              }
              return {
                ...prev,
                connectionStatus: 'LIVE',
                drivers: updated,
                lastUpdateTimestamp: new Date().toLocaleTimeString()
              };
            });
          }
        )
        .subscribe((status: string) => {
          if (!isMounted) return;
          if (status === 'SUBSCRIBED') {
            setSession(prev => ({
              ...prev,
              connectionStatus: 'LIVE',
              lastUpdateTimestamp: new Date().toLocaleTimeString()
            }));
          } else if (status === 'CLOSED' || status === 'CHANNEL_ERROR') {
            setSession(prev => ({ ...prev, connectionStatus: 'DISCONNECTED' }));
          }
        });

      subscriptionRef.current = channel;
    } catch {
      // Fallback if supabase client is offline
      setSession(prev => ({ ...prev, connectionStatus: 'DISCONNECTED' }));
    }

    // 2. Health check watchdog timer
    const watchdogInterval = setInterval(() => {
      const elapsed = Date.now() - lastPingRef.current;
      if (elapsed > 30000) {
        setSession(prev => prev.connectionStatus !== 'DISCONNECTED' ? { ...prev, connectionStatus: 'DISCONNECTED' } : prev);
      } else if (elapsed > 10000) {
        setSession(prev => prev.connectionStatus !== 'DELAYED' ? { ...prev, connectionStatus: 'DELAYED' } : prev);
      }
    }, 5000);

    return () => {
      isMounted = false;
      clearInterval(watchdogInterval);
      if (subscriptionRef.current) {
        supabase.removeChannel(subscriptionRef.current);
      }
    };
  }, [mode, loadDemo]);

  return {
    session,
    mode,
    setMode,
    loadDemo
  };
}
