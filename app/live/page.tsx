'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getJSON, API_BASE } from '../utils/api';
import CircuitMap from '../components/CircuitMap';
import { getTrackDefinition } from '../lib/tracksRegistry';
import { useLiveTelemetry, LiveDriver as TelemetryLiveDriver } from '../lib/liveTelemetryService';
import { LiveRaceControlHeader } from '../components/live/LiveRaceControlHeader';
import { LiveTimingTower } from '../components/live/LiveTimingTower';
import { LiveTyreStrategyMonitor } from '../components/live/LiveTyreStrategyMonitor';
import { LivePitWallMonitor } from '../components/live/LivePitWallMonitor';
import { LiveLapSectorMonitor } from '../components/live/LiveLapSectorMonitor';
import { LiveCarTelemetry } from '../components/live/LiveCarTelemetry';
import { LiveEventTimeline } from '../components/live/LiveEventTimeline';
import { ChartDrawReveal } from '../components/ui/Motion';

export interface SectorData {
  value: string;
  isPersonalFastest?: boolean;
  isOverallFastest?: boolean;
}

export interface LiveWeatherData {
  airTemp?: string;
  trackTemp?: string;
  humidity?: string;
  pressure?: string;
  windSpeed?: string;
  windDirection?: string;
  rainfall?: string;
}

interface LiveDriver {
  driverId: string;
  code: string;
  name: string;
  number: string;
  teamId: string;
  teamName: string;
  position: number;
  gapToLeader: number; // seconds
  intervalToAhead?: number; // seconds to car directly ahead
  lastLapTime: string;
  bestLapTime?: string;
  isFastestSector: boolean;
  isFastestLap?: boolean;
  sector1?: SectorData;
  sector2?: SectorData;
  sector3?: SectorData;
  speedTrap: number; // km/h
  tyre: 'S' | 'M' | 'H' | 'I' | 'W';
  tyreAge: number;
  status: 'RACING' | 'IN PIT' | 'OUT' | 'RETIRED';
  pitStops?: number;
}





export interface CompetitiveSession {
  id: 'sprint_qualifying' | 'sprint_race' | 'qualifying' | 'race';
  name: string;
  shortName: string;
  badge: string;
  icon: string;
  rawDate: string | null;
  dateStr: string;
  timeStr: string;
  startTimeUtc: string | null;
  endTimeUtc: string | null;
  status: 'LIVE' | 'UPCOMING' | 'COMPLETED' | 'NOT_SCHEDULED';
  durationMinutes: number;
  startMs: number | null;
  endMs: number | null;
}

function parseCompetitiveSessions(race: any, nowDate = getEffectiveDate()): CompetitiveSession[] {
  if (!race) return [];

  const configs: Array<{
    id: 'sprint_qualifying' | 'sprint_race' | 'qualifying' | 'race';
    name: string;
    shortName: string;
    badge: string;
    icon: string;
    raw: { date?: string; time?: string } | undefined;
    duration: number;
  }> = [
    {
      id: 'race',
      name: 'Grand Prix (Race)',
      shortName: 'GRAND PRIX',
      badge: 'RACE',
      icon: '🏆',
      raw: race.date ? { date: race.date, time: race.time } : undefined,
      duration: 120
    }
  ];

  // Only include qualifying / sprint sessions if official schedule data exists
  if (race.SprintQualifying?.date || race.SprintShootout?.date) {
    configs.unshift({
      id: 'sprint_qualifying',
      name: 'Sprint Qualifying',
      shortName: 'SPRINT QUALI',
      badge: 'SQ',
      icon: '⏱️',
      raw: race.SprintQualifying || race.SprintShootout,
      duration: 45
    });
  }
  if (race.Sprint?.date) {
    configs.push({
      id: 'sprint_race',
      name: 'Sprint Race',
      shortName: 'SPRINT RACE',
      badge: 'SPRINT',
      icon: '⚡',
      raw: race.Sprint,
      duration: 60
    });
  }
  if (race.Qualifying?.date) {
    configs.push({
      id: 'qualifying',
      name: 'Qualifying',
      shortName: 'QUALIFYING',
      badge: 'QUALI',
      icon: '🏁',
      raw: race.Qualifying,
      duration: 60
    });
  }

  return configs
    .filter(c => Boolean(c.raw && c.raw.date))
    .map(c => {
      const isoString = c.raw!.time 
        ? (c.raw!.time.endsWith('Z') ? `${c.raw!.date}T${c.raw!.time}` : `${c.raw!.date}T${c.raw!.time}Z`)
        : `${c.raw!.date}T12:00:00Z`;

      const startMs = Date.parse(isoString);
      const endMs = startMs + c.duration * 60 * 1000;
      const nowMs = nowDate.getTime();

      let status: 'LIVE' | 'UPCOMING' | 'COMPLETED' | 'NOT_SCHEDULED' = 'UPCOMING';
      if (nowMs >= startMs && nowMs <= endMs) {
        status = 'LIVE';
      } else if (nowMs > endMs) {
        status = 'COMPLETED';
      }

      const d = new Date(startMs);
      const dateFormatted = d.toLocaleDateString(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
      });
      const timeFormatted = d.toLocaleTimeString(undefined, {
        hour: '2-digit',
        minute: '2-digit'
      });

      return {
        id: c.id,
        name: c.name,
        shortName: c.shortName,
        badge: c.badge,
        icon: c.icon,
        rawDate: c.raw!.date || null,
        status,
        dateStr: dateFormatted,
        timeStr: timeFormatted,
        startTimeUtc: isoString,
        endTimeUtc: new Date(endMs).toISOString(),
        durationMinutes: c.duration,
        startMs,
        endMs
      };
    })
    .sort((a, b) => (a.startMs || 0) - (b.startMs || 0));
}

function getRaceStartTimeMs(race: any): number {
  if (!race?.date) return 0;
  const timeStr = race.time ? (race.time.endsWith('Z') ? race.time : `${race.time}Z`) : '17:00:00Z';
  const startMs = Date.parse(`${race.date}T${timeStr}`);
  if (isNaN(startMs)) return Date.parse(`${race.date}T00:00:00Z`) || 0;
  return startMs;
}

function getRaceEndTimeMs(race: any): number {
  if (!race?.date) return 0;
  const timeStr = race.time ? (race.time.endsWith('Z') ? race.time : `${race.time}Z`) : '17:00:00Z';
  const startMs = Date.parse(`${race.date}T${timeStr}`);
  if (isNaN(startMs)) return Date.parse(`${race.date}T23:59:59Z`) || 0;
  // Maximum FIA race duration window: 180 minutes (3 hours)
  return startMs + (180 * 60 * 1000);
}

function getEffectiveDate(now = new Date(), championshipSeason = 2026): Date {
  if (now.getFullYear() < championshipSeason) {
    const projected = new Date(now);
    projected.setFullYear(championshipSeason);
    return projected;
  }
  return now;
}

function getEffectiveTimeMs(now = new Date(), championshipSeason = 2026): number {
  return getEffectiveDate(now, championshipSeason).getTime();
}

function resolveActiveUpcomingOrOngoingRace(races: any[], nowMs = getEffectiveTimeMs()): any {
  if (!races || races.length === 0) return null;
  const active = races.find(r => getRaceEndTimeMs(r) > nowMs);
  return active || races[races.length - 1];
}

function isTodayCompetitiveDay(sessions: CompetitiveSession[], nowDate = getEffectiveDate()): boolean {
  const localYear = nowDate.getFullYear();
  const localMonth = String(nowDate.getMonth() + 1).padStart(2, '0');
  const localDay = String(nowDate.getDate()).padStart(2, '0');
  const localDateStr = `${localYear}-${localMonth}-${localDay}`;
  const utcDateStr = nowDate.toISOString().split('T')[0];

  return sessions.some(s => {
    if (!s.rawDate) return false;
    if (s.rawDate === localDateStr || s.rawDate === utcDateStr) return true;
    if (s.status === 'LIVE') return true;
    return false;
  });
}

function formatCountdown(targetMs: number, nowMs = Date.now()): string {
  const diff = targetMs - nowMs;
  if (diff <= 0) return '0m 00s';
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (days > 0) {
    return `${days}d ${hours}h ${minutes}m`;
  }
  if (hours > 0) {
    return `${hours}h ${minutes}m ${seconds.toString().padStart(2, '0')}s`;
  }
  return `${minutes}m ${seconds.toString().padStart(2, '0')}s`;
}

function parseCountdownParts(targetMs: number, nowMs = Date.now()): { days: number; hours: number; minutes: number; seconds: number } {
  const diff = targetMs - nowMs;
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}



