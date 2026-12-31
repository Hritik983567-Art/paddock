'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { useSeason } from './contexts/SeasonContext';
import { getJSON, API_BASE, getTeamColor, fetchF1News, fetchCircuitWeather, NewsItem, WeatherData } from './utils/api';
import { getUserInterests, subscribePaddockStore, recordActivity, UserInterests } from './lib/paddockStore';
import { getTrackDefinition } from './lib/tracksRegistry';
import { isRegisteredCircuit, mapLocalCalendarToRaces } from './lib/seasonRollover';
import { Icon } from './components/ui/Icon';
import { Skeleton, SkeletonHeroBanner, SkeletonStandingsTable, SkeletonNewsShowcase } from './components/ui/Skeleton';
import { InteractiveCard, MagneticLink, ParallaxMedia, RollingCounter } from './components/ui/Motion';

interface SessionTime {
  date: string;
  time?: string;
}

interface Race {
  raceName: string;
  round: string;
  date: string;
  time?: string;
  FirstPractice?: SessionTime;
  SecondPractice?: SessionTime;
  ThirdPractice?: SessionTime;
  Qualifying?: SessionTime;
  Sprint?: SessionTime;
  SprintQualifying?: SessionTime;
  Circuit: {
    circuitId?: string;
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

function getNextSessionInfo(race: Race | null): { label: string; timeStr: string; status: string } | null {
  if (!race) return null;
  const now = Date.now();
  const candidates: Array<{ label: string; dt: SessionTime | undefined }> = [
    { label: `Practice 1 (FP1) — ${race.raceName}`, dt: race.FirstPractice },
    { label: `Sprint Qualifying — ${race.raceName}`, dt: race.SprintQualifying },
    { label: `Practice 2 (FP2) — ${race.raceName}`, dt: race.SecondPractice },
    { label: `Sprint — ${race.raceName}`, dt: race.Sprint },
    { label: `Practice 3 (FP3) — ${race.raceName}`, dt: race.ThirdPractice },
    { label: `Qualifying — ${race.raceName}`, dt: race.Qualifying },
    { label: `Grand Prix Race — ${race.raceName}`, dt: { date: race.date, time: race.time } },
  ];

  for (const c of candidates) {
    if (!c.dt?.date) continue;
    const ms = new Date(`${c.dt.date}T${c.dt.time || '14:00:00Z'}`).getTime();
    if (ms > now - 2 * 3600 * 1000) {
      const d = new Date(ms);
      const timeStr = d.toLocaleString('en-GB', {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
        timeZoneName: 'short',
      });
      const isLive = ms <= now && ms > now - 2 * 3600 * 1000;
      return {
        label: c.label,
        timeStr: timeStr.toUpperCase(),
        status: isLive ? 'SESSION WINDOW' : 'SCHEDULED',
      };
    }
  }

  return {
    label: `Completed — ${race.raceName}`,
    timeStr: new Date(`${race.date}T${race.time || '14:00:00Z'}`).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).toUpperCase(),
    status: 'COMPLETED',
  };
}

function formatDateRange(race: Race): string {
  const end = new Date(`${race.date}T00:00:00Z`);
  const start = new Date(end);
  start.setUTCDate(end.getUTCDate() - 2);
  const sDay = String(start.getUTCDate()).padStart(2, '0');
  const eDay = String(end.getUTCDate()).padStart(2, '0');
  const mon = end.toLocaleString('en-GB', { month: 'short', timeZone: 'UTC' }).toUpperCase();
  const yr = end.getUTCFullYear();
  return `${sDay} – ${eDay} ${mon} ${yr}`;
}

export default function HomePage() {
  const { selectedSeason, hasRolledOver, previousSeason, activeSeason, newCircuits, seasonReady } = useSeason();

  const [featuredRace, setFeaturedRace] = useState<Race | null>(null);
  const [totalRaces, setTotalRaces] = useState<number>(0);
  const [calendarLoading, setCalendarLoading] = useState(true);
  const [calendarError, setCalendarError] = useState('');
  const [standingsRound, setStandingsRound] = useState<string>('');
  const [countdown, setCountdown] = useState<{ days: string; hrs: string; min: string; sec: string; live: boolean; done: boolean }>({
    days: '--',
    hrs: '--',
    min: '--',
    sec: '--',
    live: false,
    done: false,
  });

  const [drivers, setDrivers] = useState<DriverStanding[]>([]);
  const [constructors, setConstructors] = useState<ConstructorStanding[]>([]);
  const [standingsLoading, setStandingsLoading] = useState(true);
  const [standingsError, setStandingsError] = useState('');

  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [newsLoading, setNewsLoading] = useState(true);
  const [newsError, setNewsError] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);

  const [interests, setInterests] = useState<UserInterests>({ followedDrivers: [] });

  useEffect(() => {
    setInterests(getUserInterests());
    return subscribePaddockStore(() => setInterests(getUserInterests()));
  }, []);

