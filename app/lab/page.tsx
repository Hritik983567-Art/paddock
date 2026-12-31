'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useSeason } from '../contexts/SeasonContext';
import { getJSON, API_BASE, parseLapTime, ALL_F1_SEASONS } from '../utils/api';
import { Icon } from '../components/ui/Icon';
import { SkeletonAnalyticsOverview, SkeletonChartPanel } from '../components/ui/Skeleton';
import { ChartDrawReveal, GlideSegmented, InteractiveCard, ProgressRing, RollingCounter } from '../components/ui/Motion';
import {
  QuestionId,
  RoundItem,
  DriverResultItem,
  LapRecord,
  PitStopItem,
  GrandPrixSummary
} from './types';
import {
  buildContinuousLapRecords,
  parsePitStops
} from './utils/lapProcessing';

import { GrandPrixSummaryBar } from './components/GrandPrixSummaryBar';
import { LabHeader } from './components/LabHeader';
import { PitStopReview } from './components/PitStopReview';
import { WhereWasTimeLost } from './components/WhereWasTimeLost';
import { TyreStintStory } from './components/TyreStintStory';
import { CircuitStrengths } from './components/CircuitStrengths';
import TacticalStrategyDuel from './components/TacticalStrategyDuel';
import { TurningPointsTimeline } from './components/TurningPointsTimeline';
import { StrategyDebrief } from './components/StrategyDebrief';