const ALL_CIRCUITS_ROSTER = [
  { id: 'monza', name: 'Autodromo Nazionale Monza', flag: '🇮🇹', country: 'Italy' },
  { id: 'silverstone', name: 'Silverstone Circuit', flag: '🇬🇧', country: 'Great Britain' },
  { id: 'spa', name: 'Circuit de Spa-Francorchamps', flag: '🇧🇪', country: 'Belgium' },
  { id: 'monaco', name: 'Circuit de Monaco', flag: '🇲🇨', country: 'Monaco' },
  { id: 'suzuka', name: 'Suzuka International Racing Course', flag: '🇯🇵', country: 'Japan' },
  { id: 'bahrain', name: 'Bahrain International Circuit', flag: '🇧🇭', country: 'Bahrain' },
  { id: 'jeddah', name: 'Jeddah Corniche Circuit', flag: '🇸🇦', country: 'Saudi Arabia' },
  { id: 'albert_park', name: 'Albert Park Circuit', flag: '🇦🇺', country: 'Australia' },
  { id: 'shanghai', name: 'Shanghai International Circuit', flag: '🇨🇳', country: 'China' },
  { id: 'miami', name: 'Miami International Autodrome', flag: '🇺🇸', country: 'United States' },
  { id: 'imola', name: 'Autodromo Enzo e Dino Ferrari (Imola)', flag: '🇮🇹', country: 'Italy' },
  { id: 'catalunya', name: 'Circuit de Barcelona-Catalunya', flag: '🇪🇸', country: 'Spain' },
  { id: 'villeneuve', name: 'Circuit Gilles Villeneuve', flag: '🇨🇦', country: 'Canada' },
  { id: 'red_bull_ring', name: 'Red Bull Ring', flag: '🇦🇹', country: 'Austria' },
  { id: 'hungaroring', name: 'Hungaroring', flag: '🇭🇺', country: 'Hungary' },
  { id: 'zandvoort', name: 'Circuit Zandvoort', flag: '🇳🇱', country: 'Netherlands' },
  { id: 'baku', name: 'Baku City Circuit', flag: '🇦🇿', country: 'Azerbaijan' },
  { id: 'marina_bay', name: 'Marina Bay Street Circuit', flag: '🇸🇬', country: 'Singapore' },
  { id: 'americas', name: 'Circuit of the Americas (COTA)', flag: '🇺🇸', country: 'United States' },
  { id: 'rodriguez', name: 'Autódromo Hermanos Rodríguez', flag: '🇲🇽', country: 'Mexico' },
  { id: 'interlagos', name: 'Autódromo José Carlos Pace (Interlagos)', flag: '🇧🇷', country: 'Brazil' },
  { id: 'vegas', name: 'Las Vegas Strip Circuit', flag: '🇺🇸', country: 'United States' },
  { id: 'las_vegas', name: 'Las Vegas Street Circuit (Caesars Palace GP)', flag: '🇺🇸', country: 'United States' },
  { id: 'madring', name: 'Madring Circuit (Madrid)', flag: '🇪🇸', country: 'Spain' },
  { id: 'losail', name: 'Lusail International Circuit', flag: '🇶🇦', country: 'Qatar' },
  { id: 'yas_marina', name: 'Yas Marina Circuit', flag: '🇦🇪', country: 'Abu Dhabi' },
  // HISTORIC & RETRO F1 CIRCUITS
  { id: 'nurburgring', name: 'Nürburgring Nordschleife & GP-Strecke', flag: '🇩🇪', country: 'Germany' },
  { id: 'hockenheimring', name: 'Hockenheimring Baden-Württemberg', flag: '🇩🇪', country: 'Germany' },
  { id: 'sepang', name: 'Sepang International Circuit', flag: '🇲🇾', country: 'Malaysia' },
  { id: 'indianapolis', name: 'Indianapolis Motor Speedway (IMS)', flag: '🇺🇸', country: 'United States' },
  { id: 'kyalami', name: 'Kyalami Grand Prix Circuit', flag: '🇿🇦', country: 'South Africa' },
  { id: 'brands_hatch', name: 'Brands Hatch Circuit', flag: '🇬🇧', country: 'Great Britain' },
  { id: 'fuji', name: 'Fuji Speedway', flag: '🇯🇵', country: 'Japan' },
  { id: 'istanbul', name: 'Intercity Istanbul Park', flag: '🇹🇷', country: 'Turkey' },
  { id: 'ricard', name: 'Circuit Paul Ricard (Le Castellet)', flag: '🇫🇷', country: 'France' },
  { id: 'portimao', name: 'Autódromo Internacional do Algarve (Portimão)', flag: '🇵🇹', country: 'Portugal' },
  { id: 'mugello', name: 'Autodromo Internazionale del Mugello', flag: '🇮🇹', country: 'Italy' },
  { id: 'sochi', name: 'Sochi Autodrom', flag: '🇷🇺', country: 'Russia' },
  { id: 'magny_cours', name: 'Circuit de Nevers Magny-Cours', flag: '🇫🇷', country: 'France' },
  { id: 'estoril', name: 'Autódromo do Estoril', flag: '🇵🇹', country: 'Portugal' },
  { id: 'adelaide', name: 'Adelaide Street Circuit', flag: '🇦🇺', country: 'Australia' },
  { id: 'buddh', name: 'Buddh International Circuit (Greater Noida)', flag: '🇮🇳', country: 'India' },
  { id: 'yeongam', name: 'Korean International Circuit (Yeongam)', flag: '🇰🇷', country: 'South Korea' },
  { id: 'valencia', name: 'Valencia Street Circuit', flag: '🇪🇸', country: 'Spain' },
  { id: 'watkins_glen', name: 'Watkins Glen International', flag: '🇺🇸', country: 'United States' },
  { id: 'zolder', name: 'Circuit Zolder', flag: '🇧🇪', country: 'Belgium' },
  { id: 'donington', name: 'Donington Park', flag: '🇬🇧', country: 'Great Britain' },
  { id: 'jerez', name: 'Circuito de Jerez-Ángel Nieto', flag: '🇪🇸', country: 'Spain' },
  { id: 'jarama', name: 'Circuito del Jarama', flag: '🇪🇸', country: 'Spain' },
  { id: 'long_beach', name: 'Long Beach Street Circuit', flag: '🇺🇸', country: 'United States' },
  { id: 'detroit', name: 'Detroit Street Circuit', flag: '🇺🇸', country: 'United States' },
  { id: 'dallas', name: 'Fair Park Dallas Grand Prix Circuit', flag: '🇺🇸', country: 'United States' },
  { id: 'phoenix', name: 'Phoenix Street Circuit', flag: '🇺🇸', country: 'United States' },
  { id: 'riverside', name: 'Riverside International Raceway', flag: '🇺🇸', country: 'United States' },
  { id: 'sebring', name: 'Sebring International Raceway', flag: '🇺🇸', country: 'United States' },
  { id: 'mosport', name: 'Mosport International Raceway (Canadian Tire Motorsport Park)', flag: '🇨🇦', country: 'Canada' },
  { id: 'tremblant', name: 'Circuit Mont-Tremblant', flag: '🇨🇦', country: 'Canada' },
  { id: 'galvez', name: 'Autódromo Juan y Oscar Gálvez (Buenos Aires)', flag: '🇦🇷', country: 'Argentina' },
  { id: 'jacarepagua', name: 'Autódromo Internacional Nelson Piquet (Jacarepaguá)', flag: '🇧🇷', country: 'Brazil' },
  { id: 'george', name: 'Prince George Circuit (East London)', flag: '🇿🇦', country: 'South Africa' },
  { id: 'ain-diab', name: 'Ain-Diab Circuit (Casablanca)', flag: '🇲🇦', country: 'Morocco' },
  { id: 'aintree', name: 'Aintree Motor Racing Circuit', flag: '🇬🇧', country: 'Great Britain' },
  { id: 'anderstorp', name: 'Scandinavian Raceway (Anderstorp)', flag: '🇸🇪', country: 'Sweden' },
  { id: 'avus', name: 'Automobil-Verkehrs- und Übungsstraße (AVUS)', flag: '🇩🇪', country: 'Germany' },
  { id: 'boavista', name: 'Circuito da Boavista (Porto)', flag: '🇵🇹', country: 'Portugal' },
  { id: 'bremgarten', name: 'Circuit Bremgarten (Bern)', flag: '🇨🇭', country: 'Switzerland' },
  { id: 'charade', name: 'Charade Circuit (Circuit Louis Rosier)', flag: '🇫🇷', country: 'France' },
  { id: 'dijon', name: 'Circuit de Dijon-Prenois', flag: '🇫🇷', country: 'France' },
  { id: 'essarts', name: 'Rouen-Les-Essarts', flag: '🇫🇷', country: 'France' },
  { id: 'lemans', name: 'Circuit de la Sarthe / Bugatti (Le Mans)', flag: '🇫🇷', country: 'France' },
  { id: 'reims', name: 'Reims-Gueux', flag: '🇫🇷', country: 'France' },
  { id: 'monsanto', name: 'Monsanto Park Circuit (Lisbon)', flag: '🇵🇹', country: 'Portugal' },
  { id: 'montjuic', name: 'Montjuïc Circuit (Barcelona)', flag: '🇪🇸', country: 'Spain' },
  { id: 'pedralbes', name: 'Pedralbes Circuit (Barcelona)', flag: '🇪🇸', country: 'Spain' },
  { id: 'pescara', name: 'Pescara Circuit (Coppa Acerbo)', flag: '🇮🇹', country: 'Italy' },
  { id: 'nivelles', name: 'Nivelles-Baulers', flag: '🇧🇪', country: 'Belgium' },
  { id: 'okayama', name: 'TI Circuit Okayama (Aida)', flag: '🇯🇵', country: 'Japan' },
  { id: 'zeltweg', name: 'Zeltweg Airfield Circuit', flag: '🇦🇹', country: 'Austria' }
];