  // Load real-time active season calendar (locked to current/rolled-over season, never altered by Race Centre filter)
  const loadCalendar = useCallback(async () => {
    if (!seasonReady) return;
    setCalendarLoading(true);
    setCalendarError('');
    const applyRaces = (races: Race[]) => {
      setTotalRaces(races.length);
      const now = Date.now();
      const upcoming = races.filter((r) => new Date(`${r.date}T${r.time || '14:00:00Z'}`).getTime() > now - 3 * 3600 * 1000);
      if (upcoming.length > 0) {
        setFeaturedRace(upcoming[0]);
      } else if (races.length > 0) {
        setFeaturedRace(races[races.length - 1]);
      } else {
        setFeaturedRace(null);
      }
    };
    try {
      let races: Race[] = [];
      try {
        const res = await getJSON<{ MRData?: { RaceTable?: { Races?: Race[] } } }>(
          `${API_BASE}/${activeSeason}.json`
        );
        races = res?.MRData?.RaceTable?.Races || [];
      } catch {
        // fall through to local official calendar
      }
      if (races.length === 0) {
        const localRes = await fetch(`/data/circuits/${activeSeason}/calendar.json`);
        if (localRes.ok) {
          races = mapLocalCalendarToRaces(await localRes.json()) as Race[];
        }
      }
      if (races.length > 0) {
        applyRaces(races);
      } else {
        setFeaturedRace(null);
        setTotalRaces(0);
        setCalendarError(`No calendar published for the ${activeSeason} season.`);
      }
    } catch (e: unknown) {
      setFeaturedRace(null);
      setCalendarError(e instanceof Error ? e.message : 'Unable to reach FIA calendar feed.');
    } finally {
      setCalendarLoading(false);
    }
  }, [activeSeason, seasonReady]);

  useEffect(() => {
    loadCalendar();
  }, [loadCalendar]);