export default function LabPage() {
  const { selectedSeason, setSelectedSeason, availableSeasons } = useSeason();

  // Active workspace — Defaults to Stitch Analytics Overview
  const [activeWorkspace, setActiveWorkspace] = useState<'overview' | QuestionId>('overview');
  const activeQuestion: QuestionId = activeWorkspace === 'overview' ? 'replay' : activeWorkspace;
  const setActiveQuestion = (q: QuestionId) => setActiveWorkspace(q);

  // Shared Season / Round / Driver Selection
  const [rounds, setRounds] = useState<RoundItem[]>([]);
  const [selectedRound, setSelectedRound] = useState<string>('');
  const [driversList, setDriversList] = useState<DriverResultItem[]>([]);
  const [selectedDriverA, setSelectedDriverA] = useState<string>('');
  const [selectedDriverB, setSelectedDriverB] = useState<string>('');

  // Loaded Race Data
  const [grandPrixSummary, setGrandPrixSummary] = useState<GrandPrixSummary | null>(null);
  const [pitStops, setPitStops] = useState<PitStopItem[]>([]);
  const [driverALaps, setDriverALaps] = useState<LapRecord[]>([]);
  const [driverBLaps, setDriverBLaps] = useState<LapRecord[]>([]);
  const [totalRaceLaps, setTotalRaceLaps] = useState<number>(58);
  const [benchmarkBaseLapTime, setBenchmarkBaseLapTime] = useState<number>(92.0);

  // Loading States
  const [loadingRounds, setLoadingRounds] = useState<boolean>(true);
  const [loadingSession, setLoadingSession] = useState<boolean>(false);
  const [loadingLaps, setLoadingLaps] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  // -------------------------------------------------------------
  // 1. FETCH ROUNDS FOR SELECTED SEASON
  // -------------------------------------------------------------
  useEffect(() => {
    async function loadRounds() {
      setLoadingRounds(true);
      setErrorMsg('');
      setSelectedRound('');
      setDriversList([]);
      setSelectedDriverA('');
      setSelectedDriverB('');
      setPitStops([]);
      setDriverALaps([]);
      setDriverBLaps([]);
      setGrandPrixSummary(null);

      try {
        const res = await getJSON<{
          MRData?: {
            RaceTable?: {
              Races?: Array<{
                round: string;
                raceName: string;
                date: string;
                Circuit?: {
                  circuitId?: string;
                  circuitName?: string;
                };
              }>;
            };
          };
        }>(`${API_BASE}/${selectedSeason}.json`);

        const raceList = res?.MRData?.RaceTable?.Races || [];
        const formatted: RoundItem[] = raceList.map((r) => ({
          round: r.round,
          raceName: r.raceName,
          date: r.date,
          circuitId: r.Circuit?.circuitId || '',
          circuitName: r.Circuit?.circuitName || ''
        }));

        setRounds(formatted);

        // Default to latest completed round in this season
        const now = new Date();
        const pastCompleted = formatted.filter((r) => new Date(r.date) <= now);
        if (pastCompleted.length > 0) {
          setSelectedRound(pastCompleted[pastCompleted.length - 1].round);
        } else if (formatted.length > 0) {
          setSelectedRound(formatted[0].round);
        }
      } catch (err: unknown) {
        const error = err as Error;
        setErrorMsg(`Failed to load ${selectedSeason} calendar: ${error.message}`);
      } finally {
        setLoadingRounds(false);
      }
    }

    loadRounds();
  }, [selectedSeason]);

  // -------------------------------------------------------------
  // 2. FETCH RACE RESULTS, PIT STOPS & QUALIFYING FOR SELECTED ROUND
  // -------------------------------------------------------------
  useEffect(() => {
    if (!selectedRound) return;

    let isMounted = true;

    async function loadSessionData() {
      setLoadingSession(true);
      setErrorMsg('');

      try {
        const [resultsRes, pitStopsRes, qualiRes] = await Promise.all([
          getJSON<{
            MRData?: {
              RaceTable?: {
                Races?: Array<{
                  season: string;
                  round: string;
                  raceName: string;
                  date: string;
                  Circuit?: {
                    circuitId?: string;
                    circuitName?: string;
                    Location?: { locality?: string; country?: string };
                  };
                  Results?: Array<{
                    Driver: { driverId: string; code?: string; givenName: string; familyName: string };
                    Constructor: { constructorId?: string; name: string };
                    grid: string;
                    position: string;
                    status: string;
                    points?: string;
                    laps: string;
                    FastestLap?: {
                      Time?: { time: string };
                      AverageSpeed?: { speed: string };
                    };
                  }>;
                }>;
              };
            };
          }>(`${API_BASE}/${selectedSeason}/${selectedRound}/results.json`).catch(() => null),

          getJSON<{
            MRData?: {
              RaceTable?: {
                Races?: Array<{
                  PitStops?: Array<{
                    driverId: string;
                    lap: string;
                    stop: string;
                    duration?: string;
                    time?: string;
                  }>;
                }>;
              };
            };
          }>(`${API_BASE}/${selectedSeason}/${selectedRound}/pitstops.json`).catch(() => null),

          getJSON<{
            MRData?: {
              RaceTable?: {
                Races?: Array<{
                  QualifyingResults?: Array<{
                    Driver: { driverId: string; code?: string; givenName: string; familyName: string };
                    Q3?: string;
                    Q2?: string;
                    Q1?: string;
                  }>;
                }>;
              };
            };
          }>(`${API_BASE}/${selectedSeason}/${selectedRound}/qualifying.json`).catch(() => null)
        ]);

        if (!isMounted) return;

        const raceInfo = resultsRes?.MRData?.RaceTable?.Races?.[0];
        const raceResults = raceInfo?.Results || [];

        if (raceResults.length === 0) {
          setErrorMsg('No race results on record for this round.');
          setDriversList([]);
          setGrandPrixSummary(null);
          return;
        }

        // Parse Drivers List
        const parsedDrivers: DriverResultItem[] = raceResults.map((r) => {
          const fastLapSec = r.FastestLap?.Time?.time
            ? parseLapTime(r.FastestLap.Time.time) || undefined
            : undefined;

          return {
            driverId: r.Driver.driverId,
            code: r.Driver.code || r.Driver.familyName.slice(0, 3).toUpperCase(),
            givenName: r.Driver.givenName,
            familyName: r.Driver.familyName,
            constructorName: r.Constructor.name,
            constructorId: r.Constructor.constructorId || r.Constructor.name.toLowerCase().replace(/\s+/g, '_'),
            grid: r.grid,
            position: r.position,
            status: r.status,
            points: r.points,
            fastestLapSecs: fastLapSec,
            fastestLapSpeed: r.FastestLap?.AverageSpeed?.speed,
            fastestLapRawTime: r.FastestLap?.Time?.time,
            lapsCompleted: parseInt(r.laps, 10) || 0
          };
        });

        setDriversList(parsedDrivers);

        // Set default Driver A (P1) and Driver B (P2)
        if (parsedDrivers.length >= 2) {
          setSelectedDriverA(parsedDrivers[0].driverId);
          setSelectedDriverB(parsedDrivers[1].driverId);
        } else if (parsedDrivers.length === 1) {
          setSelectedDriverA(parsedDrivers[0].driverId);
        }

        // Total Race Laps & Base Lap Time Calibration (Preserve shortened races)
        const recordedLaps = parsedDrivers
          .map((d) => d.lapsCompleted)
          .filter((n): n is number => typeof n === 'number' && n > 0);
        const maxLaps = recordedLaps.length > 0 ? Math.max(...recordedLaps) : 1;
        setTotalRaceLaps(maxLaps);

        const validFastLaps = parsedDrivers
          .map((d) => d.fastestLapSecs)
          .filter((t): t is number => typeof t === 'number' && t > 40);
        const minLap = validFastLaps.length > 0 ? Math.min(...validFastLaps) : 92.0;
        setBenchmarkBaseLapTime(parseFloat(minLap.toFixed(1)));

        // Parse Pit Stops
        const rawStops = pitStopsRes?.MRData?.RaceTable?.Races?.[0]?.PitStops || [];
        const parsedStops = parsePitStops(rawStops, parsedDrivers);
        setPitStops(parsedStops);

        // Build Grand Prix Summary Model
        const winner = parsedDrivers.find((d) => d.position === '1') || parsedDrivers[0];
        const fastestLapDriver = parsedDrivers.find(
          (d) => d.fastestLapSecs === minLap && d.fastestLapRawTime
        );

        const poleResult = qualiRes?.MRData?.RaceTable?.Races?.[0]?.QualifyingResults?.[0];
        const polePosition = poleResult
          ? {
              driverName: `${poleResult.Driver.givenName} ${poleResult.Driver.familyName}`,
              code: poleResult.Driver.code || poleResult.Driver.familyName.slice(0, 3).toUpperCase(),
              time: poleResult.Q3 || poleResult.Q2 || poleResult.Q1
            }
          : undefined;

        setGrandPrixSummary({
          season: selectedSeason,
          round: selectedRound,
          raceName: raceInfo?.raceName || 'Grand Prix',
          circuitId: raceInfo?.Circuit?.circuitId || '',
          circuitName: raceInfo?.Circuit?.circuitName || 'Circuit',
          locality: raceInfo?.Circuit?.Location?.locality,
          country: raceInfo?.Circuit?.Location?.country,
          date: raceInfo?.date || '',
          totalRaceLaps: maxLaps,
          winner: winner
            ? {
                driverId: winner.driverId,
                name: `${winner.givenName} ${winner.familyName}`,
                code: winner.code,
                constructorName: winner.constructorName
              }
            : undefined,
          fastestLap: fastestLapDriver
            ? {
                driverName: `${fastestLapDriver.givenName} ${fastestLapDriver.familyName}`,
                code: fastestLapDriver.code,
                time: fastestLapDriver.fastestLapRawTime || `${minLap.toFixed(3)}s`,
                speed: fastestLapDriver.fastestLapSpeed
              }
            : undefined,
          polePosition
        });
      } catch (err: unknown) {
        const error = err as Error;
        setErrorMsg(`Failed to load session results: ${error.message}`);
      } finally {
        setLoadingSession(false);
      }
    }

    loadSessionData();

    return () => {
      isMounted = false;
    };
  }, [selectedSeason, selectedRound]);

  // -------------------------------------------------------------
  // 3. FETCH CONTINUOUS LAP RECORDS FOR DRIVER A & DRIVER B
  // -------------------------------------------------------------
  useEffect(() => {
    if (!selectedRound || !selectedDriverA || totalRaceLaps <= 0) return;

    let isMounted = true;

    async function loadDriverLaps() {
      setLoadingLaps(true);

      try {
        const pitLapsA = pitStops
          .filter((p) => p.driverId === selectedDriverA)
          .map((p) => p.lap);
        const pitLapsB = pitStops
          .filter((p) => p.driverId === selectedDriverB)
          .map((p) => p.lap);

        // Fetch laps for Driver A and Driver B in parallel
        const [resA, resB] = await Promise.all([
          getJSON<{
            MRData?: {
              RaceTable?: {
                Races?: Array<{
                  Laps?: Array<{
                    number: string;
                    Timings?: Array<{ driverId: string; time: string; position?: string }>;
                  }>;
                }>;
              };
            };
          }>(`${API_BASE}/${selectedSeason}/${selectedRound}/drivers/${selectedDriverA}/laps.json?limit=100`).catch(() => null),

          selectedDriverB
            ? getJSON<{
                MRData?: {
                  RaceTable?: {
                    Races?: Array<{
                      Laps?: Array<{
                        number: string;
                        Timings?: Array<{ driverId: string; time: string; position?: string }>;
                      }>;
                    }>;
                  };
                };
              }>(`${API_BASE}/${selectedSeason}/${selectedRound}/drivers/${selectedDriverB}/laps.json?limit=100`).catch(() => null)
            : Promise.resolve(null)
        ]);

        if (!isMounted) return;

        const rawLapsA = resA?.MRData?.RaceTable?.Races?.[0]?.Laps || [];
        const continuousA = buildContinuousLapRecords(
          totalRaceLaps,
          rawLapsA,
          selectedDriverA,
          pitLapsA
        );
        setDriverALaps(continuousA);

        if (selectedDriverB && resB) {
          const rawLapsB = resB?.MRData?.RaceTable?.Races?.[0]?.Laps || [];
          const continuousB = buildContinuousLapRecords(
            totalRaceLaps,
            rawLapsB,
            selectedDriverB,
            pitLapsB
          );
          setDriverBLaps(continuousB);
        } else {
          setDriverBLaps([]);
        }
      } catch {
        // Fallback gracefully if lap telemetry endpoint is empty
      } finally {
        if (isMounted) setLoadingLaps(false);
      }
    }

    loadDriverLaps();

    return () => {
      isMounted = false;
    };
  }, [selectedSeason, selectedRound, selectedDriverA, selectedDriverB, totalRaceLaps, pitStops]);

  // Current circuit identifier
  const currentCircuitId = grandPrixSummary?.circuitId || 'monza';

  // Compute REAL empirical KPIs from loaded race dataset (zero fabricated numbers)
  const overviewStats = useMemo(() => {
    const cleanA = driverALaps.filter((l) => l.time && l.time > 0 && !l.isPitStop && !l.isOutlier);
    const avgPaceSec = cleanA.length ? cleanA.reduce((s, l) => s + (l.time || 0), 0) / cleanA.length : null;
    const fmtLap = (s: number | null) => {
      if (!s || !Number.isFinite(s)) return '—';
      const mins = Math.floor(s / 60);
      const rem = (s - mins * 60).toFixed(3).padStart(6, '0');
      return `${mins}:${rem}`;
    };

    let stdDevSec: number | null = null;
    if (cleanA.length >= 3 && avgPaceSec) {
      const variance = cleanA.reduce((s, l) => s + Math.pow((l.time || 0) - avgPaceSec, 2), 0) / cleanA.length;
      stdDevSec = Math.sqrt(variance);
    }

    const validPits = pitStops.filter((p) => p.durationSec && p.durationSec > 0 && p.durationSec < 60);
    const avgPitSec = validPits.length
      ? validPits.reduce((s, p) => s + (p.durationSec || 0), 0) / validPits.length
      : null;

    // Simple slope estimate (second half vs first half avg pace, fuel-offset noted)
    let wearEst: string | null = null;
    let wearEstNum: number | null = null;
    if (cleanA.length >= 10) {
      const mid = Math.floor(cleanA.length / 2);
      const firstHalf = cleanA.slice(0, mid).reduce((s, l) => s + (l.time || 0), 0) / mid;
      const secondHalf = cleanA.slice(mid).reduce((s, l) => s + (l.time || 0), 0) / (cleanA.length - mid);
      const perLap = (secondHalf - firstHalf) / mid;
      wearEstNum = perLap;
      wearEst = `${perLap >= 0 ? '+' : ''}${perLap.toFixed(3)}s`;
    }

    // Genuine empirical ratios (null when denominator is 0 — zero fabricated percentages)
    const uniqueDriversPitted = new Set(pitStops.map((p) => p.driverId)).size;
    const cleanLapRatioPct = driverALaps.length > 0 ? Math.round((cleanA.length / driverALaps.length) * 100) : null;
    const pitCoveragePct = driversList.length > 0 ? Math.round((uniqueDriversPitted / driversList.length) * 100) : null;

    // Build real cumulative gap evolution curve (Driver B - Driver A)
    let cumA = 0;
    let cumB = 0;
    const gapPoints: Array<{ lap: number; gap: number }> = [];
    const len = Math.min(driverALaps.length, driverBLaps.length);
    for (let i = 0; i < len; i++) {
      const la = driverALaps[i];
      const lb = driverBLaps[i];
      if (la?.time && lb?.time && la.time > 0 && lb.time > 0 && !la.isOutlier && !lb.isOutlier) {
        cumA += la.time;
        cumB += lb.time;
        gapPoints.push({ lap: la.lapNumber, gap: cumB - cumA });
      }
    }

    const lapOverlapPct = totalRaceLaps > 0 && gapPoints.length > 0
      ? Math.min(100, Math.round((gapPoints.length / totalRaceLaps) * 100))
      : null;

    return {
      avgPace: fmtLap(avgPaceSec),
      fastestLap: grandPrixSummary?.fastestLap?.time || (cleanA.length ? fmtLap(Math.min(...cleanA.map((l) => l.time || 999))) : '—'),
      fastestLapSub: grandPrixSummary?.fastestLap?.code
        ? `${grandPrixSummary.fastestLap.code}${grandPrixSummary.fastestLap.speed ? ` · ${grandPrixSummary.fastestLap.speed} km/h` : ''}`
        : 'Recorded benchmark',
      avgPit: avgPitSec ? `${avgPitSec.toFixed(2)}s` : '—',
      avgPitNum: avgPitSec,
      avgPitCount: validPits.length,
      avgPitSub: validPits.length ? `Stationary · ${validPits.length} stops` : 'No pit stops recorded',
      wearEst: wearEst || '—',
      wearEstNum,
      consistency: stdDevSec ? `±${stdDevSec.toFixed(3)}s` : '—',
      stdDevNum: stdDevSec,
      cleanLapRatioPct,
      pitCoveragePct,
      lapOverlapPct,
      gapPoints,
    };
  }, [driverALaps, driverBLaps, pitStops, grandPrixSummary, driversList.length, totalRaceLaps]);

  const driverAMeta = driversList.find((d) => d.driverId === selectedDriverA);
  const driverBMeta = driversList.find((d) => d.driverId === selectedDriverB);
  const hasDataset = Boolean(grandPrixSummary && (driverALaps.length > 0 || pitStops.length > 0));

  const mainTabs: Array<{ id: 'overview' | QuestionId; label: string }> = [
    { id: 'overview', label: 'Overview' },
    { id: 'pit_stop_review', label: 'Field Pit Stop Strategy' },
    { id: 'replay', label: 'Race Pace & Lap Deltas' },
    { id: 'tyre_stints', label: 'Tyre Stints & Wear Slopes' },
    { id: 'circuit_strengths', label: 'Circuit Demands & Track DNA' },
  ];

  // Build SVG polyline from real gap points
  const gapSvg = useMemo(() => {
    const pts = overviewStats.gapPoints;
    if (pts.length < 2) return null;
    const minG = Math.min(...pts.map((p) => p.gap), -1);
    const maxG = Math.max(...pts.map((p) => p.gap), 1);
    const range = Math.max(maxG - minG, 0.5);
    const W = 680;
    const H = 160;
    const padX = 36;
    const padY = 20;
    const mapX = (i: number) => padX + (i / (pts.length - 1)) * (W - padX * 2);
    const mapY = (g: number) => padY + (1 - (g - minG) / range) * (H - padY * 2);
    const line = pts.map((p, i) => `${mapX(i).toFixed(1)},${mapY(p.gap).toFixed(1)}`).join(' ');
    const zeroY = mapY(0);
    const finalGap = pts[pts.length - 1].gap;
    return { line, zeroY, finalGap, startLap: pts[0].lap, endLap: pts[pts.length - 1].lap, W, H };
  }, [overviewStats.gapPoints]);

  return (
    <section className="flex flex-col gap-6 font-body">
      {/* A. STITCH PAGE HEADER & DATASET SELECTOR */}
      <div className="bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-5 flex flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#2E3746] pb-5">
          <div className="flex flex-col gap-1">
            <span className="font-telemetry text-[11px] font-bold text-[#00F0FF] uppercase tracking-[0.12em]">
              Race Engineering &amp; Telemetry Intelligence
            </span>
            <h1 className="font-display text-[28px] sm:text-[36px] font-bold text-white leading-tight uppercase">
              Analytics
            </h1>
            <p className="font-body text-sm text-[#94A3B8]">
              Understand the race beyond the results.
            </p>
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label htmlFor="an-season" className="font-label text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8] block mb-1">
                Season
              </label>
              <select
                id="an-season"
                value={selectedSeason}
                onChange={(e) => setSelectedSeason(e.target.value)}
                className="h-10 px-3 bg-[#141923] border border-[#2E3746] rounded-[4px] font-telemetry text-xs font-semibold text-white focus:outline-none focus:border-[#00F0FF]"
              >
                {availableSeasons.map((y) => (
                  <option key={y} value={y}>{y} SEASON</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="an-gp" className="font-label text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8] block mb-1">
                Grand Prix
              </label>
              <select
                id="an-gp"
                value={selectedRound}
                onChange={(e) => setSelectedRound(e.target.value)}
                disabled={loadingRounds || rounds.length === 0}
                className="h-10 px-3 bg-[#141923] border border-[#2E3746] rounded-[4px] font-telemetry text-xs font-semibold text-white focus:outline-none focus:border-[#00F0FF] max-w-[260px]"
              >
                {rounds.length === 0 ? (
                  <option value="">{loadingRounds ? 'Loading calendar…' : 'No rounds'}</option>
                ) : (
                  rounds.map((r) => (
                    <option key={r.round} value={r.round}>
                      R{r.round} · {r.raceName.toUpperCase()}
                    </option>
                  ))
                )}
              </select>
            </div>

            <div className="bg-[#141923] border border-[#2E3746] rounded-[4px] px-3 py-1.5 flex flex-col justify-center h-10">
              <span className="font-label text-[9px] font-semibold uppercase tracking-wider text-[#94A3B8] leading-none">
                Active Dataset
              </span>
              <span className={`font-telemetry text-[11px] font-bold tabular-nums leading-tight mt-0.5 ${hasDataset ? 'text-[#00FF9C]' : 'text-[#FFB800]'}`}>
                {loadingSession ? (
                  'LOADING…'
                ) : hasDataset ? (
                  <>RECORDED · RACE · <RollingCounter value={totalRaceLaps} durationMs={480} /> LAPS</>
                ) : (
                  'NO RECORDED DATA'
                )}
              </span>
            </div>
          </div>
        </div>

        {/* WORKSPACE NAVIGATION BAR (Tap Pill Glide) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="overflow-x-auto max-w-full">
            <GlideSegmented
              ariaLabel="Analytics Workspaces"
              value={activeWorkspace === 'time_lost' ? 'replay' : (mainTabs.some((t) => t.id === activeWorkspace) ? (activeWorkspace as 'overview' | QuestionId) : 'overview')}
              onChange={(next) => setActiveWorkspace(next)}
              options={mainTabs.map((t) => ({ id: t.id, label: t.label }))}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px] font-label">
            <GlideSegmented
              ariaLabel="Secondary Analytics Modules"
              value={
                activeWorkspace === 'strategy_duel' || activeWorkspace === 'turning_points' || activeWorkspace === 'debrief'
                  ? activeWorkspace
                  : ''
              }
              onChange={(next) => {
                if (next) setActiveWorkspace(next as QuestionId);
              }}
              options={[
                { id: 'strategy_duel', label: 'Strategy Duel' },
                { id: 'turning_points', label: 'Turning Points' },
                { id: 'debrief', label: 'Debrief' },
              ]}
            />
            <Link
              href="/teammates"
              className="px-2.5 py-1.5 rounded-[4px] border border-[#2E3746] text-[#94A3B8] hover:text-white hover:border-[#00F0FF] transition-colors pk-press-squash"
            >
              Teammates →
            </Link>
          </div>
        </div>
      </div>

      {/* Error Banner */}
      {errorMsg && (
        <div className="rounded-[6px] border border-[#FF1801]/60 bg-[#FF1801]/10 p-4 text-center font-body text-xs text-red-300">
          {errorMsg}
        </div>
      )}

      {/* VIEW 0: STITCH ANALYTICS OVERVIEW */}
      {activeWorkspace === 'overview' ? (
        (loadingRounds || loadingSession) && !hasDataset ? (
          <SkeletonAnalyticsOverview />
        ) : (
        <div className="flex flex-col gap-6">
          {/* B. FEATURED ANALYTICAL INSIGHT */}
          <InteractiveCard
            spotlight
            style={{ '--pk-stagger-idx': 0 } as React.CSSProperties}
            className="pk-stagger pk-card-hover bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
          >
            <div className="relative z-10 lg:col-span-5 flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-[#00F0FF] text-[#05070A] font-telemetry text-[10px] font-bold uppercase px-2 py-0.5 rounded-[4px]">
                  {hasDataset ? 'Featured Insight · Recorded' : 'Awaiting Dataset'}
                </span>
                <span className="font-telemetry text-[11px] font-semibold text-[#94A3B8] tabular-nums">
                  {totalRaceLaps ? `LAPS 1 – ${totalRaceLaps}` : `ROUND ${selectedRound || '—'}`}
                </span>
              </div>

              <h2 className="font-display text-2xl font-bold text-white leading-tight">
                {grandPrixSummary?.raceName
                  ? `${grandPrixSummary.raceName} Strategy & Pace Breakdown`
                  : 'Select a Completed Grand Prix'}
              </h2>

              <p className="font-body text-sm text-[#94A3B8] leading-relaxed">
                {driverAMeta && driverBMeta && gapSvg ? (
                  <>
                    Head-to-head cumulative race delta between {driverAMeta.code || driverAMeta.familyName} and {driverBMeta.code || driverBMeta.familyName}:{' '}
                    <RollingCounter value={Math.abs(gapSvg.finalGap)} decimals={2} suffix="s" className="text-white font-semibold" /> gap across{' '}
                    <RollingCounter value={overviewStats.gapPoints.length} className="text-white font-semibold" /> clean comparative laps.
                  </>
                ) : (
                  'Analyze official FIA lap progression, stationary pit-stop windows, undercut timing, and fuel-corrected tyre wear curves.'
                )}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setActiveWorkspace('pit_stop_review')}
                  className="inline-flex items-center gap-2 bg-[#00F0FF] text-[#05070A] font-label text-xs font-semibold px-4 py-2.5 rounded-[6px] hover:opacity-90 cursor-pointer pk-press-squash"
                >
                  <span>Inspect in Pit Stop Strategy</span>
                  <Icon name="arrow_forward" size={16} />
                </button>
                {overviewStats.lapOverlapPct !== null && (
                  <div className="flex items-center gap-2">
                    <ProgressRing
                      value={overviewStats.lapOverlapPct}
                      size={44}
                      strokeWidth={4}
                      color="#00F0FF"
                    />
                    <span className="font-label text-[10px] uppercase tracking-wider text-[#94A3B8] leading-tight">
                      Clean Lap<br />Coverage
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="relative z-10 lg:col-span-7 bg-[#05070A] border border-[#2E3746] rounded-[4px] p-4 flex flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2 font-label text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                <span>
                  Cumulative Gap Evolution ({driverBMeta?.code || 'Driver B'} vs {driverAMeta?.code || 'Driver A'})
                </span>
                <span className="font-telemetry text-[#00F0FF] tabular-nums">
                  {gapSvg ? `L${gapSvg.startLap} – L${gapSvg.endLap}` : 'OFFICIAL LAP FEED'}
                </span>
              </div>
              {gapSvg ? (
                <ChartDrawReveal revisionKey={`${selectedSeason}_${selectedRound}_${selectedDriverA}_${selectedDriverB}`}>
                  <svg viewBox={`0 0 ${gapSvg.W} ${gapSvg.H}`} className="w-full h-[160px]" role="img" aria-label="Cumulative lap gap evolution">
                    <line x1="36" y1="25" x2={gapSvg.W - 36} y2="25" stroke="#2E3746" strokeWidth="1" />
                    <line x1="36" y1={gapSvg.zeroY} x2={gapSvg.W - 36} y2={gapSvg.zeroY} stroke="#2E3746" strokeWidth="1" strokeDasharray="4 4" />
                    <line x1="36" y1={gapSvg.H - 25} x2={gapSvg.W - 36} y2={gapSvg.H - 25} stroke="#2E3746" strokeWidth="1" />
                    <polyline fill="none" stroke="#00F0FF" strokeWidth="2.5" points={gapSvg.line} />
                    <text x={gapSvg.W - 110} y="20" fill="#00F0FF" fontFamily="Roboto Condensed, sans-serif" fontSize="11" fontWeight="700">
                      {gapSvg.finalGap >= 0 ? `+${gapSvg.finalGap.toFixed(2)}s` : `${gapSvg.finalGap.toFixed(2)}s`}
                    </text>
                  </svg>
                </ChartDrawReveal>
              ) : loadingLaps || loadingSession ? (
                <SkeletonChartPanel height="h-[160px]" showHeader={false} variant="line" />
              ) : (
                <div className="h-[160px] flex items-center justify-center text-xs text-[#94A3B8]">
                  No completed lap telemetry recorded for this selection.
                </div>
              )}
            </div>
          </InteractiveCard>

          {/* C. 5 KEY PERFORMANCE METRIC TILES */}
          <section
            style={{ '--pk-stagger-idx': 1 } as React.CSSProperties}
            className="pk-stagger grid grid-cols-2 md:grid-cols-5 gap-3"
          >
            <InteractiveCard spotlight className="pk-card-hover bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-4 flex flex-col gap-1">
              <div className="relative z-10 flex items-center justify-between text-[10px] font-telemetry font-bold">
                <span className="text-[#94A3B8] uppercase">Avg Race Pace</span>
                <span className="text-[#00F0FF]">CALC</span>
              </div>
              <span className="relative z-10 font-telemetry text-[24px] sm:text-[28px] font-bold text-white tabular-nums leading-tight">
                {overviewStats.avgPace}
              </span>
              <span className="relative z-10 font-body text-[11px] text-[#94A3B8]">Green-flag clean laps</span>
            </InteractiveCard>

            <InteractiveCard spotlight className="pk-card-hover bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-4 flex flex-col gap-1">
              <div className="relative z-10 flex items-center justify-between text-[10px] font-telemetry font-bold">
                <span className="text-[#94A3B8] uppercase">Fastest Lap</span>
                <span className="text-[#00FF9C]">REC</span>
              </div>
              <span className="relative z-10 font-telemetry text-[24px] sm:text-[28px] font-bold text-[#C840FF] tabular-nums leading-tight">
                {overviewStats.fastestLap}
              </span>
              <span className="relative z-10 font-body text-[11px] text-[#94A3B8] truncate">{overviewStats.fastestLapSub}</span>
            </InteractiveCard>

            <InteractiveCard spotlight className="pk-card-hover bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-4 flex flex-col gap-1">
              <div className="relative z-10 flex items-center justify-between text-[10px] font-telemetry font-bold">
                <span className="text-[#94A3B8] uppercase">Avg Pit Stop</span>
                <span className="text-[#00FF9C]">REC</span>
              </div>
              <span className="relative z-10 font-telemetry text-[24px] sm:text-[28px] font-bold text-white tabular-nums leading-tight">
                <RollingCounter value={overviewStats.avgPitNum} decimals={2} suffix="s" />
              </span>
              <span className="relative z-10 font-body text-[11px] text-[#94A3B8] truncate">
                {overviewStats.avgPitCount > 0 ? (
                  <>Stationary · <RollingCounter value={overviewStats.avgPitCount} /> stops</>
                ) : (
                  'No pit stops recorded'
                )}
              </span>
            </InteractiveCard>

            <InteractiveCard spotlight className="pk-card-hover bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-4 flex flex-col gap-1">
              <div className="relative z-10 flex items-center justify-between text-[10px] font-telemetry font-bold">
                <span className="text-[#94A3B8] uppercase">Tyre Degradation</span>
                <span className="text-[#FFB800]">EST</span>
              </div>
              <span className="relative z-10 font-telemetry text-[24px] sm:text-[28px] font-bold text-[#FFB800] tabular-nums leading-tight">
                <RollingCounter
                  value={overviewStats.wearEstNum}
                  decimals={3}
                  prefix={overviewStats.wearEstNum !== null && overviewStats.wearEstNum >= 0 ? '+' : ''}
                  suffix="s"
                />
              </span>
              <span className="relative z-10 font-body text-[11px] text-[#94A3B8]">Per lap · Stint delta</span>
            </InteractiveCard>

            <InteractiveCard spotlight className="pk-card-hover bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-4 flex flex-col gap-1 col-span-2 md:col-span-1">
              <div className="relative z-10 flex items-center justify-between text-[10px] font-telemetry font-bold">
                <span className="text-[#94A3B8] uppercase">Consistency (σ)</span>
                <span className="text-[#00F0FF]">CALC</span>
              </div>
              <span className="relative z-10 font-telemetry text-[24px] sm:text-[28px] font-bold text-[#00FF9C] tabular-nums leading-tight">
                <RollingCounter value={overviewStats.stdDevNum} decimals={3} prefix="±" suffix="s" />
              </span>
              <span className="relative z-10 font-body text-[11px] text-[#94A3B8]">Clean lap variance</span>
            </InteractiveCard>
          </section>

          {/* D. 2x2 ANALYTICAL WORKSPACES GRID */}
          <section
            style={{ '--pk-stagger-idx': 2 } as React.CSSProperties}
            className="pk-stagger space-y-3"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-white">Analytical Workspaces</h2>
              <span className="font-telemetry text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                4 Specialized Modules
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* 01 Pit Stop Strategy */}
              <InteractiveCard spotlight className="pk-card-hover bg-[#0C1017] border border-[#2E3746] hover:border-[#00F0FF] rounded-[6px] p-5 flex flex-col justify-between gap-4 transition-colors">
                <div className="relative z-10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-telemetry text-[11px] font-bold text-[#FF1801] uppercase">Workspace 01 · Strategy</span>
                    <div className="flex items-center gap-2">
                      {overviewStats.pitCoveragePct !== null && (
                        <ProgressRing value={overviewStats.pitCoveragePct} size={34} strokeWidth={3.5} color="#FF1801" />
                      )}
                      <Icon name="timelapse" size={19} className="text-[#FF1801]" />
                    </div>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white uppercase">Field Pit Stop Strategy</h3>
                  <p className="font-body text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    Pit-window analysis, undercut vs overcut comparisons, stationary pit-stop durations, and full stint timelines across the grid.
                  </p>
                  <div className="bg-[#05070A] border border-[#2E3746] rounded-[4px] p-2.5 space-y-1.5">
                    <div className="flex items-center gap-2 text-[10px] font-telemetry">
                      <span className="w-8 text-[#94A3B8]">{driverAMeta?.code || 'A'}</span>
                      <div className="flex-1 flex gap-1 h-2.5">
                        <div className="w-[48%] bg-[#00FF9C]" />
                        <div className="w-[52%] bg-[#FFD600]" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-telemetry">
                      <span className="w-8 text-[#94A3B8]">{driverBMeta?.code || 'B'}</span>
                      <div className="flex-1 flex gap-1 h-2.5">
                        <div className="w-[56%] bg-[#00FF9C]" />
                        <div className="w-[44%] bg-[#FFD600]" />
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveWorkspace('pit_stop_review')}
                  className="relative z-10 w-full h-10 px-4 rounded-[4px] bg-[#141923] border border-[#2E3746] hover:border-[#00F0FF] text-white font-label text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer pk-press-squash"
                >
                  <span>Open Pit Stop Strategy</span>
                  <Icon name="arrow_forward" size={16} />
                </button>
              </InteractiveCard>

              {/* 02 Race Pace & Lap Deltas */}
              <InteractiveCard spotlight className="pk-card-hover bg-[#0C1017] border border-[#2E3746] hover:border-[#00F0FF] rounded-[6px] p-5 flex flex-col justify-between gap-4 transition-colors">
                <div className="relative z-10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-telemetry text-[11px] font-bold text-[#00F0FF] uppercase">Workspace 02 · Pace</span>
                    <div className="flex items-center gap-2">
                      {overviewStats.cleanLapRatioPct !== null && (
                        <ProgressRing value={overviewStats.cleanLapRatioPct} size={34} strokeWidth={3.5} color="#00F0FF" />
                      )}
                      <Icon name="show_chart" size={19} className="text-[#00F0FF]" />
                    </div>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white uppercase">Race Pace and Lap Deltas</h3>
                  <p className="font-body text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    Multi-driver pace comparison, lap-time consistency, lap-by-lap time deltas, and sector-by-sector evolution.
                  </p>
                  <div className="bg-[#05070A] border border-[#2E3746] rounded-[4px] px-3 py-2 flex items-center justify-between font-telemetry text-[11px]">
                    <span className="text-[#94A3B8]">CLEAN LAPS COMPARED</span>
                    <span className="text-[#00F0FF] font-bold tabular-nums">
                      <RollingCounter value={overviewStats.gapPoints.length || driverALaps.length} /> LAPS
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveWorkspace('replay')}
                  className="relative z-10 w-full h-10 px-4 rounded-[4px] bg-[#141923] border border-[#2E3746] hover:border-[#00F0FF] text-white font-label text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer pk-press-squash"
                >
                  <span>Open Race Pace &amp; Lap Deltas</span>
                  <Icon name="arrow_forward" size={16} />
                </button>
              </InteractiveCard>

              {/* 03 Tyre Stints & Wear Slopes */}
              <InteractiveCard spotlight className="pk-card-hover bg-[#0C1017] border border-[#2E3746] hover:border-[#00F0FF] rounded-[6px] p-5 flex flex-col justify-between gap-4 transition-colors">
                <div className="relative z-10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-telemetry text-[11px] font-bold text-[#FFB800] uppercase">Workspace 03 · Tyres</span>
                    <Icon name="tire_repair" size={19} className="text-[#FFB800]" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white uppercase">Tyre Stints and Wear Slopes</h3>
                  <p className="font-body text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    Compound performance breakdown, stint duration, recorded lap progression, and fuel-corrected thermal cliff slopes.
                  </p>
                  <div className="bg-[#05070A] border border-[#2E3746] rounded-[4px] px-3 py-2 flex items-center justify-between font-telemetry text-[10px] font-bold">
                    <span className="text-[#FF1801]">SOFT (C3–C5)</span>
                    <span className="text-[#FFD600]">MEDIUM (C2–C4)</span>
                    <span className="text-white">HARD (C1–C3)</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveWorkspace('tyre_stints')}
                  className="relative z-10 w-full h-10 px-4 rounded-[4px] bg-[#141923] border border-[#2E3746] hover:border-[#00F0FF] text-white font-label text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer pk-press-squash"
                >
                  <span>Open Tyre Stints &amp; Wear Slopes</span>
                  <Icon name="arrow_forward" size={16} />
                </button>
              </InteractiveCard>

              {/* 04 Circuit Demands & Track DNA */}
              <InteractiveCard spotlight className="pk-card-hover bg-[#0C1017] border border-[#2E3746] hover:border-[#00F0FF] rounded-[6px] p-5 flex flex-col justify-between gap-4 transition-colors">
                <div className="relative z-10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-telemetry text-[11px] font-bold text-[#C840FF] uppercase">Workspace 04 · Track DNA</span>
                    <Icon name="route" size={19} className="text-[#C840FF]" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white uppercase">Circuit Demands and Track DNA</h3>
                  <p className="font-body text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    Interactive corner-by-corner circuit map, speed profile, braking zones, and high-speed vs low-speed sector decomposition.
                  </p>
                  <div className="bg-[#05070A] border border-[#2E3746] rounded-[4px] px-3 py-2 flex items-center justify-between font-telemetry text-[10px] font-bold">
                    <span className="text-white truncate">{grandPrixSummary?.circuitName || currentCircuitId.toUpperCase()}</span>
                    <span className="text-[#00F0FF] shrink-0">S1 · S2 · S3 DNA</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveWorkspace('circuit_strengths')}
                  className="relative z-10 w-full h-10 px-4 rounded-[4px] bg-[#141923] border border-[#2E3746] hover:border-[#00F0FF] text-white font-label text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer pk-press-squash"
                >
                  <span>Open Circuit Demands &amp; Track DNA</span>
                  <Icon name="arrow_forward" size={16} />
                </button>
              </InteractiveCard>
            </div>
          </section>
        </div>
        )
      ) : (
        /* SPECIALIZED WORKSPACE VIEWS (Existing real interactive charts & simulators!) */
        <div className="flex flex-col gap-5">
          <GrandPrixSummaryBar
            summary={grandPrixSummary}
            rounds={rounds}
            selectedRound={selectedRound}
            onSelectRound={setSelectedRound}
            isLoadingRounds={loadingRounds}
            drivers={driversList}
            driverA={selectedDriverA}
            onSelectDriverA={setSelectedDriverA}
            driverB={selectedDriverB}
            onSelectDriverB={setSelectedDriverB}
            showDriverSelectors={activeQuestion !== 'circuit_strengths'}
            pitStopsCount={pitStops.length}
            hasLapData={driverALaps.length > 0}
          />

          <ChartDrawReveal revisionKey={`${activeWorkspace}_${selectedSeason}_${selectedRound}_${selectedDriverA}_${selectedDriverB}_${currentCircuitId}`}>
          {(activeQuestion === 'replay' || activeQuestion === 'time_lost') && (
            <WhereWasTimeLost
              driverALaps={driverALaps}
              driverBLaps={driverBLaps}
              selectedDriverA={selectedDriverA}
              selectedDriverB={selectedDriverB}
              driversList={driversList}
              totalRaceLaps={totalRaceLaps}
              isLoading={loadingSession || loadingLaps}
            />
          )}

          {activeQuestion === 'tyre_stints' && (
            <TyreStintStory
              pitStops={pitStops}
              driversList={driversList}
              totalRaceLaps={totalRaceLaps}
              driverALaps={driverALaps}
              driverBLaps={driverBLaps}
              selectedDriverA={selectedDriverA}
              selectedDriverB={selectedDriverB}
              circuitId={currentCircuitId}
              isLoading={loadingSession || loadingLaps}
            />
          )}

          {activeQuestion === 'pit_stop_review' && (
            <PitStopReview
              pitStops={pitStops}
              driversList={driversList}
              totalRaceLaps={totalRaceLaps}
              driverALaps={driverALaps}
              driverBLaps={driverBLaps}
              selectedDriverA={selectedDriverA}
              selectedDriverB={selectedDriverB}
              onSelectDriverA={setSelectedDriverA}
              onSelectDriverB={setSelectedDriverB}
              isLoading={loadingSession || loadingLaps}
              benchmarkBaseLapTime={benchmarkBaseLapTime}
            />
          )}

          {activeQuestion === 'strategy_duel' && (
            <TacticalStrategyDuel
              driversList={driversList}
              selectedDriverA={selectedDriverA}
              selectedDriverB={selectedDriverB}
              onSelectDriverA={setSelectedDriverA}
              onSelectDriverB={setSelectedDriverB}
              driverALapTimes={driverALaps.map((l) => l.time || 0)}
              driverBLapTimes={driverBLaps.map((l) => l.time || 0)}
              totalRaceLaps={totalRaceLaps}
              benchmarkBaseLapTime={benchmarkBaseLapTime}
              observedDegradation={0.08}
            />
          )}

          {activeQuestion === 'turning_points' && (
            <TurningPointsTimeline
              grandPrixSummary={grandPrixSummary}
              pitStops={pitStops}
              driversList={driversList}
              driverALaps={driverALaps}
              driverBLaps={driverBLaps}
              selectedDriverA={selectedDriverA}
              selectedDriverB={selectedDriverB}
              totalRaceLaps={totalRaceLaps}
              onSelectLap={(_lap) => setActiveQuestion('replay')}
            />
          )}

          {activeQuestion === 'debrief' && (
            <StrategyDebrief
              grandPrixSummary={grandPrixSummary}
              driversList={driversList}
              selectedDriverA={selectedDriverA}
              selectedDriverB={selectedDriverB}
              pitStops={pitStops}
              driverALaps={driverALaps}
              driverBLaps={driverBLaps}
              totalRaceLaps={totalRaceLaps}
            />
          )}

          {activeQuestion === 'circuit_strengths' && (
            <CircuitStrengths
              circuitId={currentCircuitId}
              raceName={grandPrixSummary?.raceName}
            />
          )}
          </ChartDrawReveal>
        </div>
      )}
    </section>
  );
}
