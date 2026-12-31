
'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useSeason } from '../contexts/SeasonContext';
import { getJSON, API_BASE, getTeamColor, ALL_F1_SEASONS, fetchCircuitWeather, WeatherData } from '../utils/api';
import { getDriverMediaProfile } from '../lib/driverMediaService';
import { getTrackDefinition } from '../lib/tracksRegistry';
import { isRegisteredCircuit, mapLocalCalendarToRaces } from '../lib/seasonRollover';
import { getUserInterests, updateUserInterests, subscribePaddockStore, UserInterests } from '../lib/paddockStore';
import { Icon } from '../components/ui/Icon';
import { SkeletonHeroBanner, SkeletonStandingsTable } from '../components/ui/Skeleton';
import { GlideSegmented, OriginMenu, RollingCounter } from '../components/ui/Motion';
import { useToast } from '../components/ui/Toast';

interface SessionTime {
  date: string;
  time?: string;
}

interface CalendarRace {
  round: string;
  raceName: string;
  date: string;
  time?: string;
  FirstPractice?: SessionTime;
  SecondPractice?: SessionTime;
  ThirdPractice?: SessionTime;
  Qualifying?: SessionTime;
  Sprint?: SessionTime;
  SprintQualifying?: SessionTime;
  Circuit: {
    circuitId: string;
    circuitName: string;
    Location: {
      locality: string;
      country: string;
      lat?: string;
      long?: string;
    };
  };
}

interface DriverStanding {
  position: string;
  points: string;
  wins: string;
  Driver: {
    driverId: string;
    code?: string;
    givenName: string;
    familyName: string;
    permanentNumber?: string;
    nationality?: string;
  };
  Constructors: Array<{
    constructorId: string;
    name: string;
  }>;
}

interface ConstructorStanding {
  position: string;
  points: string;
  wins: string;
  Constructor: {
    constructorId: string;
    name: string;
  };
}

interface LastRaceResult {
  round: string;
  raceName: string;
  date: string;
  Circuit: { circuitId: string; circuitName: string };
  Results: Array<{
    position: string;
    Driver: { driverId: string; code?: string; givenName: string; familyName: string };
    Constructor: { constructorId: string; name: string };
    Time?: { time: string };
    FastestLap?: { lap: string; rank?: string; Time?: { time: string } };
  }>;
}

function buildSessions(race: CalendarRace | null) {
  if (!race) return [];
  const list: Array<{ name: string; dt: SessionTime; day: string }> = [];
  const fmtDay = (d: string) =>
    new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' }).toUpperCase();

  if (race.FirstPractice) list.push({ name: 'Practice 1', dt: race.FirstPractice, day: fmtDay(race.FirstPractice.date) });
  if (race.SprintQualifying) list.push({ name: 'Sprint Qualifying', dt: race.SprintQualifying, day: fmtDay(race.SprintQualifying.date) });
  if (race.SecondPractice) list.push({ name: 'Practice 2', dt: race.SecondPractice, day: fmtDay(race.SecondPractice.date) });
  if (race.Sprint) list.push({ name: 'Sprint', dt: race.Sprint, day: fmtDay(race.Sprint.date) });
  if (race.ThirdPractice) list.push({ name: 'Practice 3', dt: race.ThirdPractice, day: fmtDay(race.ThirdPractice.date) });
  if (race.Qualifying) list.push({ name: 'Qualifying', dt: race.Qualifying, day: fmtDay(race.Qualifying.date) });
  list.push({ name: 'Grand Prix Race', dt: { date: race.date, time: race.time }, day: fmtDay(race.date) });
  return list;
}