  // Live countdown ticker
  useEffect(() => {
    if (!featuredRace) return;
    const raceMs = new Date(`${featuredRace.date}T${featuredRace.time || '14:00:00Z'}`).getTime();

    const tick = () => {
      const diff = raceMs - Date.now();
      if (diff <= 0) {
        const isLiveWindow = diff > -3 * 3600 * 1000;
        setCountdown({ days: '00', hrs: '00', min: '00', sec: '00', live: isLiveWindow, done: !isLiveWindow });
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setCountdown({
        days: String(d).padStart(2, '0'),
        hrs: String(h).padStart(2, '0'),
        min: String(m).padStart(2, '0'),
        sec: String(s).padStart(2, '0'),
        live: false,
        done: false,
      });
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [featuredRace]);

  // Load real championship standings
  const loadStandings = useCallback(async () => {
    setStandingsLoading(true);
    setStandingsError('');
    try {
      const [dRes, cRes] = await Promise.all([
        getJSON<{ MRData?: { StandingsTable?: { StandingsLists?: Array<{ round: string; DriverStandings: DriverStanding[] }> } } }>(
          `${API_BASE}/${selectedSeason}/driverStandings.json`
        ),
        getJSON<{ MRData?: { StandingsTable?: { StandingsLists?: Array<{ round: string; ConstructorStandings: ConstructorStanding[] }> } } }>(
          `${API_BASE}/${selectedSeason}/constructorStandings.json`
        ),
      ]);
      const dList = dRes?.MRData?.StandingsTable?.StandingsLists?.[0];
      const cList = cRes?.MRData?.StandingsTable?.StandingsLists?.[0];
      setStandingsRound(dList?.round || cList?.round || '');
      setDrivers(dList?.DriverStandings || []);
      setConstructors(cList?.ConstructorStandings || []);
    } catch (e: unknown) {
      setStandingsError(e instanceof Error ? e.message : 'Unable to fetch championship standings.');
    } finally {
      setStandingsLoading(false);
    }
  }, [selectedSeason]);

  useEffect(() => {
    loadStandings();
  }, [loadStandings]);

  // Load real F1 news feed
  const loadNews = useCallback(async (forceRefresh = false) => {
    setNewsLoading(true);
    setNewsError('');
    try {
      const items = await fetchF1News(forceRefresh);
      setNewsItems(items.slice(0, 3));
    } catch (e: unknown) {
      setNewsItems([]);
      setNewsError(e instanceof Error ? e.message : 'News feed is currently unavailable.');
    } finally {
      setNewsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNews(false);
  }, [loadNews]);

  // Load real circuit weather via /api/weather
  useEffect(() => {
    const lat = featuredRace?.Circuit?.Location?.lat;
    const lon = featuredRace?.Circuit?.Location?.long;
    if (!lat || !lon) return;
    let active = true;
    setWeatherLoading(true);
    fetchCircuitWeather(lat, lon)
      .then((w) => { if (active) setWeather(w); })
      .catch(() => { if (active) setWeather(null); })
      .finally(() => { if (active) setWeatherLoading(false); });
    return () => { active = false; };
  }, [featuredRace]);

  const trackDef = useMemo(() => {
    if (!featuredRace?.Circuit?.circuitId) return null;
    try {
      const def = getTrackDefinition(featuredRace.Circuit.circuitId);
      return def?.id === featuredRace.Circuit.circuitId ? def : null;
    } catch {
      return null;
    }
  }, [featuredRace]);

  const nextSession = useMemo(() => getNextSessionInfo(featuredRace), [featuredRace]);
  const isSprintWeekend = Boolean(featuredRace?.Sprint || featuredRace?.SprintQualifying);
  const topDriverPts = drivers[0] ? parseFloat(drivers[0].points) || 0 : 0;
  const topConstructorPts = constructors[0] ? parseFloat(constructors[0].points) || 0 : 0;

  const isFollowedCircuit =
    featuredRace?.Circuit?.circuitId &&
    interests.favouriteCircuit?.toLowerCase() === featuredRace.Circuit.circuitId.toLowerCase();
  const isNewCircuit = Boolean(featuredRace?.Circuit?.circuitId && !isRegisteredCircuit(featuredRace.Circuit.circuitId));

  const leadArticle = newsItems[0];
  const secondaryArticles = newsItems.slice(1, 3);

  return (
    <div className="flex flex-col gap-6 md:gap-8">
      {/* 1. GRAND PRIX HERO */}
      {calendarLoading && !featuredRace ? (
        <SkeletonHeroBanner variant="home" />
      ) : (
      <section
        aria-label="Featured Grand Prix"
        style={{ '--pk-stagger-idx': 0 } as React.CSSProperties}
        className="pk-stagger relative rounded-[6px] overflow-hidden border border-[#2E3746] bg-[#0C1017]"
      >
        <ParallaxMedia
          src="/images/stitch/hero-spa.png"
          alt="Formula 1 circuit hero backdrop"
          className="min-h-[320px] md:min-h-[360px] flex flex-col justify-between p-5 sm:p-6 md:p-8"
          imgClassName="!absolute !inset-0 !w-full !h-full object-cover object-center opacity-80"
          maxShiftPx={7}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#05070A] via-[#05070A]/85 to-[#05070A]/30 pointer-events-none" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070A]/95 via-transparent to-[#05070A]/45 pointer-events-none" aria-hidden="true" />

          {/* Top Status Pills */}
          <div className="relative z-10 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center bg-[#FF1801] text-[#05070A] font-telemetry text-[11px] font-bold uppercase px-2.5 py-1 rounded-[4px] tabular-nums">
              {countdown.live
                ? `LIVE · R${featuredRace?.round || '-'}`
                : countdown.done
                ? `ROUND ${featuredRace?.round || '-'} · COMPLETED`
                : `NEXT ROUND · R${featuredRace?.round || '-'}`}
            </span>
            {featuredRace && (
              <span className="inline-flex items-center bg-[#05070A]/90 border border-[#2E3746] text-white font-telemetry text-[11px] font-semibold px-2.5 py-1 rounded-[4px] tabular-nums">
                {formatDateRange(featuredRace)}
              </span>
            )}
            <span className="inline-flex items-center bg-[#05070A]/90 border border-[#2E3746] text-[#00F0FF] font-label text-[11px] font-semibold px-2.5 py-1 rounded-[4px] uppercase tracking-wider">
              {countdown.live ? 'RACE WINDOW ACTIVE' : countdown.done ? 'SEASON OVERVIEW' : 'PRE-RACE COUNTDOWN'}
            </span>
            {isFollowedCircuit && (
              <span className="inline-flex items-center gap-1 bg-[#05070A]/90 border border-[#2E3746] text-[#00FF9C] font-label text-[11px] font-semibold px-2.5 py-1 rounded-[4px]">
                <Icon name="bookmark" size={13} filled />
                Followed Circuit
              </span>
            )}
            {isNewCircuit && (
              <span className="inline-flex items-center gap-1 bg-[#FFB800] text-[#05070A] font-telemetry text-[10px] font-bold uppercase px-2.5 py-1 rounded-[4px]">
                New Circuit
              </span>
            )}
            {hasRolledOver && (
              <Link
                href={`/standings?season=${previousSeason}`}
                className="inline-flex items-center gap-1 bg-[#05070A]/90 border border-[#00F0FF]/40 text-[#00F0FF] font-telemetry text-[10px] font-bold uppercase px-2.5 py-1 rounded-[4px] hover:border-[#00F0FF] pk-press-squash transition-colors"
              >
                {previousSeason} Complete · View Final Standings
              </Link>
            )}
          </div>

          {/* Title + Countdown Grid */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pt-8">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <div className="flex items-center gap-1.5 text-[#94A3B8] font-body text-sm">
                <Icon name="location_on" size={17} className="text-[#FF1801]" />
                <span>
                  {featuredRace
                    ? `${featuredRace.Circuit.circuitName} · ${featuredRace.Circuit.Location.locality}, ${featuredRace.Circuit.Location.country}`
                    : calendarLoading
                    ? 'Loading official FIA calendar…'
                    : `${activeSeason} Season Calendar`}
                </span>
              </div>

              <h1 className="font-display text-[26px] sm:text-[32px] md:text-[38px] font-bold leading-[1.1] tracking-[-0.02em] text-white uppercase">
                {featuredRace
                  ? `FORMULA 1 ${featuredRace.raceName.toUpperCase()} ${activeSeason}`
                  : calendarLoading
                  ? `FORMULA 1 ${activeSeason} SEASON`
                  : 'CALENDAR UNAVAILABLE'}
              </h1>

              <p className="font-body text-sm text-[#94A3B8] max-w-prose">
                {featuredRace
                  ? `${trackDef?.length_km ? `${trackDef.length_km} km circuit · ` : ''}${isSprintWeekend ? 'Sprint weekend format.' : 'Standard Grand Prix weekend format.'} Round ${featuredRace.round}${totalRaces ? ` of ${totalRaces}` : ''} in the ${activeSeason} FIA Formula 1 World Championship.`
                  : calendarError || 'Official FIA schedule feed synced from Ergast/Jolpica API.'}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {calendarError && !featuredRace ? (
                  <button
                    type="button"
                    onClick={loadCalendar}
                    className="inline-flex items-center justify-center gap-2 bg-[#00F0FF] text-[#05070A] font-label text-[12px] font-semibold px-4 py-2.5 rounded-[6px] min-h-[40px] hover:opacity-90 cursor-pointer"
                  >
                    <Icon name="refresh" size={17} />
                    <span>Retry Calendar</span>
                  </button>
                ) : (
                  <MagneticLink
                    href="/standings"
                    className="inline-flex items-center justify-center gap-2 bg-[#00F0FF] text-[#05070A] font-label text-[12px] font-semibold px-4 py-2.5 rounded-[6px] min-h-[40px] hover:opacity-90 transition-opacity"
                  >
                    <Icon name="calendar_month" size={17} />
                    <span>Open Race Centre</span>
                  </MagneticLink>
                )}
                <MagneticLink
                  href={
                    featuredRace?.Circuit?.circuitId && isRegisteredCircuit(featuredRace.Circuit.circuitId)
                      ? `/gallery?circuit=${featuredRace.Circuit.circuitId}`
                      : '/gallery'
                  }
                  className="inline-flex items-center justify-center gap-2 bg-[#05070A]/90 text-white border border-[#2E3746] font-label text-[12px] font-semibold px-4 py-2.5 rounded-[6px] min-h-[40px] hover:border-[#00F0FF] transition-colors"
                >
                  <span>{isNewCircuit ? 'Browse Circuit Archive' : 'Circuit Overview'}</span>
                </MagneticLink>
              </div>
            </div>

            {/* Countdown Clock Panel */}
            <div className="lg:col-span-5 flex lg:justify-end">
              <InteractiveCard spotlight className="bg-[#05070A]/90 border border-[#2E3746] rounded-[6px] p-4 w-full max-w-[400px]">
                <div className="relative z-10 flex items-center justify-between border-b border-[#2E3746] pb-2 mb-3">
                  <span className="font-label text-[11px] font-semibold text-[#94A3B8] uppercase tracking-wider">
                    {countdown.live ? 'LIGHTS OUT' : countdown.done ? 'RACE FINISHED' : 'RACE COUNTDOWN'}
                  </span>
                  <span className="font-telemetry text-[11px] font-semibold text-[#00F0FF] tabular-nums">
                    {featuredRace?.time
                      ? new Date(`${featuredRace.date}T${featuredRace.time}`).toLocaleTimeString('en-GB', {
                          hour: '2-digit',
                          minute: '2-digit',
                          timeZoneName: 'short',
                        }).toUpperCase()
                      : 'FIA SCHEDULE'}
                  </span>
                </div>
                <div className="relative z-10 grid grid-cols-4 gap-2 text-center">
                  {[
                    { value: countdown.days, label: 'DAYS', accent: false },
                    { value: countdown.hrs, label: 'HRS', accent: false },
                    { value: countdown.min, label: 'MIN', accent: false },
                    { value: countdown.sec, label: 'SEC', accent: true },
                  ].map((unit) => (
                    <div key={unit.label} className="bg-[#0C1017] border border-[#2E3746] rounded-[4px] py-2.5 px-1">
                      <div className={`font-telemetry text-[22px] sm:text-[26px] font-bold leading-none tabular-nums ${unit.accent ? 'text-[#FF1801]' : 'text-white'}`}>
                        {unit.value}
                      </div>
                      <div className="font-label text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider mt-1">
                        {unit.label}
                      </div>
                    </div>
                  ))}
                </div>
              </InteractiveCard>
            </div>
          </div>
        </ParallaxMedia>
      </section>
      )}

      {/* 1B. NEW CIRCUIT CALENDAR NOTICE (Auto-detected from upcoming season API) */}
      {newCircuits.length > 0 && (
        <div className="bg-[#0C1017] border border-[#FFB800]/50 rounded-[6px] p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <span className="font-telemetry text-[10px] font-bold uppercase tracking-wider text-[#FFB800]">
              New {activeSeason} Circuit{newCircuits.length > 1 ? 's' : ''} Detected
            </span>
            <p className="font-body text-xs text-[#94A3B8]">
              {newCircuits.map((c) => `${c.name} (${c.country})`).join(' · ')} — track geometry &amp; corner archive pending official telemetry.
            </p>
          </div>
          <Link href="/schedule" className="font-label text-xs font-semibold text-[#00F0FF] hover:underline shrink-0">
            View Full Schedule →
          </Link>
        </div>
      )}

      {/* 2. LIVE RACE INTELLIGENCE STRIP */}
      <InteractiveCard
        spotlight
        style={{ '--pk-stagger-idx': 1 } as React.CSSProperties}
        className="pk-stagger pk-card-hover bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-4 sm:p-5 flex flex-col gap-4"
      >
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Icon name="sensors" size={18} className={countdown.live ? 'text-[#FF1801]' : 'text-[#00F0FF]'} />
            <h2 className="font-display text-base font-bold text-white">Live Race Intelligence</h2>
            <span className={`font-telemetry text-[10px] font-bold uppercase px-2 py-0.5 rounded-[4px] border tabular-nums ${
              countdown.live
                ? 'bg-[#FF1801]/15 border-[#FF1801]/60 text-[#FF1801]'
                : 'bg-[#141923] border-[#2E3746] text-[#94A3B8]'
            }`}>
              {nextSession?.status || 'NO ACTIVE SESSION'}
            </span>
          </div>

          <Link
            href="/live"
            className="inline-flex items-center gap-1 font-label text-xs font-semibold text-[#00F0FF] hover:underline whitespace-nowrap"
          >
            <span>Open Live &amp; Replay</span>
            <Icon name="arrow_forward" size={15} />
          </Link>
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 bg-[#141923] border border-[#2E3746] rounded-[4px] p-3.5">
            <span className="block font-label text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8] mb-1">
              Next Scheduled Session
            </span>
            <p className="font-display text-sm font-bold text-white truncate">
              {nextSession?.label || 'Awaiting official FIA timetable'}
            </p>
            <p className="font-body text-[11px] text-[#94A3B8] mt-0.5">
              Timing tower activates dynamically when official FIA frames stream in.
            </p>
          </div>
          <div className="md:col-span-4 bg-[#141923] border border-[#2E3746] rounded-[4px] p-3.5">
            <span className="block font-label text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8] mb-1">
              Local Date &amp; Time
            </span>
            <p className="font-telemetry text-sm font-bold text-white tabular-nums">
              {nextSession?.timeStr || '—'}
            </p>
          </div>
          <div className="md:col-span-3 bg-[#141923] border border-[#2E3746] rounded-[4px] p-3.5">
            <span className="block font-label text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8] mb-1">
              {weather || weatherLoading ? 'Track Weather (Live)' : 'Weekend Format'}
            </span>
            {weatherLoading && !weather ? (
              <Skeleton className="h-4 w-32 mt-0.5" />
            ) : weather ? (
              <p className="font-telemetry text-sm font-bold text-[#00F0FF] tabular-nums">
                <RollingCounter value={weather.trackTemp} decimals={1} suffix="°C" /> / <RollingCounter value={weather.airTemp} decimals={1} suffix="°C" /> · <RollingCounter value={weather.rainProbability} suffix="% Rain" />
              </p>
            ) : (
              <p className="font-telemetry text-sm font-bold text-[#00F0FF] uppercase">
                {isSprintWeekend ? 'Sprint Weekend' : 'Standard Format'}
              </p>
            )}
          </div>
        </div>
      </InteractiveCard>

      {/* 3. CHAMPIONSHIP STANDINGS (Top 3 Drivers & Constructors) */}
      <section
        aria-label="Championship Standings"
        style={{ '--pk-stagger-idx': 2 } as React.CSSProperties}
        className="pk-stagger flex flex-col gap-4"
      >
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-[22px] font-bold text-white leading-tight">
              Championship Standings
            </h2>
            <p className="font-body text-xs text-[#94A3B8] mt-0.5">
              Official {selectedSeason} classification{standingsRound ? ` after Round ${standingsRound}` : ''}
            </p>
          </div>
          <Link
            href="/standings"
            className="inline-flex items-center gap-1 font-label text-xs font-semibold text-[#00F0FF] hover:underline"
          >
            <span>Complete Standings in Race Centre</span>
            <Icon name="arrow_forward" size={15} />
          </Link>
        </div>

        {standingsError && drivers.length === 0 && constructors.length === 0 ? (
          <div className="bg-[#0C1017] border border-[#FF1801]/50 rounded-[6px] p-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs font-body text-red-300">{standingsError}</p>
            <button
              type="button"
              onClick={loadStandings}
              className="px-4 py-2 rounded-[6px] bg-[#00F0FF] text-[#05070A] font-label text-xs font-semibold cursor-pointer shrink-0"
            >
              Retry Standings
            </button>
          </div>
        ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Drivers' Championship Top 3 */}
          {standingsLoading && drivers.length === 0 ? (
            <SkeletonStandingsTable rows={3} />
          ) : (
          <InteractiveCard spotlight className="pk-card-hover bg-[#0C1017] border border-[#2E3746] rounded-[6px]">
            <div className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-[#2E3746]">
              <h3 className="font-display text-sm font-bold text-white">Drivers&apos; Championship</h3>
              <span className="font-telemetry text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">TOP 3</span>
            </div>
            <div className="relative z-10 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#2E3746] bg-[#141923]/60 font-label text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                    <th className="py-2 px-4 w-12">Pos</th>
                    <th className="py-2 px-2">Driver</th>
                    <th className="py-2 px-2 hidden sm:table-cell">Team</th>
                    <th className="py-2 px-4 text-right">Pts</th>
                  </tr>
                </thead>
                <tbody>
                  {standingsLoading ? (
                    <tr><td colSpan={4} className="py-6 text-center text-xs text-[#94A3B8]">Loading driver standings…</td></tr>
                  ) : drivers.length === 0 ? (
                    <tr><td colSpan={4} className="py-6 text-center text-xs text-[#94A3B8]">Standings not yet published for {selectedSeason}.</td></tr>
                  ) : (
                    drivers.slice(0, 3).map((d) => {
                      const teamId = d.Constructors?.[0]?.constructorId || '';
                      const isFollowed =
                        interests.favouriteDriver === d.Driver.driverId ||
                        interests.followedDrivers.includes(d.Driver.driverId);
                      return (
                        <tr key={d.Driver.driverId} className="border-b last:border-b-0 border-[#2E3746]/70 hover:bg-[#141923]/50 transition-colors">
                          <td className="py-3 px-4 font-telemetry text-sm font-bold text-[#94A3B8] tabular-nums">
                            {String(d.position).padStart(2, '0')}
                          </td>
                          <td className="py-3 px-2">
                            <div className="flex items-center gap-2">
                              <span className="font-body text-sm font-semibold text-white">
                                {d.Driver.givenName} {d.Driver.familyName}
                              </span>
                              {isFollowed && (
                                <span className="font-telemetry text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-[3px] bg-[#141923] border border-[#00F0FF]/50 text-[#00F0FF]">
                                  Followed
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-2 hidden sm:table-cell">
                            <span className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">
                              <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: getTeamColor(teamId) }} />
                              {d.Constructors?.[0]?.name || '—'}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right font-telemetry text-base font-bold text-white tabular-nums">
                            <RollingCounter value={Number(d.points)} decimals={Number.isInteger(Number(d.points)) ? 0 : 1} fallback={d.points} />
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
            {topDriverPts > 0 && drivers.length >= 2 && (
              <div className="relative z-10 px-4 py-2 bg-[#141923]/40 border-t border-[#2E3746] flex justify-between text-[11px] font-telemetry text-[#94A3B8] tabular-nums">
                <span>P1–P2 GAP</span>
                <span className="text-[#00FF9C]">
                  <RollingCounter value={topDriverPts - (parseFloat(drivers[1].points) || 0)} suffix=" PTS" />
                </span>
              </div>
            )}
          </InteractiveCard>
          )}

          {/* Constructors' Championship Top 3 */}
          {standingsLoading && constructors.length === 0 ? (
            <SkeletonStandingsTable rows={3} />
          ) : (
          <InteractiveCard spotlight className="pk-card-hover bg-[#0C1017] border border-[#2E3746] rounded-[6px]">
            <div className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-[#2E3746]">
              <h3 className="font-display text-sm font-bold text-white">Constructors&apos; Championship</h3>
              <span className="font-telemetry text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">TOP 3</span>
            </div>
            <div className="relative z-10 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#2E3746] bg-[#141923]/60 font-label text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                    <th className="py-2 px-4 w-12">Pos</th>
                    <th className="py-2 px-2">Constructor</th>
                    <th className="py-2 px-2 text-right hidden sm:table-cell">Gap</th>
                    <th className="py-2 px-4 text-right">Pts</th>
                  </tr>
                </thead>
                <tbody>
                  {standingsLoading ? (
                    <tr><td colSpan={4} className="py-6 text-center text-xs text-[#94A3B8]">Loading constructor standings…</td></tr>
                  ) : constructors.length === 0 ? (
                    <tr><td colSpan={4} className="py-6 text-center text-xs text-[#94A3B8]">Standings not yet published for {selectedSeason}.</td></tr>
                  ) : (
                    constructors.slice(0, 3).map((c, idx) => {
                      const pts = parseFloat(c.points) || 0;
                      const gap = idx === 0 ? 'LEADER' : `-${topConstructorPts - pts}`;
                      const isFollowed = interests.favouriteTeam === c.Constructor.constructorId;
                      return (
                        <tr key={c.Constructor.constructorId} className="border-b last:border-b-0 border-[#2E3746]/70 hover:bg-[#141923]/50 transition-colors">
                          <td className="py-3 px-4 font-telemetry text-sm font-bold text-[#94A3B8] tabular-nums">
                            {String(c.position).padStart(2, '0')}
                          </td>
                          <td className="py-3 px-2">
                            <div className="flex items-center gap-2">
                              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: getTeamColor(c.Constructor.constructorId) }} />
                              <span className="font-body text-sm font-semibold text-white">
                                {c.Constructor.name}
                              </span>
                              {isFollowed && (
                                <span className="font-telemetry text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-[3px] bg-[#141923] border border-[#00F0FF]/50 text-[#00F0FF]">
                                  Followed
                                </span>
                              )}
                            </div>
                          </td>
                          <td className={`py-3 px-2 text-right font-telemetry text-xs font-bold tabular-nums hidden sm:table-cell ${idx === 0 ? 'text-[#00FF9C]' : 'text-[#94A3B8]'}`}>
                            {gap}
                          </td>
                          <td className="py-3 px-4 text-right font-telemetry text-base font-bold text-white tabular-nums">
                            <RollingCounter value={Number(c.points)} decimals={Number.isInteger(Number(c.points)) ? 0 : 1} fallback={c.points} />
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </InteractiveCard>
          )}
        </div>
        )}
      </section>

      {/* 4. LATEST F1 NEWS */}
      <section
        aria-label="Latest F1 News"
        style={{ '--pk-stagger-idx': 3 } as React.CSSProperties}
        className="pk-stagger flex flex-col gap-4"
      >
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-[22px] font-bold text-white leading-tight">
              Latest F1 News
            </h2>
            <p className="font-body text-xs text-[#94A3B8] mt-0.5">
              Live publisher feed synced from RacingNews365 &amp; official sources
            </p>
          </div>
          <Link
            href="/news"
            className="inline-flex items-center gap-1 font-label text-xs font-semibold text-[#00F0FF] hover:underline"
          >
            <span>View All News</span>
            <Icon name="arrow_forward" size={15} />
          </Link>
        </div>

        {newsLoading && newsItems.length === 0 ? (
          <SkeletonNewsShowcase />
        ) : !leadArticle ? (
          <div className="bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-8 text-center space-y-3">
            <p className="text-xs text-[#94A3B8]">
              {newsError || 'Live news feed is currently unavailable.'}
            </p>
            <button
              type="button"
              onClick={() => loadNews(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[6px] bg-[#00F0FF] text-[#05070A] font-label text-xs font-semibold cursor-pointer"
            >
              <Icon name="refresh" size={15} />
              Retry News Feed
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Lead Story */}
            <a
              href={leadArticle.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => recordActivity('NEWS ARTICLE', leadArticle.title, leadArticle.link)}
              className="lg:col-span-7 pk-card-hover bg-[#0C1017] border border-[#2E3746] rounded-[6px] overflow-hidden flex flex-col group"
            >
              <ParallaxMedia
                src={leadArticle.image || leadArticle.thumbnail || leadArticle.enclosure?.link || '/images/stitch/wet-sprint-cars.png'}
                alt={leadArticle.title}
                className="h-56 sm:h-64 bg-[#141923]"
                imgClassName="!absolute !inset-0 !w-full !h-full object-cover"
                maxShiftPx={7}
              >
                <span className="relative z-10 inline-block m-3 bg-[#05070A]/90 border border-[#2E3746] text-[#00F0FF] font-telemetry text-[10px] font-bold uppercase px-2 py-0.5 rounded-[4px]">
                  Latest Headline
                </span>
              </ParallaxMedia>
              <div className="p-5 flex flex-col gap-2 flex-1">
                <span className="font-telemetry text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                  {leadArticle.pubDate ? new Date(leadArticle.pubDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase() : 'F1 NEWS'}
                </span>
                <h3 className="font-display text-lg font-bold text-white leading-snug group-hover:text-[#00F0FF] transition-colors">
                  {leadArticle.title}
                </h3>
                <p className="font-body text-xs text-[#94A3B8] line-clamp-2">
                  {(leadArticle.description || '').replace(/<[^>]*>/g, '')}
                </p>
                <span className="mt-auto pt-2 inline-flex items-center gap-1 font-label text-xs font-semibold text-[#00F0FF]">
                  Read Full Story <Icon name="arrow_forward" size={14} />
                </span>
              </div>
            </a>

            {/* Two Secondary Stories */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {secondaryArticles.map((art, i) => (
                <a
                  key={art.link || i}
                  href={art.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => recordActivity('NEWS ARTICLE', art.title, art.link)}
                  className="pk-card-hover bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-4 flex gap-3.5 items-start flex-1 group"
                >
                  <div className="w-24 sm:w-28 h-20 rounded-[4px] bg-[#141923] overflow-hidden shrink-0">
                    <img
                      src={art.image || art.thumbnail || art.enclosure?.link || (i === 0 ? '/images/stitch/aero-wing-detail.png' : '/images/stitch/pitwall-strategy.png')}
                      alt={art.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex flex-col gap-1">
                    <span className="font-telemetry text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                      {art.pubDate ? new Date(art.pubDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }).toUpperCase() : 'NEWS'}
                    </span>
                    <h3 className="font-display text-sm font-bold text-white leading-snug line-clamp-2 group-hover:text-[#00F0FF] transition-colors">
                      {art.title}
                    </h3>
                    <p className="font-body text-[11px] text-[#94A3B8] line-clamp-2">
                      {(art.description || '').replace(/<[^>]*>/g, '')}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 5. PADDOCK INSIGHT / ANALYTICS SPOTLIGHT */}
      <InteractiveCard
        spotlight
        style={{ '--pk-stagger-idx': 4 } as React.CSSProperties}
        className="pk-stagger pk-card-hover bg-[#0C1017] border border-[#2E3746] rounded-[6px] grid grid-cols-1 lg:grid-cols-12"
      >
        <div className="relative z-10 lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-telemetry text-[11px] font-bold uppercase tracking-wider text-[#00F0FF]">
                Paddock Analytics · Strategy Lab
              </span>
              <span className="font-telemetry text-[10px] font-semibold uppercase px-2 py-0.5 rounded-[4px] bg-[#141923] border border-[#2E3746] text-[#94A3B8]">
                {featuredRace?.Circuit?.circuitName || 'Empirical Telemetry'}
              </span>
            </div>
            <h2 className="font-display text-[22px] sm:text-[26px] font-bold text-white leading-tight">
              Tyre Degradation, Pit Windows &amp; Sector DNA Models
            </h2>
            <p className="font-body text-sm text-[#94A3B8] max-w-prose">
              Decompose official FIA lap timing across Sector 1, Sector 2, and Sector 3, evaluate undercut crossovers, and inspect Pirelli C1–C5 compound thermal cliff curves.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-[#141923] border border-[#2E3746] rounded-[4px] p-3">
              <span className="block font-label text-[10px] font-semibold uppercase text-[#94A3B8]">Circuits</span>
              <span className="font-telemetry text-lg font-bold text-white tabular-nums">
                <RollingCounter value={78} startFromZero durationMs={900} />
              </span>
            </div>
            <div className="bg-[#141923] border border-[#2E3746] rounded-[4px] p-3">
              <span className="block font-label text-[10px] font-semibold uppercase text-[#94A3B8]">Corner Entries</span>
              <span className="font-telemetry text-lg font-bold text-[#00F0FF] tabular-nums">
                <RollingCounter value={386} startFromZero durationMs={950} />
              </span>
            </div>
            <div className="bg-[#141923] border border-[#2E3746] rounded-[4px] p-3 col-span-2 sm:col-span-1">
              <span className="block font-label text-[10px] font-semibold uppercase text-[#94A3B8]">Fuel Burnoff Model</span>
              <span className="font-telemetry text-lg font-bold text-[#00FF9C] tabular-nums">+0.055s/L</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-3 text-xs font-label text-[#94A3B8]">
              <Link href="/predictor" className="hover:text-[#00F0FF] transition-colors">Race Predictor</Link>
              <span>·</span>
              <Link href="/gallery" className="hover:text-[#00F0FF] transition-colors">386 Corner Gallery</Link>
            </div>
            <MagneticLink
              href="/lab"
              className="inline-flex items-center gap-2 bg-[#00F0FF] text-[#05070A] font-label text-[12px] font-semibold px-4 py-2.5 rounded-[6px] min-h-[40px] hover:opacity-90 transition-opacity"
            >
              <Icon name="monitoring" size={17} />
              <span>Open Strategy Lab</span>
            </MagneticLink>
          </div>
        </div>

        <ParallaxMedia
          src="/images/stitch/paddock-garages.png"
          alt="Formula 1 paddock garages during race preparation"
          className="relative z-10 lg:col-span-5 min-h-[220px] bg-[#141923]"
          imgClassName="!absolute !inset-0 !w-full !h-full object-cover"
          maxShiftPx={7}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070A]/80 via-transparent to-transparent pointer-events-none" aria-hidden="true" />
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
            <span className="font-telemetry text-[10px] font-bold uppercase px-2 py-1 rounded-[4px] bg-[#05070A]/85 border border-[#2E3746] text-white">
              Pit-Wall Telemetry
            </span>
            <span className="font-telemetry text-[10px] font-bold uppercase px-2 py-1 rounded-[4px] bg-[#05070A]/85 border border-[#2E3746] text-[#00FF9C]">
              Empirical Data
            </span>
          </div>
        </ParallaxMedia>
      </InteractiveCard>
    </div>
  );
}