export default function LiveTelemetryPage() {
  const router = useRouter();
  const [drivers, setDrivers] = useState<LiveDriver[]>([]);
  const driversRef = useRef<LiveDriver[]>([]);
  const flushRafRef = useRef<number | null>(null);

  const scheduleDriverFlush = () => {
    if (flushRafRef.current !== null) return;
    flushRafRef.current = requestAnimationFrame(() => {
      flushRafRef.current = null;
      setDrivers([...driversRef.current]);
    });
  };

  useEffect(() => {
    return () => {
      if (flushRafRef.current !== null) {
        cancelAnimationFrame(flushRafRef.current);
      }
    };
  }, []);

  const [selectedCircuit, setSelectedCircuit] = useState('interlagos');
  const userChangedCircuitRef = useRef(false);
  const selectedCircuitRef = useRef('interlagos');

  const currentTrackDef = getTrackDefinition(selectedCircuit);
  const currentCircuitInfo = ALL_CIRCUITS_ROSTER.find(c => c.id === selectedCircuit);
  const currentVenueName = currentCircuitInfo?.name || currentTrackDef?.name || selectedCircuit.toUpperCase();
  const currentCountryName = currentCircuitInfo?.country || currentTrackDef?.country || '';
  const totalLaps = currentTrackDef?.laps || 62;

  // Calendar & Competitive Sessions
  const [calendarRaces, setCalendarRaces] = useState<any[]>([]);
  const calendarRacesRef = useRef<any[]>([]);
  const [activeRaceData, setActiveRaceData] = useState<any>(null);
  const activeRaceDataRef = useRef<any>(null);
  const [sessions, setSessions] = useState<CompetitiveSession[]>([]);
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const [activeDriverCode, setActiveDriverCode] = useState<string | null>(null);
  const [flagStatus, setFlagStatus] = useState<'GREEN' | 'YELLOW' | 'SAFETY CAR' | 'RED FLAG'>('GREEN');
  const [proxyStatus, setProxyStatus] = useState<'OFFLINE' | 'CONNECTING' | 'CONNECTED' | 'STANDBY'>('OFFLINE');
  const [uplinkError, setUplinkError] = useState<string | null>(null);
  const [isLiveTransmitting, setIsLiveTransmitting] = useState(false);
  const [showNoticeAlert, setShowNoticeAlert] = useState(true);
  const [weatherData, setWeatherData] = useState<LiveWeatherData | null>(null);
  const [previewLiveConsole, setPreviewLiveConsole] = useState(true);
  const [_nowMs, setNowMs] = useState(Date.now());
  const isLiveTransmittingRef = useRef(false);
  const consecutiveEmptyPollsRef = useRef(0);

  // Phase 4 Live Race Intelligence Suite — NEVER default to DEMO data
  const { session: liveSessionState, mode: telemetryMode, setMode: setTelemetryMode } = useLiveTelemetry('LIVE');
  const [activeLiveTab, setActiveLiveTab] = useState<string>('multiview');
  const [selectedLiveDriverNumber, setSelectedLiveDriverNumber] = useState<string>('1');
  const liveModuleRef = useRef<HTMLDivElement | null>(null);

  const scrollToLiveModule = useCallback(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        liveModuleRef.current?.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'start',
        });
      });
    });
  }, []);

  const handleLiveTabChange = useCallback(
    (nextTab: string) => {
      const validTabs = new Set(['multiview', 'timing', 'strategy', 'telemetry', 'pitwall', 'timeline']);
      const targetTab = validTabs.has(nextTab) ? nextTab : 'multiview';
      setActiveLiveTab(targetTab);

      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        if (targetTab === 'multiview') {
          url.searchParams.delete('tab');
        } else {
          url.searchParams.set('tab', targetTab);
        }
        url.hash = targetTab === 'multiview' ? '' : `live-module-${targetTab}`;
        window.history.pushState({ liveTab: targetTab }, '', `${url.pathname}${url.search}${url.hash}`);
      }

      scrollToLiveModule();
    },
    [scrollToLiveModule]
  );

  // Sync sub-tab with URL query (?tab=) on initial mount and browser back/forward
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const validTabs = new Set(['multiview', 'timing', 'strategy', 'telemetry', 'pitwall', 'timeline']);
    const applyFromUrl = (shouldScroll: boolean) => {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get('tab') || '';
      const resolved = validTabs.has(tabParam) ? tabParam : 'multiview';
      setActiveLiveTab(resolved);
      if (shouldScroll && resolved !== 'multiview') {
        scrollToLiveModule();
      }
    };

    applyFromUrl(true);
    const onPopState = () => applyFromUrl(true);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [scrollToLiveModule]);

  const activeDriversList: TelemetryLiveDriver[] =
    telemetryMode === 'LIVE' && drivers.length > 0
      ? drivers.map(d => ({
          driverId: d.driverId || d.number,
          code: d.code,
          name: d.name,
          number: d.number,
          teamId: d.teamId,
          teamName: d.teamName,
          position: d.position,
          gapToLeader: d.gapToLeader ?? '—',
          intervalToAhead: d.intervalToAhead ?? '—',
          positionChange: 0,
          lastLapTime: d.lastLapTime ?? '—',
          bestLapTime: d.bestLapTime ?? '—',
          isFastestLap: d.isFastestLap,
          isFastestSector: d.isFastestSector,
          sector1: d.sector1 ? { value: d.sector1.value, isPersonalFastest: d.sector1.isPersonalFastest, isOverallFastest: d.sector1.isOverallFastest } : undefined,
          sector2: d.sector2 ? { value: d.sector2.value, isPersonalFastest: d.sector2.isPersonalFastest, isOverallFastest: d.sector2.isOverallFastest } : undefined,
          sector3: d.sector3 ? { value: d.sector3.value, isPersonalFastest: d.sector3.isPersonalFastest, isOverallFastest: d.sector3.isOverallFastest } : undefined,
          speedTrap: d.speedTrap,
          tyre: d.tyre ?? null,
          tyreAge: d.tyreAge ?? null,
          status: (d.status as any) || 'RACING',
          pitStops: d.pitStops ?? null,
          telemetry: null
        }))
      : [];

  useEffect(() => {
    isLiveTransmittingRef.current = isLiveTransmitting;
  }, [isLiveTransmitting]);

  const [logs, setLogs] = useState<string[]>([
    `[${new Date().toTimeString().split(' ')[0]}] MISSION CONTROL: Pit-wall telemetry uplink initialized.`,
    `[${new Date().toTimeString().split(' ')[0]}] TELEMETRY POLICY: Real-time telemetry activates exclusively on authentic live Grand Prix track sessions.`
  ]);

  const logConsoleRef = useRef<HTMLDivElement | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-scroll logs to bottom
  useEffect(() => {
    if (logConsoleRef.current) {
      logConsoleRef.current.scrollTop = logConsoleRef.current.scrollHeight;
    }
  }, [logs]);

  // Fetch current calendar races on mount (authoritative 2027 calendar with 2026 fallback)
  useEffect(() => {
    async function loadCalendar() {
      try {
        let list: any[] = [];
        for (const yr of ['2027', '2026']) {
          try {
            const localRes = await fetch(`/data/circuits/${yr}/calendar.json`);
            if (localRes.ok) {
              const localData = await localRes.json();
              const parsed = (localData.races || []).map((r: any) => ({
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
                  Location: { locality: r.locality || '', country: r.country || '' }
                }
              }));
              if (parsed.length > 0) {
                list = parsed;
                break;
              }
            }
          } catch {
            // try next local year or live API below
          }
        }

        if (list.length === 0) {
          try {
            const res = await getJSON(`${API_BASE}/current.json`) as { MRData?: { RaceTable?: { Races?: any[] } } };
            if (res?.MRData?.RaceTable?.Races && res.MRData.RaceTable.Races.length > 0) {
              list = res.MRData.RaceTable.Races;
            }
          } catch {
            // fallback
          }
        }

        setCalendarRaces(list);
        calendarRacesRef.current = list;

        if (list.length > 0) {
          const effectiveNow = getEffectiveTimeMs();
          const activeRace = resolveActiveUpcomingOrOngoingRace(list, effectiveNow);

          activeRaceDataRef.current = activeRace;
          setActiveRaceData(activeRace);

          const rawCircuitId = (activeRace as any)?.Circuit?.circuitId?.toLowerCase();
          if (rawCircuitId) {
            const resolvedId = ALL_CIRCUITS_ROSTER.find(c => 
              c.id === rawCircuitId || 
              c.id === rawCircuitId.replace(/-/g, '_') ||
              rawCircuitId.includes(c.id) ||
              c.id.includes(rawCircuitId)
            )?.id || (rawCircuitId === 'singapore' ? 'marina_bay' : rawCircuitId);
            
            setSelectedCircuit(resolvedId);
            selectedCircuitRef.current = resolvedId;

            const parsed = parseCompetitiveSessions(activeRace, getEffectiveDate());
            setSessions(parsed);

            const raceName = (activeRace as any)?.raceName || resolvedId.toUpperCase();
            const timeStr = new Date().toTimeString().split(' ')[0];
            setLogs(l => [
              ...l,
              `[${timeStr}] 🏁 ACTIVE VENUE LOCKED: Synchronized to ${raceName} (${resolvedId}). Locked to upcoming/ongoing Grand Prix.`
            ]);
          }
        }
      } catch (err) {
        console.error('Failed to load calendar for live console:', err);
      }
    }
    loadCalendar();
  }, []);

  // Live Telemetry HTTP Fallback Polling (OpenF1 & Official Live Ingestion)
  useEffect(() => {
    let isCancelled = false;

    async function pollLiveTelemetry() {
      // If WebSocket is actively connected and transmitting real packets, let WS take precedence
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN && isLiveTransmittingRef.current) {
        return;
      }

      try {
        const circuitToFetch = selectedCircuitRef.current || selectedCircuit;
        const currentActiveSession = selectedSessionId 
          ? sessions.find(s => s.id === selectedSessionId) 
          : sessions.find(s => s.status === 'LIVE');
        const sessionQuery = currentActiveSession?.id 
          ? `&session=${currentActiveSession.id}&sessionName=${encodeURIComponent(currentActiveSession.name)}&isLive=true`
          : '';
        const res = await fetch(`/api/live/telemetry?circuit=${circuitToFetch}${sessionQuery}`);
        if (res.ok) {
          const data = await res.json();
          if (!isCancelled) {
            if (data.isLive && data.drivers && data.drivers.length > 0) {
              consecutiveEmptyPollsRef.current = 0;
              driversRef.current = data.drivers;
              scheduleDriverFlush();
              setIsLiveTransmitting(true);
              setProxyStatus('CONNECTED');
              setUplinkError(null);
            } else {
              consecutiveEmptyPollsRef.current += 1;
              // Outside active sessions: transition to standby after 2 consecutive empty polls
              // to eliminate transient network jitter / flickering
              if (consecutiveEmptyPollsRef.current >= 2) {
                // If WebSocket is connected or has live drivers from F1 live feed, do not wipe them out
                if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN && driversRef.current.length > 0) {
                  return;
                }
                setIsLiveTransmitting(false);
                setProxyStatus('STANDBY');
                setUplinkError(null);
                driversRef.current = [];
                setDrivers([]);
              }
            }

            setWeatherData(data.weather || null);
            if (data.flagStatus) setFlagStatus(data.flagStatus);
          }
        } else {
          // Explicit HTTP error from telemetry route
          const errData = await res.json().catch(() => null);
          if (!isCancelled) {
            consecutiveEmptyPollsRef.current += 1;
            if (consecutiveEmptyPollsRef.current >= 2) {
              setIsLiveTransmitting(false);
              setProxyStatus('OFFLINE');
              setUplinkError(errData?.message || errData?.error || `Telemetry Uplink Offline (HTTP ${res.status})`);
              driversRef.current = [];
              setDrivers([]);
            }
          }
        }
      } catch (err: any) {
        if (!isCancelled) {
          consecutiveEmptyPollsRef.current += 1;
          if (consecutiveEmptyPollsRef.current >= 2) {
            setIsLiveTransmitting(false);
            setProxyStatus('OFFLINE');
            setUplinkError(err?.message || 'Network connection failed while polling telemetry uplink');
            driversRef.current = [];
            setDrivers([]);
          }
        }
      }
    }

    const timer = setInterval(pollLiveTelemetry, 3000);
    pollLiveTelemetry();

    return () => {
      isCancelled = true;
      clearInterval(timer);
    };
  }, [selectedCircuit, selectedSessionId, sessions]);

  const _handleCircuitChange = (circuitId: string) => {
    userChangedCircuitRef.current = true;
    selectedCircuitRef.current = circuitId;
    setSelectedCircuit(circuitId);

    const circuitInfo = ALL_CIRCUITS_ROSTER.find(c => c.id === circuitId);
    const trackDef = getTrackDefinition(circuitId);
    const venueName = circuitInfo?.name || trackDef?.name || circuitId.toUpperCase();
    const countryName = circuitInfo?.country || trackDef?.country || '';

    // Try finding matching race in calendar for this circuit
    const matchedRace = calendarRaces.find((r: any) => {
      const cid = r.Circuit?.circuitId?.toLowerCase() || '';
      return cid === circuitId || cid === circuitId.replace(/_/g, '-') || circuitId.includes(cid);
    });

    if (matchedRace) {
      activeRaceDataRef.current = matchedRace;
      setActiveRaceData(matchedRace);
      setSessions(parseCompetitiveSessions(matchedRace));
    } else {
      activeRaceDataRef.current = null;
      setActiveRaceData(null);
      setSessions([]);
    }

    const timeStamp = new Date().toTimeString().split(' ')[0];
    setLogs(l => [
      ...l,
      `[${timeStamp}] 🏁 VENUE RADAR SYNCHRONIZED: Switched to ${venueName}${countryName ? ` (${countryName})` : ''}. Standing by for session telemetry uplink.`
    ]);

    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({
        type: 'SET_CIRCUIT',
        circuitId: circuitId
      }));
    }
  };

  // Real-time 1s session scheduler ticker (updates session countdowns & auto-advances when race ends)
  useEffect(() => {
    const ticker = setInterval(() => {
      setNowMs(Date.now());

      // Auto-advance active venue when the race finishes
      if (calendarRacesRef.current && calendarRacesRef.current.length > 0) {
        const effectiveNow = getEffectiveTimeMs();
        const nextActive = resolveActiveUpcomingOrOngoingRace(calendarRacesRef.current, effectiveNow);
        if (nextActive) {
          const rawId = (nextActive as any)?.Circuit?.circuitId?.toLowerCase();
          const resolvedId = ALL_CIRCUITS_ROSTER.find(c => 
            c.id === rawId || 
            c.id === rawId.replace(/-/g, '_') ||
            rawId.includes(c.id) ||
            c.id.includes(rawId)
          )?.id || (rawId === 'singapore' ? 'marina_bay' : rawId);

          if (resolvedId && resolvedId !== selectedCircuitRef.current) {
            selectedCircuitRef.current = resolvedId;
            setSelectedCircuit(resolvedId);
            activeRaceDataRef.current = nextActive;
            setActiveRaceData(nextActive);
            setSessions(parseCompetitiveSessions(nextActive, getEffectiveDate()));

            const raceName = nextActive.raceName || resolvedId.toUpperCase();
            const timeStr = new Date().toTimeString().split(' ')[0];
            setLogs(l => [
              ...l,
              `[${timeStr}] 🏁 ACTIVE VENUE ADVANCED: Previous Grand Prix concluded. Auto-switched venue radar to upcoming ${raceName} (${resolvedId}).`
            ]);

            if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
              wsRef.current.send(JSON.stringify({
                type: 'SET_CIRCUIT',
                circuitId: resolvedId
              }));
            }
          }
        }
      }

      if (activeRaceDataRef.current) {
        setSessions(parseCompetitiveSessions(activeRaceDataRef.current, getEffectiveDate()));
      }
    }, 1000);

    return () => clearInterval(ticker);
  }, []);

  // Connect to F1 Proxy WebSocket Server
  const connectWebSocket = () => {
    if (wsRef.current) {
      wsRef.current.onclose = null;
      wsRef.current.onerror = null;
      wsRef.current.close();
      wsRef.current = null;
    }

    setProxyStatus('CONNECTING');
    try {
      const host = typeof window !== 'undefined' && window.location.hostname ? window.location.hostname : '127.0.0.1';
      const socket = new WebSocket(`ws://${host}:8080`);
      wsRef.current = socket;

      socket.onopen = () => {
        setProxyStatus('CONNECTED');
        const timeStr = new Date().toTimeString().split(' ')[0];
        setLogs(l => [...l, `[${timeStr}] TELEMETRY: Pit-wall telemetry uplink synchronized on ws://${host}:8080.`]);
        socket.send(JSON.stringify({
          type: 'SET_CIRCUIT',
          circuitId: selectedCircuitRef.current || selectedCircuit
        }));
      };

      socket.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          const timeStr = new Date().toTimeString().split(' ')[0];

          if (msg.source === 'F1_PROXY_SYSTEM') {
            if (msg.status === 'CONNECTED') {
              setProxyStatus('CONNECTED');
              setIsLiveTransmitting(true);
            } else {
              setProxyStatus('STANDBY');
              setIsLiveTransmitting(false);
            }
            setLogs(l => [...l.slice(-79), `[${timeStr}] SYSTEM: ${msg.message}`]);
          }

          else if (msg.source === 'F1_LIVE_SERVER') {
            setIsLiveTransmitting(true);

            if (msg.channel === 'TimingData' && msg.data && msg.data.Lines) {
              const lines = msg.data.Lines;
              const list = driversRef.current;

              Object.entries(lines).forEach(([driverNum, dataLine]) => {
                const lineObj = dataLine as Record<string, any>;
                let matched = list.find(d => d.number === driverNum);
                if (!matched) {
                  matched = {
                    driverId: `car_${driverNum}`,
                    code: `CAR ${driverNum}`,
                    name: `Car #${driverNum}`,
                    number: driverNum,
                    teamId: 'unknown',
                    teamName: 'F1 Team',
                    position: parseInt(lineObj.Position) || (list.length + 1),
                    gapToLeader: 0,
                    intervalToAhead: 0,
                    lastLapTime: '—',
                    bestLapTime: '—',
                    isFastestSector: false,
                    speedTrap: 0,
                    tyre: 'M',
                    tyreAge: 0,
                    status: 'RACING',
                    pitStops: 0
                  };
                  list.push(matched);
                }

                if (matched) {
                  if (lineObj.Position) matched.position = parseInt(lineObj.Position) || matched.position;
                  if (lineObj.LastLapTime?.Value) matched.lastLapTime = lineObj.LastLapTime.Value;
                  if (lineObj.BestLapTime?.Value) matched.bestLapTime = lineObj.BestLapTime.Value;
                  if (lineObj.Speeds?.ST) matched.speedTrap = parseInt(lineObj.Speeds.ST) || matched.speedTrap;
                  if (lineObj.InPit !== undefined) matched.status = lineObj.InPit ? 'IN PIT' : 'RACING';
                  if (lineObj.Retired !== undefined) matched.status = lineObj.Retired ? 'RETIRED' : matched.status;
                  
                  const rawGap = (typeof lineObj.GapToLeader === 'object' && lineObj.GapToLeader !== null ? lineObj.GapToLeader.Value : lineObj.GapToLeader)
                    ?? (typeof lineObj.TimeDiffToFastest === 'object' && lineObj.TimeDiffToFastest !== null ? lineObj.TimeDiffToFastest.Value : lineObj.TimeDiffToFastest)
                    ?? (lineObj.Stats && Array.isArray(lineObj.Stats) ? lineObj.Stats[0]?.TimeDiffToFastest : undefined);
                  if (rawGap !== undefined && rawGap !== null) {
                    const p = parseFloat(String(rawGap).replace('+', ''));
                    if (!isNaN(p)) matched.gapToLeader = p;
                  }

                  const rawInt = (typeof lineObj.IntervalToPositionAhead === 'object' && lineObj.IntervalToPositionAhead !== null ? lineObj.IntervalToPositionAhead.Value : lineObj.IntervalToPositionAhead)
                    ?? (typeof lineObj.TimeDiffToPositionAhead === 'object' && lineObj.TimeDiffToPositionAhead !== null ? lineObj.TimeDiffToPositionAhead.Value : lineObj.TimeDiffToPositionAhead)
                    ?? (lineObj.Stats && Array.isArray(lineObj.Stats) ? lineObj.Stats[0]?.TimeDifftoPositionAhead : undefined);
                  if (rawInt !== undefined && rawInt !== null) {
                    const p = parseFloat(String(rawInt).replace('+', ''));
                    if (!isNaN(p)) matched.intervalToAhead = p;
                  }

                  if (lineObj.NumberOfPitStops !== undefined) {
                    matched.pitStops = Number(lineObj.NumberOfPitStops) || 0;
                  }

                  // Parse Sectors (S1, S2, S3)
                  if (lineObj.Sectors && typeof lineObj.Sectors === 'object') {
                    const s0 = lineObj.Sectors['0'];
                    const s1 = lineObj.Sectors['1'];
                    const s2 = lineObj.Sectors['2'];

                    if (s0) {
                      const val = s0.Value || s0.PreviousValue;
                      if (val) {
                        matched.sector1 = {
                          value: String(val),
                          isPersonalFastest: Boolean(s0.Fastest || s0.PersonalFastest),
                          isOverallFastest: Boolean(s0.OverallFastest)
                        };
                      }
                    }
                    if (s1) {
                      const val = s1.Value || s1.PreviousValue;
                      if (val) {
                        matched.sector2 = {
                          value: String(val),
                          isPersonalFastest: Boolean(s1.Fastest || s1.PersonalFastest),
                          isOverallFastest: Boolean(s1.OverallFastest)
                        };
                      }
                    }
                    if (s2) {
                      const val = s2.Value || s2.PreviousValue;
                      if (val) {
                        matched.sector3 = {
                          value: String(val),
                          isPersonalFastest: Boolean(s2.Fastest || s2.PersonalFastest),
                          isOverallFastest: Boolean(s2.OverallFastest)
                        };
                      }
                    }
                  }

                  if (lineObj.BestLapTime?.OverallFastest) {
                    matched.isFastestLap = true;
                  }
                }
              });

              list.sort((a, b) => a.position - b.position);
              scheduleDriverFlush();
            }

            // Ingest DriverList (Official Session Entry Roster)
            if (msg.channel === 'DriverList' && msg.data && typeof msg.data === 'object') {
              const list = driversRef.current;
              Object.entries(msg.data).forEach(([driverNum, rawInfo]) => {
                const info = rawInfo as Record<string, any>;
                const matched = list.find(d => d.number === driverNum);
                const code = info.Tla || info.BroadcastName?.substring(0, 3) || `C${driverNum}`;
                const name = info.FullName || info.BroadcastName || `Driver ${driverNum}`;
                const teamName = info.TeamName || 'Formula 1 Team';
                const teamId = (info.TeamName || '').toLowerCase().replace(/[^a-z0-9]/g, '_');
                const driverId = (info.LastName || info.FullName || `driver_${driverNum}`).toLowerCase().replace(/[^a-z0-9]/g, '_');
                const pos = parseInt(info.Line) || (list.length + 1);

                if (matched) {
                  matched.code = code;
                  matched.name = name;
                  matched.teamName = teamName;
                  matched.teamId = teamId;
                  matched.driverId = driverId;
                } else {
                  list.push({
                    driverId,
                    code,
                    name,
                    number: driverNum,
                    teamId,
                    teamName,
                    position: pos,
                    gapToLeader: 0,
                    intervalToAhead: 0,
                    lastLapTime: '—',
                    bestLapTime: '—',
                    isFastestSector: false,
                    speedTrap: 0,
                    tyre: 'M',
                    tyreAge: 0,
                    status: 'RACING',
                    pitStops: 0
                  });
                }
              });
              list.sort((a, b) => a.position - b.position);
              scheduleDriverFlush();
            }

            // Ingest TimingAppData (Tyre Stints & Tyre Age)
            if (msg.channel === 'TimingAppData' && msg.data && msg.data.Lines) {
              const appLines = msg.data.Lines;
              const list = driversRef.current;

              Object.entries(appLines).forEach(([driverNum, appLine]) => {
                let matched = list.find(d => d.number === driverNum);
                if (!matched) {
                  matched = {
                    driverId: `car_${driverNum}`,
                    code: `CAR ${driverNum}`,
                    name: `Car #${driverNum}`,
                    number: driverNum,
                    teamId: 'unknown',
                    teamName: 'F1 Team',
                    position: list.length + 1,
                    gapToLeader: 0,
                    intervalToAhead: 0,
                    lastLapTime: '—',
                    bestLapTime: '—',
                    isFastestSector: false,
                    speedTrap: 0,
                    tyre: 'M',
                    tyreAge: 0,
                    status: 'RACING',
                    pitStops: 0
                  };
                  list.push(matched);
                }

                if (matched && appLine && typeof appLine === 'object') {
                  const lineObj = appLine as Record<string, any>;
                  const stints = lineObj.Stints;
                  let latestStint: any = null;

                  if (Array.isArray(stints) && stints.length > 0) {
                    latestStint = stints[stints.length - 1];
                  } else if (typeof stints === 'object' && stints !== null) {
                    const keys = Object.keys(stints);
                    if (keys.length > 0) {
                      latestStint = stints[keys[keys.length - 1]];
                    }
                  }

                  if (latestStint) {
                    const rawCompound = String(latestStint.Compound || '').toUpperCase();
                    if (rawCompound.includes('SOFT')) matched.tyre = 'S';
                    else if (rawCompound.includes('MEDIUM')) matched.tyre = 'M';
                    else if (rawCompound.includes('HARD')) matched.tyre = 'H';
                    else if (rawCompound.includes('INTER')) matched.tyre = 'I';
                    else if (rawCompound.includes('WET')) matched.tyre = 'W';

                    const totalLaps = parseInt(String(latestStint.TotalLaps || '0'), 10);
                    if (!isNaN(totalLaps) && totalLaps > 0) {
                      matched.tyreAge = totalLaps;
                    }
                  }
                }
              });

              scheduleDriverFlush();
            }

            // Ingest WeatherData (Air Temp, Track Temp, Humidity, Rain)
            if (msg.channel === 'WeatherData' && msg.data) {
              setWeatherData({
                airTemp: msg.data.AirTemp,
                trackTemp: msg.data.TrackTemp,
                humidity: msg.data.Humidity,
                pressure: msg.data.Pressure,
                windSpeed: msg.data.WindSpeed,
                windDirection: msg.data.WindDirection,
                rainfall: msg.data.Rainfall
              });
            }

            if (msg.channel === 'TrackStatus' && msg.data && msg.data.Status) {
              const statusVal = msg.data.Status;
              if (statusVal === '1') setFlagStatus('GREEN');
              else if (statusVal === '2') setFlagStatus('YELLOW');
              else if (statusVal === '4') setFlagStatus('SAFETY CAR');
              else if (statusVal === '5') setFlagStatus('RED FLAG');
              setLogs(l => [...l.slice(-79), `[${timeStr}] 🏁 FIA TRACK STATUS: Flag condition ${statusVal === '1' ? 'GREEN' : statusVal === '2' ? 'YELLOW' : statusVal === '4' ? 'SAFETY CAR' : 'RED FLAG'}`]);
            }

            if (msg.channel === 'RaceControlMessages' && msg.data && msg.data.Messages) {
              const messages = Object.values(msg.data.Messages) as Array<{ Message?: string; Utc?: string }>;
              messages.forEach(m => {
                if (m.Message) {
                  const msgTime = m.Utc ? new Date(m.Utc).toTimeString().split(' ')[0] : timeStr;
                  setLogs(l => [...l.slice(-79), `[${msgTime}] 🏁 FIA RACE CONTROL: ${m.Message}`]);
                }
              });
            }
          }
        } catch (err) {
          console.error('[WS DATA ERROR]:', err);
        }
      };

      socket.onclose = () => {
        setProxyStatus('STANDBY');
        setIsLiveTransmitting(false);
        // Automatic resilient reconnect with 3s debounce
        if (!reconnectTimerRef.current) {
          reconnectTimerRef.current = setTimeout(() => {
            reconnectTimerRef.current = null;
            connectWebSocket();
          }, 3000);
        }
      };

      socket.onerror = () => {
        setProxyStatus('OFFLINE');
        setIsLiveTransmitting(false);
        setUplinkError('Local WebSocket proxy (ws://127.0.0.1:8080) connection error. Service is offline.');
      };
    } catch {
      setProxyStatus('OFFLINE');
      setIsLiveTransmitting(false);
      setUplinkError('Local WebSocket proxy (ws://127.0.0.1:8080) connection error. Service is offline.');
    }
  };

  useEffect(() => {
    connectWebSocket();
    return () => {
      if (reconnectTimerRef.current) {
        clearTimeout(reconnectTimerRef.current);
        reconnectTimerRef.current = null;
      }
      if (wsRef.current) {
        wsRef.current.onclose = null;
        wsRef.current.onerror = null;
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, []);

  const effectiveNowMs = getEffectiveTimeMs();
  const effectiveDate = getEffectiveDate();
  const raceStartTimeMs = activeRaceData ? getRaceStartTimeMs(activeRaceData) : 0;
  const raceEndTimeMs = activeRaceData ? getRaceEndTimeMs(activeRaceData) : 0;
  const isOngoingRace = raceStartTimeMs > 0 && effectiveNowMs >= raceStartTimeMs && effectiveNowMs <= raceEndTimeMs;

  const activeLiveSession = sessions.find(s => s.status === 'LIVE');
  const nextUpcomingSession = sessions.find(s => s.status === 'UPCOMING');
  const focusedSession = selectedSessionId 
    ? sessions.find(s => s.id === selectedSessionId) 
    : (activeLiveSession || nextUpcomingSession || sessions[0]);
  const isCompetitiveDay = isTodayCompetitiveDay(sessions, effectiveDate);
  const isCompetitiveSessionLive = Boolean(activeLiveSession) || isLiveTransmitting;
  const isLiveActive = isCompetitiveDay || isCompetitiveSessionLive || Boolean(selectedSessionId);

  const todaySession = sessions.find(s => {
    const nowDate = effectiveDate;
    const localYear = nowDate.getFullYear();
    const localMonth = String(nowDate.getMonth() + 1).padStart(2, '0');
    const localDay = String(nowDate.getDate()).padStart(2, '0');
    const localDateStr = `${localYear}-${localMonth}-${localDay}`;
    const utcDateStr = nowDate.toISOString().split('T')[0];
    return s.rawDate === localDateStr || s.rawDate === utcDateStr || s.status === 'LIVE';
  });

  const countdownToNext = nextUpcomingSession && nextUpcomingSession.startMs 
    ? formatCountdown(nextUpcomingSession.startMs, effectiveNowMs) 
    : null;
  const countdownParts = nextUpcomingSession && nextUpcomingSession.startMs 
    ? parseCountdownParts(nextUpcomingSession.startMs, effectiveNowMs) 
    : null;

  // Auto-activate genuine LIVE telemetry stream on Race Day when a session goes live
  useEffect(() => {
    if (isCompetitiveSessionLive) {
      setTelemetryMode('LIVE');
    }
  }, [isCompetitiveSessionLive, setTelemetryMode]);

  // Set browser page title
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = 'Live Intelligence — Paddock';
    }
  }, []);

  return (
    <section className="view w-full max-w-[1440px] mx-auto overflow-hidden box-border space-y-5" id="view-live">
      {/* Stitch LIVE & REPLAY Unified Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="block font-telemetry text-[11px] font-bold uppercase tracking-wider text-[#00F0FF]">
            Race Monitoring &amp; Historical Analysis
          </span>
          <h1 className="font-display text-[28px] sm:text-[34px] font-bold uppercase tracking-tight text-white leading-tight">
            Live &amp; Replay
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-1 gap-1">
            <Link href="/live" className="px-4 py-1.5 rounded-[4px] bg-[#FF1801] text-[#05070A] font-label text-xs font-bold uppercase">
              Live
            </Link>
            <Link href="/replay" className="px-4 py-1.5 rounded-[4px] text-[#94A3B8] hover:text-white font-label text-xs font-semibold uppercase transition-colors">
              Replay
            </Link>
          </div>
          <button
            className="h-9 px-3 rounded-[6px] bg-[#0C1017] border border-[#2E3746] hover:border-[#00F0FF] text-xs font-label font-semibold text-white transition-colors cursor-pointer"
            onClick={connectWebSocket}
            title="Reconnect to pit-wall telemetry proxy"
          >
            Reconnect Uplink
          </button>
        </div>
      </div>

      <div className="bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-4 sm:p-5 w-full max-w-full overflow-hidden">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-[4px] border text-[11px] font-telemetry font-bold uppercase ${
              isCompetitiveSessionLive
                ? 'bg-[#FF1801]/15 border-[#FF1801]/60 text-[#FF1801]'
                : isCompetitiveDay
                  ? 'bg-[#141923] border-[#FFB800]/50 text-[#FFB800]'
                  : 'bg-[#141923] border-[#2E3746] text-[#94A3B8]'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${
                isCompetitiveSessionLive
                  ? 'bg-[#FF1801] animate-pulse'
                  : isCompetitiveDay
                    ? 'bg-[#FFB800] animate-pulse'
                    : 'bg-[#00F0FF]'
              }`} />
              <span>
                {isCompetitiveSessionLive
                  ? 'LIVE TRANSMITTING'
                  : isCompetitiveDay
                    ? `SESSION DAY: ${(todaySession?.shortName || 'ACTIVE').toUpperCase()}`
                    : 'NO ACTIVE SESSION · STANDBY'}
              </span>
            </span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
          </div>
        </div>

        {/* Notice Banner */}
        {showNoticeAlert && (
          <div 
            style={{ 
              background: isCompetitiveSessionLive 
                ? 'rgba(16, 185, 129, 0.08)' 
                : isCompetitiveDay 
                  ? 'rgba(245, 158, 11, 0.08)' 
                  : 'rgba(52, 228, 200, 0.08)', 
              border: `1px solid ${isCompetitiveSessionLive ? 'var(--green)' : isCompetitiveDay ? 'var(--amber)' : 'var(--cyan)'}`, 
              borderRadius: '6px', 
              padding: '10px 14px', 
              marginTop: '16px', 
              color: isCompetitiveSessionLive ? 'var(--green)' : isCompetitiveDay ? 'var(--amber)' : 'var(--cyan)', 
              fontSize: '12.5px',
              lineHeight: '1.4',
              fontFamily: 'var(--font-mono)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: isCompetitiveSessionLive ? 'var(--green)' : isCompetitiveDay ? 'var(--amber)' : 'var(--cyan)', display: 'inline-block', boxShadow: `0 0 8px ${isCompetitiveSessionLive ? 'var(--green)' : isCompetitiveDay ? 'var(--amber)' : 'var(--cyan)'}` }}></span>
              <span>
                {isCompetitiveSessionLive ? (
                  <><strong>OFFICIAL SESSION LIVE:</strong> Pit-wall telemetry and live timing active for {activeLiveSession?.name || 'Track Action'}.</>
                ) : isCompetitiveDay ? (
                  <><strong>SESSION DAY DETECTED:</strong> Today is the official day of {todaySession?.name || 'Grand Prix Action'}. Telemetry will stream when pit-wall cars fire up.</>
                ) : (
                  <><strong>OFF-DAY STANDBY:</strong> Pit-wall telemetry standby. Circuit map radar, corner analysis, and timing board are active. Real-time telemetry streams during official track sessions.</>
                )}
              </span>
            </span>
            <button
              type="button"
              onClick={() => setShowNoticeAlert(false)}
              className="text-slate-400 hover:text-white text-base px-1.5 leading-none cursor-pointer"
              title="Dismiss banner"
            >
              ×
            </button>
          </div>
        )}

        {/* Competitive Sessions Schedule Cards */}
        <div style={{ marginTop: '16px', marginBottom: '16px' }}>
          <div className="flex items-center justify-between flex-wrap gap-2 px-3 py-2 rounded-lg bg-slate-900/60 border border-slate-800 text-xs font-mono text-slate-300 mb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
              <span className="text-white font-bold tracking-wider">OFFICIAL SESSION TIMETABLE:</span>
              <span className="text-slate-400 hidden md:inline">
                Activates strictly during official Grand Prix track sessions.
              </span>
            </div>
            <div className="text-[11px] font-semibold flex items-center gap-2">
              {activeLiveSession ? (
                <span className="text-emerald-400 flex items-center gap-1.5 animate-pulse font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  ACTIVE ON TRACK: {activeLiveSession.shortName}
                </span>
              ) : countdownToNext ? (
                <span className="text-cyan-400">
                  NEXT: {nextUpcomingSession?.shortName} in {countdownToNext}
                </span>
              ) : (
                <span className="text-slate-400">TELEMETRY STANDBY</span>
              )}
            </div>
          </div>

          {sessions.length === 0 ? (
            <div className="p-4 rounded-lg bg-red-950/20 border border-red-500/30 text-xs font-mono text-red-300 flex items-center gap-2">
              <span>⚠️</span>
              <span>No official Grand Prix sessions scheduled for this venue on the 2026 FIA World Championship calendar. Telemetry stands by for official championship rounds.</span>
            </div>
          ) : (
            <div className={`grid grid-cols-1 ${sessions.length > 2 ? 'sm:grid-cols-2 lg:grid-cols-4' : sessions.length === 2 ? 'sm:grid-cols-2 max-w-2xl' : 'sm:max-w-md'} gap-2.5`}>
            {sessions.map(s => {
              const isLive = s.status === 'LIVE';
              const isUpcoming = s.status === 'UPCOMING';
              const isCompleted = s.status === 'COMPLETED';
              const isNotSched = s.status === 'NOT_SCHEDULED';
              const isSelected = selectedSessionId ? s.id === selectedSessionId : (activeLiveSession ? s.id === activeLiveSession.id : false);

              return (
                <div 
                  key={s.id}
                  onClick={() => {
                    setSelectedSessionId(s.id);
                    const timeStr = new Date().toTimeString().split(' ')[0];
                    setLogs(l => [
                      ...l,
                      `[${timeStr}] ⏱️ SESSION FOCUS: Switched timing tower focus to ${s.name.toUpperCase()}.`
                    ]);
                  }}
                  role="button"
                  tabIndex={0}
                  className={`relative p-3 rounded-lg border transition-all cursor-pointer select-none ${
                    isSelected
                      ? 'ring-2 ring-cyan-400 border-cyan-400 shadow-[0_0_15px_rgba(56,189,248,0.35)] '
                      : 'hover:border-slate-600 '
                  }${
                    isLive 
                      ? 'bg-emerald-950/30 border-emerald-500/60 shadow-[0_0_15px_rgba(16,185,129,0.2)]' 
                      : isUpcoming
                        ? 'bg-slate-900/70 border-cyan-500/40 hover:border-cyan-400'
                        : isCompleted
                          ? 'bg-slate-950/60 border-slate-800/80 opacity-75'
                          : 'bg-slate-950/40 border-slate-900 opacity-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider font-bold px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                        {s.icon} {s.badge}
                      </span>
                      {isSelected && (
                        <span className="text-[9px] font-mono font-bold text-cyan-300 px-1.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/40">
                          FOCUS
                        </span>
                      )}
                    </div>
                    {isLive && (
                      <span className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-black uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 animate-pulse">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                        LIVE NOW
                      </span>
                    )}
                    {isUpcoming && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-mono uppercase bg-cyan-950/50 text-cyan-300 border border-cyan-500/30">
                        UPCOMING
                      </span>
                    )}
                    {isCompleted && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-mono uppercase bg-slate-800/60 text-slate-400">
                        ✓ CONCLUDED
                      </span>
                    )}
                    {isNotSched && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-mono uppercase bg-slate-900 text-slate-500">
                        NOT SCHEDULED
                      </span>
                    )}
                  </div>

                  <div className="font-display font-black text-sm text-white uppercase tracking-tight mb-1 truncate">
                    {s.name}
                  </div>

                  <div className="text-xs font-mono text-slate-300 flex items-center justify-between">
                    <span>{s.dateStr}</span>
                    <span className="font-semibold text-white">{s.timeStr}</span>
                  </div>

                  {isUpcoming && s.startMs && (
                    <div className="mt-1.5 pt-1.5 border-t border-slate-800/60 text-[11px] font-mono text-cyan-400 flex items-center justify-between">
                      <span className="text-slate-400 text-[10px]">STARTS IN:</span>
                      <span className="font-bold">{formatCountdown(s.startMs)}</span>
                    </div>
                  )}
                  {isLive && (
                    <div className="mt-1.5 pt-1.5 border-t border-emerald-800/40 text-[11px] font-mono text-emerald-300 flex items-center justify-between">
                      <span className="text-emerald-400 text-[10px]">TRACK SESSION:</span>
                      <span className="font-bold">IN PROGRESS</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          )}
        </div>

        {!isLiveActive && !previewLiveConsole ? (
          <div className="w-full bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-5 sm:p-6 my-4 relative overflow-hidden text-left">
            <div className="flex flex-col gap-5">
              {/* Stitch Standby Info Strip */}
              <div className="bg-[#141923] border border-[#2E3746] rounded-[4px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded-[4px] bg-[#0C1017] border border-[#2E3746] text-[#94A3B8] font-telemetry text-[10px] font-bold uppercase">
                      No Active Session
                    </span>
                    <span className="px-2 py-0.5 rounded-[4px] bg-[#0C1017] border border-[#FFB800]/50 text-[#FFB800] font-telemetry text-[10px] font-bold uppercase">
                      Standby
                    </span>
                  </div>
                  <p className="font-body text-xs sm:text-sm text-[#94A3B8]">
                    <strong className="text-white">No live FIA session in progress.</strong>{' '}
                    Live timing and positional telemetry populate automatically when official SignalR frames begin streaming. Use <strong className="text-[#00F0FF]">Preview</strong> to inspect the command interface or switch to <strong className="text-white">Replay</strong> for completed races.
                  </p>
                </div>
                <span className="font-telemetry text-[11px] font-bold text-[#00F0FF] uppercase shrink-0 tabular-nums">
                  {nextUpcomingSession ? `NEXT: ${nextUpcomingSession.shortName || nextUpcomingSession.name}` : currentVenueName}
                </span>
              </div>

              {/* Venue Title & 4 Crisp Telemetry Spec Tiles */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#2E3746] pb-4">
                <div>
                  <span className="block font-telemetry text-[10px] font-bold uppercase tracking-wider text-[#00F0FF]">
                    Official Competitive Timetable
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-white uppercase mt-0.5">
                    {nextUpcomingSession ? `Next: ${nextUpcomingSession.name}` : `Upcoming: ${currentVenueName}`}
                  </h2>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-telemetry tabular-nums">
                  <div className="bg-[#141923] border border-[#2E3746] rounded-[4px] px-3 py-2">
                    <span className="block font-label text-[9px] text-[#94A3B8] uppercase">Venue</span>
                    <span className="text-xs font-bold text-white truncate block">{currentVenueName}</span>
                  </div>
                  <div className="bg-[#141923] border border-[#2E3746] rounded-[4px] px-3 py-2">
                    <span className="block font-label text-[9px] text-[#94A3B8] uppercase">Distance</span>
                    <span className="text-xs font-bold text-white">{totalLaps} LAPS</span>
                  </div>
                  <div className="bg-[#141923] border border-[#2E3746] rounded-[4px] px-3 py-2">
                    <span className="block font-label text-[9px] text-[#94A3B8] uppercase">Circuit</span>
                    <span className="text-xs font-bold text-[#00F0FF]">{currentTrackDef?.length_km || 4.309} KM</span>
                  </div>
                  <div className="bg-[#141923] border border-[#2E3746] rounded-[4px] px-3 py-2">
                    <span className="block font-label text-[9px] text-[#94A3B8] uppercase">Country</span>
                    <span className="text-xs font-bold text-white truncate block">{currentCountryName || 'FIA'}</span>
                  </div>
                </div>
              </div>

              {/* Stitch Segmented HUD Countdown Clock */}
              {countdownParts && (
                <div className="py-5 px-4 sm:px-6 my-4 rounded-xl bg-[#0a0e16]/80 border border-[#243048] relative">
                  <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-slate-400 font-bold mb-3 flex items-center justify-center gap-2">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    <span>SESSION GREEN FLAG COUNTDOWN</span>
                  </div>

                  <div className="flex items-center justify-center gap-1 xs:gap-2 sm:gap-3 md:gap-4 my-2 select-none">
                    <div className="flex flex-col items-center">
                      <div className="w-[52px] xs:w-16 sm:w-20 md:w-24 py-2 xs:py-3 sm:py-4 bg-[#131a26] border border-cyan-500/40 rounded-lg text-center shadow-[inset_0_0_16px_rgba(0,240,255,0.1)]">
                        <span className="font-mono text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black text-cyan-300 drop-shadow-[0_0_16px_rgba(0,240,255,0.6)]">
                          {String(countdownParts.days).padStart(2, '0')}
                        </span>
                      </div>
                      <span className="text-[9px] xs:text-[10px] sm:text-[11px] font-mono font-bold tracking-widest text-slate-400 mt-1.5 sm:mt-2 uppercase">DAYS</span>
                    </div>

                    <span className="font-mono text-xl xs:text-2xl sm:text-3xl md:text-4xl font-bold text-cyan-500/60 pb-3 sm:pb-5">:</span>

                    <div className="flex flex-col items-center">
                      <div className="w-[52px] xs:w-16 sm:w-20 md:w-24 py-2 xs:py-3 sm:py-4 bg-[#131a26] border border-cyan-500/40 rounded-lg text-center shadow-[inset_0_0_16px_rgba(0,240,255,0.1)]">
                        <span className="font-mono text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black text-cyan-300 drop-shadow-[0_0_16px_rgba(0,240,255,0.6)]">
                          {String(countdownParts.hours).padStart(2, '0')}
                        </span>
                      </div>
                      <span className="text-[9px] xs:text-[10px] sm:text-[11px] font-mono font-bold tracking-widest text-slate-400 mt-1.5 sm:mt-2 uppercase">HOURS</span>
                    </div>

                    <span className="font-mono text-xl xs:text-2xl sm:text-3xl md:text-4xl font-bold text-cyan-500/60 pb-3 sm:pb-5">:</span>

                    <div className="flex flex-col items-center">
                      <div className="w-[52px] xs:w-16 sm:w-20 md:w-24 py-2 xs:py-3 sm:py-4 bg-[#131a26] border border-cyan-500/40 rounded-lg text-center shadow-[inset_0_0_16px_rgba(0,240,255,0.1)]">
                        <span className="font-mono text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black text-cyan-300 drop-shadow-[0_0_16px_rgba(0,240,255,0.6)]">
                          {String(countdownParts.minutes).padStart(2, '0')}
                        </span>
                      </div>
                      <span className="text-[9px] xs:text-[10px] sm:text-[11px] font-mono font-bold tracking-widest text-slate-400 mt-1.5 sm:mt-2 uppercase">MINS</span>
                    </div>

                    <span className="font-mono text-xl xs:text-2xl sm:text-3xl md:text-4xl font-bold text-cyan-500/60 pb-3 sm:pb-5">:</span>

                    <div className="flex flex-col items-center">
                      <div className="w-[52px] xs:w-16 sm:w-20 md:w-24 py-2 xs:py-3 sm:py-4 bg-[#131a26] border border-cyan-500/40 rounded-lg text-center shadow-[inset_0_0_16px_rgba(0,240,255,0.1)]">
                        <span className="font-mono text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black text-cyan-300 drop-shadow-[0_0_16px_rgba(0,240,255,0.6)]">
                          {String(countdownParts.seconds).padStart(2, '0')}
                        </span>
                      </div>
                      <span className="text-[9px] xs:text-[10px] sm:text-[11px] font-mono font-bold tracking-widest text-slate-400 mt-1.5 sm:mt-2 uppercase">SECS</span>
                    </div>
                  </div>

                  {nextUpcomingSession && (
                    <div className="text-xs font-mono text-slate-300 mt-3 pt-3 border-t border-white/5 flex items-center justify-center gap-2 flex-wrap">
                      <span className="text-slate-400">Official FIA Scheduled Start:</span>
                      <span className="text-white font-bold bg-white/5 px-2.5 py-0.5 rounded border border-white/10">
                        {nextUpcomingSession.dateStr} at {nextUpcomingSession.timeStr} Local Time
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Stitch 4-Box Telemetry Intelligence Matrix */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 text-left">
                <div className="p-3 rounded-lg bg-[#131a26]/80 border border-white/5">
                  <div className="text-[10px] font-mono uppercase text-slate-400 font-bold">NEXT SESSION</div>
                  <div className="text-sm font-mono font-bold text-white mt-1 truncate">
                    {nextUpcomingSession?.name || 'TRACK ACTION'}
                  </div>
                  <div className="text-[10px] font-mono text-cyan-400 mt-0.5">Competitive Window</div>
                </div>

                <div className="p-3 rounded-lg bg-[#131a26]/80 border border-white/5">
                  <div className="text-[10px] font-mono uppercase text-slate-400 font-bold">START TIME</div>
                  <div className="text-sm font-mono font-bold text-white mt-1">
                    {nextUpcomingSession?.timeStr || 'TBA'}
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 mt-0.5">{nextUpcomingSession?.dateStr || 'Race Weekend'}</div>
                </div>

                <div className="p-3 rounded-lg bg-[#131a26]/80 border border-white/5">
                  <div className="text-[10px] font-mono uppercase text-slate-400 font-bold">TRACK GEOMETRY</div>
                  <div className="text-sm font-mono font-bold text-white mt-1">
                    {totalLaps} LAPS
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 mt-0.5">15 Apexes · DRS Straight</div>
                </div>

                <div className="p-3 rounded-lg bg-[#131a26]/80 border border-white/5">
                  <div className="text-[10px] font-mono uppercase text-slate-400 font-bold">PIT-WALL UPLINK</div>
                  <div className="text-sm font-mono font-bold text-amber-400 mt-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    STANDBY (READY)
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 mt-0.5">Signal Verified</div>
                </div>
              </div>

              {/* Policy Notice Box */}
              <div className="p-3.5 rounded-lg bg-[#131a26]/50 border border-white/5 text-xs text-slate-300 font-sans leading-relaxed text-left sm:text-center">
                <p>
                  🔒 <strong>Telemetry Protocol:</strong> Official F1 Timing Tower, S1/S2/S3 micro-sector splits, tyre compound stints, and dynamic circuit radar unlock on the calendar days of <strong>Qualifying, Sprint, and Grand Prix</strong> track sessions.
                </p>
              </div>

              {/* Interactive Tactical Trigger Buttons */}
              <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewLiveConsole(true)}
                  className="btn flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-xs font-mono font-bold text-black rounded-lg border border-cyan-400 bg-cyan-400 hover:bg-cyan-300 active:scale-[0.98] cursor-pointer transition shadow-[0_0_15px_rgba(0,240,255,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  title="Inspect track map and corner analysis in standby mode"
                >
                  <span>🗺️</span>
                  <span>PREVIEW VENUE &amp; TRACK MAP</span>
                </button>
                <button
                  type="button"
                  onClick={connectWebSocket}
                  className="btn flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-xs font-mono font-bold text-slate-200 hover:text-white rounded-lg border border-[#243048] bg-[#131a26] hover:bg-[#1b2436] hover:border-cyan-500/50 active:scale-[0.98] cursor-pointer transition shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  title="Test WebSocket uplink"
                >
                  <span>🔄</span>
                  <span>CHECK PIT-WALL UPLINK STATUS</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Phase 4 Live Race Control Header & Mode Switcher */}
            <LiveRaceControlHeader
              session={liveSessionState}
              mode={telemetryMode}
              onModeChange={setTelemetryMode}
              activeTab={activeLiveTab}
              onTabChange={handleLiveTabChange}
            />

            {!isLiveActive && previewLiveConsole && (
              <div className="flex items-center justify-between flex-wrap gap-2 px-4 py-2.5 mb-4 rounded-lg bg-cyan-950/40 border border-cyan-500/40 text-xs font-mono text-cyan-300">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                  <span><strong>CIRCUIT PREVIEW MODE:</strong> Standby map &amp; topology inspection active. Next session starts in <strong>{countdownToNext || '—'}</strong>.</span>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewLiveConsole(false)}
                  className="px-3.5 py-1.5 min-h-[36px] rounded bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold transition cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  ⏱️ SHOW SESSION COUNTDOWN
                </button>
              </div>
            )}
            {/* Live Race Status Bar */}
            <div 
              className="stat-grid" 
              style={{ 
                marginTop: '8px', 
                marginBottom: '20px', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                gap: '10px'
              }}
            >
              <div className="stat-box">
                <div className="k">Session Status</div>
                <div 
                  className="v" 
                  style={{ 
                    fontSize: '15px', 
                    color: isCompetitiveSessionLive ? 'var(--green)' : 'var(--paper)' 
                  }}
                >
                  {isCompetitiveSessionLive ? `● LIVE: ${activeLiveSession?.name || 'ON TRACK'}` : `STANDBY`}
                </div>
                <div className="footnote">
                  {currentVenueName}{currentCountryName ? ` (${currentCountryName})` : ''} · {totalLaps} Laps · {isCompetitiveSessionLive ? 'Pit-wall feed active' : 'Awaiting next session'}
                </div>
              </div>

              <div className="stat-box">
                <div className="k">Next Session Window</div>
                <div className="v" style={{ fontSize: '17px', color: 'var(--paper)' }}>
                  {isCompetitiveSessionLive 
                    ? 'ON TRACK' 
                    : countdownToNext 
                      ? countdownToNext 
                      : 'CONCLUDED'}
                </div>
                <div className="footnote">
                  {nextUpcomingSession ? `${nextUpcomingSession.shortName} · ${nextUpcomingSession.timeStr}` : 'All weekend sessions complete'}
                </div>
              </div>

              <div className="stat-box">
                <div className="k">Safety Flag</div>
                <div 
                  className="v" 
                  style={{ 
                    fontSize: '18px', 
                    color: !isCompetitiveSessionLive ? 'var(--dim)' : flagStatus === 'GREEN' ? 'var(--green)' : flagStatus === 'YELLOW' ? 'var(--amber)' : 'var(--red)',
                    fontWeight: 'bold' 
                  }}
                >
                  {isCompetitiveSessionLive ? flagStatus : 'STANDBY'}
                </div>
                <div className="footnote">{isCompetitiveSessionLive ? 'FIA Race Control track condition' : 'Awaiting race control track session'}</div>
              </div>

          <div className="stat-box">
            <div className="k">Telemetry Uplink</div>
            <div className="v" style={{ fontSize: '18px', color: 'var(--cyan)' }}>
              {isCompetitiveSessionLive ? '14ms HIGH PRECISION' : 'STANDBY (READY)'}
            </div>
            <div className="footnote">Signal: Official F1 SignalR pass-through</div>
          </div>

          <div className="stat-box">
            <div className="k">Track Environment</div>
            <div className="v" style={{ fontSize: '16px', color: 'var(--paper)' }}>
              {weatherData?.trackTemp 
                ? `${weatherData.trackTemp}°C / ${weatherData.airTemp || '—'}°C` 
                : '— / —'}
            </div>
            <div className="footnote">
              {weatherData 
                ? `Rain: ${weatherData.rainfall === '1' ? 'WET' : 'DRY'} · Wind: ${weatherData.windSpeed || '0'}km/h` 
                : 'Awaiting session weather telemetry'}
            </div>
          </div>
        </div>

        {/* Live Responsive Desktop Grid Layout — Clean Full-Width Display */}
        <div className="flex flex-col gap-4 w-full max-w-full overflow-hidden">
          
          {/* Live Track Radar Map */}
          <div className="w-full max-w-full overflow-hidden" style={{ padding: 0, border: 'none', background: 'transparent' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="footnote" style={{ color: 'var(--dim)', fontWeight: 'bold', fontSize: '11px', fontFamily: 'var(--font-mono)', letterSpacing: '0.04em' }}>
                  ACTIVE VENUE RADAR:
                </span>
                <span style={{
                  fontSize: '10px',
                  fontFamily: 'var(--font-mono)',
                  padding: '2px 8px',
                  borderRadius: '4px',
                  background: isOngoingRace ? 'rgba(239, 68, 68, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                  color: isOngoingRace ? '#ef4444' : '#10b981',
                  border: isOngoingRace ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid rgba(16, 185, 129, 0.3)',
                  fontWeight: 'bold',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px'
                }}>
                  <span style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: isOngoingRace ? '#ef4444' : '#10b981',
                    display: 'inline-block',
                    boxShadow: isOngoingRace ? '0 0 8px #ef4444' : '0 0 8px #10b981'
                  }} />
                  {isOngoingRace ? 'ONGOING GRAND PRIX' : 'UPCOMING GRAND PRIX'}
                </span>
              </div>
              <div
                style={{
                  background: 'var(--carbon-2)',
                  border: '1px solid var(--line)',
                  color: 'var(--paper)',
                  fontSize: '11px',
                  padding: '4px 10px',
                  borderRadius: '4px',
                  fontFamily: 'var(--font-mono)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <span>{currentCircuitInfo?.flag || '🇧🇷'}</span>
                <span style={{ fontWeight: 600 }}>{currentCircuitInfo?.country || currentCountryName || 'Brazil'}</span>
                <span style={{ color: 'var(--dim)' }}>—</span>
                <span>{currentVenueName}</span>
              </div>
            </div>
            <ChartDrawReveal revisionKey={selectedCircuit}>
              <CircuitMap
                circuitId={selectedCircuit}
                drivers={activeDriversList as any}
                showStats={false}
                showCorners={true}
                activeDriverCode={activeDriverCode || ''}
                onHoverDriver={setActiveDriverCode}
                onCornerSelect={(corner) => {
                  if (corner) {
                    const cornerKey = `t${corner.number}${corner.letter || ''}`.toLowerCase();
                    router.push(`/gallery?circuit=${selectedCircuit}&corner=${cornerKey}`);
                  }
                }}
              />
            </ChartDrawReveal>
          </div>

          {/* Phase 4 Live Race Intelligence Modules Viewport */}
          <div
            ref={liveModuleRef}
            id={`live-module-${activeLiveTab}`}
            className="w-full scroll-mt-24"
          >
          {activeLiveTab === 'multiview' && (
            <div className="flex flex-col gap-5 w-full">
              {/* Primary Dual View: Timing Tower & Realtime Telemetry HUD */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 w-full">
                <div className="xl:col-span-7">
                  <LiveTimingTower
                    drivers={activeDriversList}
                    selectedDriverNumber={selectedLiveDriverNumber}
                    onSelectDriver={setSelectedLiveDriverNumber}
                  />
                </div>
                <div className="xl:col-span-5">
                  <LiveCarTelemetry
                    drivers={activeDriversList}
                    selectedDriverNumber={selectedLiveDriverNumber}
                    onSelectDriver={setSelectedLiveDriverNumber}
                  />
                </div>
              </div>

              {/* Secondary Intelligence: Sector Splits */}
              <LiveLapSectorMonitor
                drivers={activeDriversList}
                selectedDriverNumber={selectedLiveDriverNumber}
                onSelectDriver={setSelectedLiveDriverNumber}
              />

              {/* Tertiary Intelligence: Tyre Strategy, Pit Wall & Race Control Stream */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 w-full">
                <div className="lg:col-span-6">
                  <LiveTyreStrategyMonitor
                    drivers={activeDriversList}
                    stints={liveSessionState.stints}
                    selectedDriverNumber={selectedLiveDriverNumber}
                    onSelectDriver={setSelectedLiveDriverNumber}
                  />
                </div>
                <div className="lg:col-span-3">
                  <LivePitWallMonitor
                    drivers={activeDriversList}
                    pitStops={liveSessionState.pitStops}
                  />
                </div>
                <div className="lg:col-span-3">
                  <LiveEventTimeline
                    events={liveSessionState.raceControl}
                  />
                </div>
              </div>
            </div>
          )}

          {activeLiveTab === 'timing' && (
            <div className="w-full">
              <LiveTimingTower
                drivers={activeDriversList}
                selectedDriverNumber={selectedLiveDriverNumber}
                onSelectDriver={setSelectedLiveDriverNumber}
              />
            </div>
          )}

          {activeLiveTab === 'strategy' && (
            <div className="w-full">
              <LiveTyreStrategyMonitor
                drivers={activeDriversList}
                stints={liveSessionState.stints}
                selectedDriverNumber={selectedLiveDriverNumber}
                onSelectDriver={setSelectedLiveDriverNumber}
              />
            </div>
          )}

          {activeLiveTab === 'telemetry' && (
            <div className="w-full">
              <LiveCarTelemetry
                drivers={activeDriversList}
                selectedDriverNumber={selectedLiveDriverNumber}
                onSelectDriver={setSelectedLiveDriverNumber}
              />
            </div>
          )}

          {activeLiveTab === 'pitwall' && (
            <div className="w-full">
              <LivePitWallMonitor
                drivers={activeDriversList}
                pitStops={liveSessionState.pitStops}
              />
            </div>
          )}

          {activeLiveTab === 'timeline' && (
            <div className="w-full">
              <LiveEventTimeline
                events={liveSessionState.raceControl}
              />
            </div>
          )}
          </div>

          {/* Mission Control // Race Director Live Feed */}
          <div className="panel w-full max-w-full overflow-hidden bg-slate-950/80 border border-slate-800 rounded-xl p-4 shadow-xl">
            <div className="flex items-center justify-between mb-3 border-b border-slate-800/80 pb-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <h3 className="font-display font-black text-sm text-white uppercase tracking-wider">
                  MISSION CONTROL // FIA RACE DIRECTOR &amp; PIT-WALL STATUS
                </h3>
              </div>
              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="text-slate-400">
                  {logs.length} EVENTS RECORDED
                </span>
                <button
                  type="button"
                  onClick={() => setLogs([`[${new Date().toTimeString().split(' ')[0]}] MISSION CONTROL: Console cleared.`])}
                  className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-mono transition cursor-pointer"
                >
                  CLEAR
                </button>
              </div>
            </div>

            <div 
              ref={logConsoleRef}
              className="font-mono text-xs text-slate-300 space-y-1.5 max-h-52 overflow-y-auto p-3 rounded-lg bg-slate-950/90 border border-slate-800/60 scroll-smooth shadow-inner"
            >
              {logs.map((log, idx) => {
                const isFIA = log.includes('FIA') || log.includes('TRACK STATUS');
                const isWarning = log.includes('⚠️') || log.includes('SAFETY CAR') || log.includes('YELLOW') || log.includes('RED FLAG');
                const isSystem = log.includes('SYSTEM') || log.includes('MISSION CONTROL') || log.includes('TELEMETRY');

                return (
                  <div 
                    key={idx}
                    className={`leading-relaxed px-2 py-1 rounded transition-colors ${
                      isWarning
                        ? 'text-amber-300 bg-amber-950/20 border-l-2 border-amber-500 font-semibold'
                        : isFIA
                          ? 'text-cyan-300 bg-cyan-950/20 border-l-2 border-cyan-500 font-semibold'
                          : isSystem
                            ? 'text-emerald-300 bg-emerald-950/10'
                            : 'text-slate-300 hover:bg-white/[0.02]'
                    }`}
                  >
                    {log}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </>
    )}
  </div>
</section>
  );
}