function RaceCentreContent() {
  const searchParams = useSearchParams();
  const { selectedSeason, setSelectedSeason, availableSeasons, hasRolledOver, previousSeason, activeSeason } = useSeason();
  const { showToast } = useToast();
  const urlSeason = searchParams.get('season');
  const appliedUrlSeasonRef = React.useRef<string | null>(null);

  useEffect(() => {
    if (
      urlSeason &&
      /^\d{4}$/.test(urlSeason) &&
      availableSeasons.includes(urlSeason) &&
      appliedUrlSeasonRef.current !== urlSeason
    ) {
      appliedUrlSeasonRef.current = urlSeason;
      if (selectedSeason !== urlSeason) {
        setSelectedSeason(urlSeason);
      }
    }
  }, [urlSeason, availableSeasons, selectedSeason, setSelectedSeason]);
  const [seasonMenuOpen, setSeasonMenuOpen] = useState(false);
  const [driverFilter, setDriverFilter] = useState<string>('all');
  const [driverMenuOpen, setDriverMenuOpen] = useState(false);
  const seasonMenuRef = React.useRef<HTMLDivElement>(null);
  const driverMenuRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onOutside(e: MouseEvent) {
      if (seasonMenuRef.current && !seasonMenuRef.current.contains(e.target as Node)) {
        setSeasonMenuOpen(false);
      }
      if (driverMenuRef.current && !driverMenuRef.current.contains(e.target as Node)) {
        setDriverMenuOpen(false);
      }
    }
    if (seasonMenuOpen || driverMenuOpen) document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, [seasonMenuOpen, driverMenuOpen]);

  useEffect(() => {
    setDriverFilter('all');
  }, [selectedSeason]);
  const [activeTab, setActiveTab] = useState<'drivers' | 'constructors'>('drivers');
  const [calendarFilter, setCalendarFilter] = useState<'all' | 'completed' | 'upcoming'>('all');

  const [races, setRaces] = useState<CalendarRace[]>([]);
  const [drivers, setDrivers] = useState<DriverStanding[]>([]);
  const [constructors, setConstructors] = useState<ConstructorStanding[]>([]);
  const [lastResult, setLastResult] = useState<LastRaceResult | null>(null);
  const [roundInfo, setRoundInfo] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [interests, setInterests] = useState<UserInterests>({ followedDrivers: [] });
  const [weather, setWeather] = useState<WeatherData | null>(null);

  useEffect(() => {
    setInterests(getUserInterests());
    return subscribePaddockStore(() => setInterests(getUserInterests()));
  }, []);

  useEffect(() => {
    let active = true;
    async function loadRaceCentre() {
      setLoading(true);
      setError('');
      try {
        const [calRes, dRes, cRes, lastRes] = await Promise.all([
          getJSON<{ MRData?: { RaceTable?: { Races?: CalendarRace[] } } }>(`${API_BASE}/${selectedSeason}.json`).catch(() => null),
          getJSON<{ MRData?: { StandingsTable?: { StandingsLists?: Array<{ round: string; DriverStandings: DriverStanding[] }> } } }>(`${API_BASE}/${selectedSeason}/driverStandings.json`).catch(() => null),
          getJSON<{ MRData?: { StandingsTable?: { StandingsLists?: Array<{ round: string; ConstructorStandings: ConstructorStanding[] }> } } }>(`${API_BASE}/${selectedSeason}/constructorStandings.json`).catch(() => null),
          getJSON<{ MRData?: { RaceTable?: { Races?: LastRaceResult[] } } }>(`${API_BASE}/${selectedSeason}/last/results.json`).catch(() => null),
        ]);

        if (!active) return;

        let raceList = calRes?.MRData?.RaceTable?.Races || [];
        if (raceList.length === 0) {
          try {
            const localRes = await fetch(`/data/circuits/${selectedSeason}/calendar.json`);
            if (localRes.ok) {
              raceList = mapLocalCalendarToRaces(await localRes.json()) as CalendarRace[];
            }
          } catch {
            // ignore
          }
        }
        setRaces(raceList);
        const dList = dRes?.MRData?.StandingsTable?.StandingsLists?.[0];
        const cList = cRes?.MRData?.StandingsTable?.StandingsLists?.[0];
        setRoundInfo(dList?.round ? `Round ${dList.round}` : '');
        setDrivers(dList?.DriverStandings || []);
        setConstructors(cList?.ConstructorStandings || []);
        setLastResult(lastRes?.MRData?.RaceTable?.Races?.[0] || null);

        if (!dList && !cList && raceList.length === 0) {
          setError(`No Race Centre records found for the ${selectedSeason} season.`);
        }
      } catch (e: unknown) {
        if (active) setError(e instanceof Error ? e.message : 'Unable to load Race Centre data.');
      } finally {
        if (active) setLoading(false);
      }
    }
    loadRaceCentre();
    return () => { active = false; };
  }, [selectedSeason]);

  const nowMs = Date.now();
  const nextRace = useMemo(() => {
    const future = races.filter((r) => new Date(`${r.date}T${r.time || '14:00:00Z'}`).getTime() > nowMs - 3 * 3600 * 1000);
    return future[0] || races[races.length - 1] || null;
  }, [races, nowMs]);

  useEffect(() => {
    const lat = nextRace?.Circuit?.Location?.lat;
    const lon = nextRace?.Circuit?.Location?.long;
    if (!lat || !lon) return;
    let active = true;
    fetchCircuitWeather(lat, lon)
      .then((w) => { if (active) setWeather(w); })
      .catch(() => { if (active) setWeather(null); });
    return () => { active = false; };
  }, [nextRace]);

  const weekendSessions = useMemo(() => buildSessions(nextRace), [nextRace]);
  const nextTrackLengthKm = useMemo(() => {
    if (!nextRace?.Circuit?.circuitId) return null;
    try {
      const def = getTrackDefinition(nextRace.Circuit.circuitId);
      return def?.id === nextRace.Circuit.circuitId ? def.length_km : null;
    } catch {
      return null;
    }
  }, [nextRace]);

  const filteredRaces = useMemo(() => {
    const list = races.filter((r) => {
      const done = new Date(`${r.date}T${r.time || '14:00:00Z'}`).getTime() < nowMs;
      if (calendarFilter === 'completed') return done;
      if (calendarFilter === 'upcoming') return !done;
      return true;
    });
    return list.slice(0, 6);
  }, [races, calendarFilter, nowMs]);

  const maxDriverPts = Math.max(...drivers.map((d) => parseFloat(d.points) || 0), 1);
  const maxConstructorPts = Math.max(...constructors.map((c) => parseFloat(c.points) || 0), 1);

  const toggleFollowDriver = (driverId: string, label?: string) => {
    const has = interests.followedDrivers.includes(driverId);
    const next = has
      ? interests.followedDrivers.filter((id) => id !== driverId)
      : [...interests.followedDrivers, driverId];
    updateUserInterests({
      followedDrivers: next,
      favouriteDriver: interests.favouriteDriver || driverId,
    });
    showToast({
      tone: has ? 'info' : 'success',
      title: has ? 'Driver Unfollowed' : 'Driver Followed',
      message: label || driverId,
    });
  };

  const circuitCardImages = [
    '/images/stitch/hero-spa.png',
    '/images/stitch/silverstone-circuit.png',
    '/images/stitch/monza-circuit.png',
  ];

  const podium = lastResult?.Results?.slice(0, 3) || [];
  const fastestLapEntry = lastResult?.Results?.find((r) => r.FastestLap?.rank === '1');

  return (
    <div className="flex flex-col gap-6 md:gap-8">
      {/* Sub-Navigation Pills (Preserves direct access to all Race Centre sub-routes) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <Link href="/standings" className="px-3 py-1.5 rounded-[4px] font-label text-xs font-semibold bg-[#FF1801] text-[#05070A]">
            Standings
          </Link>
          <Link href="/schedule" className="px-3 py-1.5 rounded-[4px] font-label text-xs font-semibold bg-[#0C1017] border border-[#2E3746] text-[#94A3B8] hover:text-white hover:border-[#00F0FF] transition-colors">
            Full Calendar
          </Link>
          <Link href="/drivers" className="px-3 py-1.5 rounded-[4px] font-label text-xs font-semibold bg-[#0C1017] border border-[#2E3746] text-[#94A3B8] hover:text-white hover:border-[#00F0FF] transition-colors">
            Drivers
          </Link>
          <Link href="/tracker" className="px-3 py-1.5 rounded-[4px] font-label text-xs font-semibold bg-[#0C1017] border border-[#2E3746] text-[#94A3B8] hover:text-white hover:border-[#00F0FF] transition-colors">
            Race Tracker
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="rcSeasonSelect" className="sr-only">Season</label>
          <select
            id="rcSeasonSelect"
            value={selectedSeason}
            onChange={(e) => setSelectedSeason(e.target.value)}
            className="h-9 px-3 bg-[#0C1017] border border-[#2E3746] rounded-[6px] font-telemetry text-xs font-semibold text-white focus:outline-none focus:border-[#00F0FF]"
          >
            {availableSeasons.map((y) => (
              <option key={y} value={y}>{y === activeSeason ? `${y} Season (Active)` : `${y} Season`}</option>
            ))}
          </select>
        </div>
      </div>

      {/* 1. FEATURED GRAND PRIX HERO */}
      {loading && races.length === 0 ? (
        <SkeletonHeroBanner variant="race-centre" />
      ) : (
        <section className="relative rounded-[6px] overflow-hidden border border-[#2E3746] bg-[#0C1017]">
          <div className="relative min-h-[260px] flex flex-col justify-between p-5 sm:p-6 md:p-8">
            <img
              src="/images/stitch/aerial-spa.png"
              alt="Formula 1 circuit overview"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#05070A] via-[#05070A]/85 to-[#05070A]/45" aria-hidden="true" />

            <div className="relative z-10 flex flex-wrap items-center gap-2">
              <span className="bg-[#FF1801] text-[#05070A] font-telemetry text-[11px] font-bold uppercase px-2.5 py-1 rounded-[4px] tabular-nums">
                {nextRace ? `ROUND ${nextRace.round}` : `SEASON ${selectedSeason}`}
              </span>
              {nextRace && (
                <span className="bg-[#05070A]/90 border border-[#2E3746] text-white font-telemetry text-[11px] font-semibold px-2.5 py-1 rounded-[4px] tabular-nums">
                  {new Date(`${nextRace.date}T00:00:00Z`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' }).toUpperCase()}
                </span>
              )}
              <span className="bg-[#05070A]/90 border border-[#2E3746] text-[#00F0FF] font-telemetry text-[11px] font-semibold px-2.5 py-1 rounded-[4px] uppercase">
                RACE CENTRE
              </span>
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pt-6">
              <div className="lg:col-span-8 space-y-2.5">
                <div className="flex items-center gap-1.5 text-[#94A3B8] text-xs font-body">
                  <Icon name="location_on" size={16} className="text-[#FF1801]" />
                  <span>
                    {nextRace
                      ? `${nextRace.Circuit.circuitName} · ${nextRace.Circuit.Location.locality}, ${nextRace.Circuit.Location.country}`
                      : 'Formula 1 World Championship'}
                  </span>
                </div>
                <h1 className="font-display text-[26px] sm:text-[32px] md:text-[36px] font-bold leading-tight text-white uppercase">
                  {nextRace ? `FORMULA 1 ${nextRace.raceName.toUpperCase()} ${selectedSeason}` : `${selectedSeason} CHAMPIONSHIP STANDINGS`}
                </h1>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/tracker"
                    className="inline-flex items-center gap-2 bg-[#00F0FF] text-[#05070A] font-label text-xs font-semibold px-4 py-2 rounded-[6px] min-h-[38px] hover:opacity-90 transition-opacity"
                  >
                    <Icon name="schedule" size={16} />
                    <span>View Race Results</span>
                  </Link>
                  {nextRace?.Circuit?.circuitId && (
                    <Link
                      href={`/gallery?circuit=${nextRace.Circuit.circuitId}`}
                      className="inline-flex items-center gap-2 bg-[#05070A]/80 border border-[#2E3746] text-white font-label text-xs font-semibold px-4 py-2 rounded-[6px] min-h-[38px] hover:border-[#00F0FF] transition-colors"
                    >
                      <span>Circuit Corners</span>
                    </Link>
                  )}
                </div>
              </div>

              <div className="lg:col-span-4 bg-[#05070A]/90 border border-[#2E3746] rounded-[6px] p-4 space-y-3">
                <div className="flex items-center justify-between text-[10px] font-telemetry font-bold uppercase tracking-wider border-b border-[#2E3746] pb-2">
                  <span className="text-[#94A3B8]">Weekend Overview</span>
                  <span className="text-[#00F0FF]">{nextRace?.Circuit.Location.country || selectedSeason}</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="bg-[#0C1017] border border-[#2E3746] rounded-[4px] p-2.5">
                    <span className="block text-[9px] font-label text-[#94A3B8] uppercase">Format</span>
                    <span className="font-telemetry font-bold text-[#00F0FF]">
                      {nextRace?.Sprint ? 'SPRINT' : 'STANDARD'}
                    </span>
                  </div>
                  <div className="bg-[#0C1017] border border-[#2E3746] rounded-[4px] p-2.5">
                    <span className="block text-[9px] font-label text-[#94A3B8] uppercase">{nextTrackLengthKm ? 'Track Length' : 'Rounds'}</span>
                    <span className="font-telemetry font-bold text-white tabular-nums">
                      {nextTrackLengthKm ? (
                        <RollingCounter value={Number(nextTrackLengthKm)} decimals={3} suffix=" KM" />
                      ) : (
                        <RollingCounter value={races.length || null} />
                      )}
                    </span>
                  </div>
                  <div className="bg-[#0C1017] border border-[#2E3746] rounded-[4px] p-2.5">
                    <span className="block text-[9px] font-label text-[#94A3B8] uppercase">{weather ? 'Air / Track' : 'Drivers Ranked'}</span>
                    <span className="font-telemetry font-bold text-white tabular-nums">
                      {weather ? (
                        <>
                          <RollingCounter value={weather.airTemp} suffix="°" /> / <RollingCounter value={weather.trackTemp} suffix="°" />
                        </>
                      ) : (
                        <RollingCounter value={drivers.length || null} />
                      )}
                    </span>
                  </div>
                  <div className="bg-[#0C1017] border border-[#2E3746] rounded-[4px] p-2.5">
                    <span className="block text-[9px] font-label text-[#94A3B8] uppercase">{weather ? 'Rain Prob' : 'Status'}</span>
                    <span className={`font-telemetry font-bold tabular-nums ${weather && weather.rainProbability > 40 ? 'text-[#FFB800]' : 'text-[#00FF9C]'}`}>
                      {weather ? <RollingCounter value={weather.rainProbability} suffix="%" /> : (roundInfo || 'SCHEDULED')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. WEEKEND SESSION SCHEDULE */}
      {weekendSessions.length > 0 && (
        <section className="bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Weekend Session Schedule — {nextRace?.raceName}
              </h2>
              <p className="font-body text-xs text-[#94A3B8]">
                Displayed in your local timezone. Sprint sessions appear automatically on Sprint weekends.
              </p>
            </div>
            <span className="font-telemetry text-[10px] font-bold uppercase px-2.5 py-1 rounded-[4px] bg-[#141923] border border-[#00F0FF]/40 text-[#00F0FF]">
              {nextRace?.Sprint ? 'SPRINT FORMAT' : 'STANDARD'} · {weekendSessions.length} SESSIONS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {weekendSessions.map((s) => {
              const ms = new Date(`${s.dt.date}T${s.dt.time || '14:00:00Z'}`).getTime();
              const isPast = ms < nowMs - 2 * 3600 * 1000;
              const isNow = ms <= nowMs && !isPast;
              const timeLabel = new Date(ms).toLocaleString('en-GB', {
                weekday: 'short',
                day: '2-digit',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit',
              }).toUpperCase();
              return (
                <div
                  key={s.name}
                  className={`rounded-[4px] border p-3.5 ${isNow
                    ? 'bg-[#141923] border-[#00F0FF]'
                    : 'bg-[#141923]/60 border-[#2E3746]'
                    }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-telemetry font-semibold text-[#94A3B8] mb-1.5">
                    <span>{s.day}</span>
                    {isNow && <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse" />}
                  </div>
                  <h3 className="font-display text-sm font-bold text-white">{s.name}</h3>
                  <p className="font-telemetry text-xs text-white/90 mt-1 tabular-nums">{timeLabel}</p>
                  <span className={`inline-block mt-2 font-telemetry text-[10px] font-bold uppercase ${isNow ? 'text-[#00F0FF]' : isPast ? 'text-[#00FF9C]' : 'text-[#94A3B8]'
                    }`}>
                    {isNow ? 'IN PROGRESS' : isPast ? 'COMPLETED' : 'UPCOMING'}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. FULL CHAMPIONSHIP STANDINGS */}
      <section className="relative bg-[#0C1017] border border-[#2E3746] rounded-[6px]">
        <div className="p-4 sm:p-5 border-b border-[#2E3746] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-white">Championship Standings</h2>
            <p className="font-body text-xs text-[#94A3B8]">
              {selectedSeason} FIA World Championship{roundInfo ? ` · ${roundInfo}` : ''}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative" ref={seasonMenuRef}>
              <button
                type="button"
                onClick={() => setSeasonMenuOpen((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={seasonMenuOpen}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] bg-[#141923] border border-[#2E3746] hover:border-[#00F0FF] font-telemetry text-xs font-semibold text-white cursor-pointer pk-press-squash transition-colors"
              >
                <span>{selectedSeason}</span>
                <Icon name="expand_more" size={16} />
              </button>
              <OriginMenu
                open={seasonMenuOpen}
                origin="top left"
                align="left"
                onClose={() => setSeasonMenuOpen(false)}
                className="w-44 max-h-72 overflow-y-auto overscroll-contain bg-[#0C1017] border border-[#2E3746] rounded-[6px] shadow-2xl p-1.5 block space-y-0.5"
              >
                {availableSeasons.map((y) => (
                  <button
                    key={y}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setSelectedSeason(y);
                      setSeasonMenuOpen(false);
                      showToast({ tone: 'info', title: `Season ${y}`, message: 'Standings & schedule updated.' });
                    }}
                    className={`block w-full shrink-0 min-h-[36px] leading-snug text-left whitespace-nowrap px-3 py-2 rounded-[4px] font-telemetry text-xs font-semibold tabular-nums cursor-pointer transition-colors ${selectedSeason === y ? 'bg-[#141923] text-[#00F0FF]' : 'text-[#94A3B8] hover:text-white hover:bg-[#141923]'
                      }`}
                  >
                    {y === activeSeason ? `${y} (Active)` : y}
                  </button>
                ))}
              </OriginMenu>
            </div>
            {activeTab === 'drivers' && drivers.length > 0 && (
              <div className="relative" ref={driverMenuRef}>
                <button
                  type="button"
                  onClick={() => setDriverMenuOpen((v) => !v)}
                  aria-haspopup="menu"
                  aria-expanded={driverMenuOpen}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] bg-[#141923] border border-[#2E3746] hover:border-[#00F0FF] font-telemetry text-xs font-semibold text-white cursor-pointer pk-press-squash transition-colors"
                >
                  <span>
                    {driverFilter === 'all'
                      ? 'All Drivers'
                      : drivers.find((x) => x.Driver.driverId === driverFilter)?.Driver.code || 'Driver'}
                  </span>
                  <Icon name="expand_more" size={16} />
                </button>
                <OriginMenu
                  open={driverMenuOpen}
                  origin="top left"
                  align="left"
                  onClose={() => setDriverMenuOpen(false)}
                  className="w-56 max-h-72 overflow-y-auto overscroll-contain bg-[#0C1017] border border-[#2E3746] rounded-[6px] shadow-2xl p-1.5 block space-y-0.5"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setDriverFilter('all');
                      setDriverMenuOpen(false);
                    }}
                    className={`block w-full shrink-0 min-h-[36px] leading-snug text-left whitespace-nowrap px-3 py-2 rounded-[4px] font-telemetry text-xs font-semibold cursor-pointer transition-colors ${
                      driverFilter === 'all' ? 'bg-[#141923] text-[#00F0FF]' : 'text-[#94A3B8] hover:text-white hover:bg-[#141923]'
                    }`}
                  >
                    All Drivers ({drivers.length})
                  </button>
                  {drivers.map((item) => (
                    <button
                      key={item.Driver.driverId}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setDriverFilter(item.Driver.driverId);
                        setDriverMenuOpen(false);
                      }}
                      className={`block w-full shrink-0 min-h-[36px] leading-snug text-left whitespace-nowrap px-3 py-2 rounded-[4px] font-telemetry text-xs font-semibold tabular-nums cursor-pointer transition-colors ${
                        driverFilter === item.Driver.driverId ? 'bg-[#141923] text-[#00F0FF]' : 'text-[#94A3B8] hover:text-white hover:bg-[#141923]'
                      }`}
                    >
                      P{item.position} · {item.Driver.code || item.Driver.familyName} ({item.points} pts)
                    </button>
                  ))}
                </OriginMenu>
              </div>
            )}
            <GlideSegmented
              ariaLabel="Standings Type"
              value={activeTab}
              onChange={(next) => setActiveTab(next)}
              options={[
                { id: 'drivers', label: `Drivers (${drivers.length})` },
                { id: 'constructors', label: `Constructors (${constructors.length})` },
              ]}
            />
          </div>
        </div>

        {loading && drivers.length === 0 && constructors.length === 0 ? (
          <SkeletonStandingsTable rows={10} showAvatar showProgressBar />
        ) : error ? (
          <div className="py-12 text-center text-xs text-red-400 px-4">{error}</div>
        ) : activeTab === 'drivers' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-[#2E3746] bg-[#141923]/60 font-label text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                  <th className="py-2.5 px-4 w-14">Pos</th>
                  <th className="py-2.5 px-2">Driver</th>
                  <th className="py-2.5 px-2">Constructor</th>
                  <th className="py-2.5 px-2 text-center">Wins</th>
                  <th className="py-2.5 px-2 w-44">Progress</th>
                  <th className="py-2.5 px-4 text-right">Pts</th>
                  <th className="py-2.5 px-3 text-right w-14">Pin</th>
                </tr>
              </thead>
              <tbody>
                {(driverFilter === 'all' ? drivers : drivers.filter((x) => x.Driver.driverId === driverFilter)).map((d, rowIdx) => {
                  const pts = parseFloat(d.points) || 0;
                  const pct = Math.min(100, (pts / maxDriverPts) * 100);
                  const teamId = d.Constructors?.[0]?.constructorId || '';
                  const teamColor = getTeamColor(teamId);
                  const media = getDriverMediaProfile(d.Driver.driverId, selectedSeason, d.Constructors?.[0] || null);
                  const followed = interests.followedDrivers.includes(d.Driver.driverId);
                  return (
                    <tr
                      key={`${selectedSeason}_${d.Driver.driverId}`}
                      style={{ '--pk-row-idx': Math.min(rowIdx, 14) } as React.CSSProperties}
                      className="pk-row-enter border-b last:border-b-0 border-[#2E3746]/60 hover:bg-[#141923]/50 transition-colors"
                    >
                      <td className="py-3 px-4 font-telemetry text-sm font-bold text-[#94A3B8] tabular-nums pk-pos-badge">
                        {String(d.position).padStart(2, '0')}
                      </td>
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-[4px] bg-[#141923] border border-[#2E3746] overflow-hidden shrink-0 flex items-center justify-center">
                            {media?.headshotUrl ? (
                              <img src={media.headshotUrl} alt={d.Driver.familyName} className="w-full h-full object-cover object-top" />
                            ) : (
                              <span className="font-telemetry text-[10px] font-bold text-[#94A3B8]">
                                {d.Driver.code || d.Driver.familyName.slice(0, 3).toUpperCase()}
                              </span>
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-body text-sm font-semibold text-white">
                                {d.Driver.givenName} {d.Driver.familyName}
                              </span>
                              {d.Driver.code && (
                                <span className="font-telemetry text-[10px] font-semibold text-[#94A3B8]">
                                  {d.Driver.code}
                                </span>
                              )}
                            </div>
                            <span className="font-telemetry text-[10px] text-[#94A3B8] tabular-nums">
                              #{d.Driver.permanentNumber || '—'} · {d.Driver.nationality || ''}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-2">
                        <span className="inline-flex items-center gap-1.5 text-xs text-white/90">
                          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: teamColor }} />
                          {d.Constructors?.[0]?.name || '—'}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-center font-telemetry text-xs font-bold text-[#00FF9C] tabular-nums">
                        <RollingCounter value={Number(d.wins)} fallback={d.wins} />
                      </td>
                      <td className="py-3 px-2">
                        <div className="h-1.5 w-full bg-[#141923] rounded-full overflow-hidden">
                          <div className="h-full rounded-full pk-progress-bar" style={{ width: `${pct}%`, backgroundColor: teamColor }} />
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right font-telemetry text-base font-bold text-white tabular-nums">
                        <RollingCounter value={pts} decimals={Number.isInteger(pts) ? 0 : 1} fallback={d.points} />
                      </td>
                      <td className="py-3 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => toggleFollowDriver(d.Driver.driverId, `${d.Driver.givenName} ${d.Driver.familyName}`)}
                          title={followed ? 'Unfollow driver' : 'Follow driver'}
                          className={`p-1.5 rounded-[4px] border transition-colors cursor-pointer pk-press-squash ${followed
                            ? 'bg-[#141923] border-[#00F0FF]/60 text-[#00F0FF]'
                            : 'bg-transparent border-transparent text-[#94A3B8] hover:text-white'
                            }`}
                        >
                          <Icon name="bookmark" size={16} filled={followed} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[520px]">
              <thead>
                <tr className="border-b border-[#2E3746] bg-[#141923]/60 font-label text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                  <th className="py-2.5 px-4 w-14">Pos</th>
                  <th className="py-2.5 px-2">Constructor</th>
                  <th className="py-2.5 px-2 text-center">Wins</th>
                  <th className="py-2.5 px-2 w-56">Gap Bar</th>
                  <th className="py-2.5 px-4 text-right">Pts</th>
                </tr>
              </thead>
              <tbody>
                {constructors.map((c, rowIdx) => {
                  const pts = parseFloat(c.points) || 0;
                  const pct = Math.min(100, (pts / maxConstructorPts) * 100);
                  const teamColor = getTeamColor(c.Constructor.constructorId);
                  return (
                    <tr
                      key={`${selectedSeason}_${c.Constructor.constructorId}`}
                      style={{ '--pk-row-idx': Math.min(rowIdx, 12) } as React.CSSProperties}
                      className="pk-row-enter border-b last:border-b-0 border-[#2E3746]/60 hover:bg-[#141923]/50 transition-colors"
                    >
                      <td className="py-3.5 px-4 font-telemetry text-sm font-bold text-[#94A3B8] tabular-nums pk-pos-badge">
                        {String(c.position).padStart(2, '0')}
                      </td>
                      <td className="py-3.5 px-2">
                        <span className="inline-flex items-center gap-2 font-body text-sm font-semibold text-white">
                          <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: teamColor }} />
                          {c.Constructor.name}
                        </span>
                      </td>
                      <td className="py-3.5 px-2 text-center font-telemetry text-xs font-bold text-[#00FF9C] tabular-nums">
                        <RollingCounter value={Number(c.wins)} fallback={c.wins} />
                      </td>
                      <td className="py-3.5 px-2">
                        <div className="h-2 w-full bg-[#141923] rounded-full overflow-hidden">
                          <div className="h-full rounded-full pk-progress-bar" style={{ width: `${pct}%`, backgroundColor: teamColor }} />
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-right font-telemetry text-base font-bold text-white tabular-nums">
                        <RollingCounter value={pts} decimals={Number.isInteger(pts) ? 0 : 1} fallback={c.points} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* 4. LATEST RESULT PODIUM + SEASON CALENDAR PREVIEW */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Latest Result Podium */}
        <div className="lg:col-span-5 bg-[#0C1017] border border-[#2E3746] rounded-[6px] overflow-hidden flex flex-col">
          <div className="relative h-28 bg-[#141923]">
            <img src="/images/stitch/f1-podium.png" alt="Grand Prix podium" className="w-full h-full object-cover opacity-55" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C1017] via-[#0C1017]/50 to-transparent" aria-hidden="true" />
            <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
              <div>
                <span className="font-telemetry text-[10px] font-bold text-[#00F0FF] uppercase tracking-wider">
                  {lastResult ? `ROUND ${lastResult.round} · ${lastResult.date}` : 'LATEST RESULT'}
                </span>
                <h3 className="font-display text-lg font-bold text-white">
                  {lastResult?.raceName || 'No completed race yet'}
                </h3>
              </div>
              <Link href="/tracker" className="font-telemetry text-[10px] font-bold text-[#00F0FF] hover:underline uppercase">
                Full Results →
              </Link>
            </div>
          </div>

          <div className="p-4 flex-1 flex flex-col justify-between gap-4">
            {podium.length === 3 ? (
              <div className="grid grid-cols-3 gap-2.5 items-end">
                {[podium[1], podium[0], podium[2]].map((r) => {
                  const isWin = r.position === '1';
                  return (
                    <div
                      key={r.Driver.driverId}
                      className={`rounded-[6px] border p-3 text-center ${isWin ? 'bg-[#141923] border-[#FFB800]/70 pb-4' : 'bg-[#141923]/50 border-[#2E3746]'
                        }`}
                    >
                      <span className={`block font-telemetry text-[10px] font-bold uppercase ${isWin ? 'text-[#FFB800]' : 'text-[#94A3B8]'}`}>
                        {isWin ? 'P1 · WIN' : `P${r.position}`}
                      </span>
                      <span className="block font-display text-sm font-bold text-white mt-1 truncate">
                        {r.Driver.givenName[0]}. {r.Driver.familyName}
                      </span>
                      <span className="block font-body text-[10px] text-[#00FF9C] mt-0.5 truncate">
                        {r.Constructor.name}
                      </span>
                      <span className="block font-telemetry text-[10px] text-[#94A3B8] mt-1 tabular-nums">
                        {r.Time?.time || '—'}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-[#94A3B8] py-6 text-center">Official podium data publishes once a Grand Prix completes.</p>
            )}

            {fastestLapEntry?.FastestLap?.Time?.time && (
              <div className="flex items-center justify-between text-[11px] font-telemetry border-t border-[#2E3746] pt-2.5">
                <span className="text-[#C840FF] font-bold">
                  FASTEST LAP: {fastestLapEntry.Driver.code || fastestLapEntry.Driver.familyName.toUpperCase()} · {fastestLapEntry.FastestLap.Time.time}
                </span>
                <span className="text-[#94A3B8] tabular-nums">
                  {lastResult?.Circuit.circuitName}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Season Calendar Preview */}
        <div className="lg:col-span-7 bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-bold text-white">{selectedSeason} Formula 1 Season Calendar</h3>
              <p className="font-body text-xs text-[#94A3B8]">Snapshot of rounds across the championship</p>
            </div>
            <GlideSegmented
              ariaLabel="Calendar Filter"
              value={calendarFilter}
              onChange={(next) => setCalendarFilter(next)}
              options={[
                { id: 'all', label: 'All' },
                { id: 'completed', label: 'Completed' },
                { id: 'upcoming', label: 'Upcoming' },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {filteredRaces.map((r) => {
              const isDone = new Date(`${r.date}T${r.time || '14:00:00Z'}`).getTime() < nowMs;
              const isNext = nextRace?.round === r.round;
              const circuitKnown = isRegisteredCircuit(r.Circuit.circuitId);
              return (
                <Link
                  key={r.round}
                  href={circuitKnown ? `/gallery?circuit=${r.Circuit.circuitId}` : '/schedule'}
                  className={`rounded-[6px] border p-3.5 transition-colors flex flex-col gap-1.5 ${isNext
                    ? 'bg-[#141923] border-[#FF1801]'
                    : 'bg-[#141923]/50 border-[#2E3746] hover:border-[#00F0FF]'
                    }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-telemetry font-bold">
                    <span className={isNext ? 'text-[#FF1801]' : 'text-[#94A3B8]'}>
                      R{r.round}{isNext ? ' · NEXT' : ''}
                    </span>
                    <span className={!circuitKnown ? 'text-[#FFB800]' : isDone ? 'text-[#00FF9C]' : r.Sprint ? 'text-[#00F0FF]' : 'text-[#94A3B8]'}>
                      {!circuitKnown ? 'NEW CIRCUIT' : isDone ? 'COMPLETED' : r.Sprint ? 'SPRINT' : 'UPCOMING'}
                    </span>
                  </div>
                  <span className="font-display text-sm font-bold text-white truncate">{r.raceName}</span>
                  <span className="font-body text-[11px] text-[#94A3B8] truncate">
                    {r.Circuit.Location.country} · {r.date}
                  </span>
                </Link>
              );
            })}
          </div>
          <div className="flex justify-end">
            <Link href="/schedule" className="font-label text-xs font-semibold text-[#00F0FF] hover:underline">
              Open Complete {races.length}-Round Calendar →
            </Link>
          </div>
        </div>
      </div>

      {/* 5. CIRCUIT EXPLORER PREVIEW */}
      {hasRolledOver && selectedSeason === activeSeason && drivers.length === 0 && (
        <div className="bg-[#0C1017] border border-[#00F0FF]/40 rounded-[6px] p-4 flex flex-wrap items-center justify-between gap-3">
          <p className="font-body text-xs text-[#94A3B8]">
            The {selectedSeason} season has rolled over automatically (7+ days after the {previousSeason} finale). Standings populate once Round 1 finishes.
          </p>
          <button
            type="button"
            onClick={() => setSelectedSeason(previousSeason)}
            className="px-3.5 py-2 rounded-[6px] bg-[#00F0FF] text-[#05070A] font-label text-xs font-semibold cursor-pointer shrink-0"
          >
            View {previousSeason} Final Standings
          </button>
        </div>
      )}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-white">Circuit Explorer Preview</h2>
            <p className="font-body text-xs text-[#94A3B8]">Full 386-corner gallery across 24 modern venues lives in Explore.</p>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 bg-[#00F0FF] text-[#05070A] font-label text-xs font-semibold px-4 py-2 rounded-[6px] hover:opacity-90 transition-opacity"
          >
            <span>Explore All Circuits</span>
            <Icon name="arrow_forward" size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { id: 'spa', name: 'Spa-Francorchamps', meta: 'BELGIUM · 7.004 KM · 19 CORNERS', img: circuitCardImages[0] },
            { id: 'silverstone', name: 'Silverstone Circuit', meta: 'UNITED KINGDOM · 5.891 KM · 18 CORNERS', img: circuitCardImages[1] },
            { id: 'monza', name: 'Autodromo Nazionale Monza', meta: 'ITALY · 5.793 KM · 11 CORNERS', img: circuitCardImages[2] },
          ].map((c) => (
            <Link
              key={c.id}
              href={`/gallery?circuit=${c.id}`}
              className="bg-[#0C1017] border border-[#2E3746] hover:border-[#00F0FF] rounded-[6px] overflow-hidden transition-colors group"
            >
              <div className="h-36 bg-[#141923] overflow-hidden">
                <img src={c.img} alt={c.name} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300" />
              </div>
              <div className="p-4">
                <span className="block font-telemetry text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                  {c.meta}
                </span>
                <span className="block font-display text-base font-bold text-white mt-0.5 group-hover:text-[#00F0FF] transition-colors">
                  {c.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function RaceCentrePage() {
  return (
    <Suspense fallback={<SkeletonStandingsTable rows={10} showAvatar showProgressBar />}>
      <RaceCentreContent />
    </Suspense>
  );
}
