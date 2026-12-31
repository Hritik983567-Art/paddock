'use client';

import React, { useState, useEffect } from 'react';
import { useSeason } from '../contexts/SeasonContext';
import { Skeleton, SkeletonCard, SkeletonChartPanel, SkeletonStat } from '../components/ui/Skeleton';
import {
  fetchSeasonTeams,
  loadTeammateComparison,
  TeamOption,
  TeammateComparisonData,
  DriverInfo
} from '../lib/teammateDataService';

// Import Modular Teammates Workstation Sub-Components
import { TeammateHeader } from '../components/teammates/TeammateHeader';
import { DriverVsCard } from '../components/teammates/DriverVsCard';
import { H2HScorecard } from '../components/teammates/H2HScorecard';
import { TeammateBattleOverview } from '../components/teammates/TeammateBattleOverview';
import { QualifyingH2H } from '../components/teammates/QualifyingH2H';
import { RaceH2H } from '../components/teammates/RaceH2H';
import { PointsProgressionChart } from '../components/teammates/PointsProgressionChart';
import { PositionHistoryCharts } from '../components/teammates/PositionHistoryCharts';
import { RecentForm } from '../components/teammates/RecentForm';
import { TeammateGaps } from '../components/teammates/TeammateGaps';
import { CircuitPerformance } from '../components/teammates/CircuitPerformance';
import { ReliabilityDNFs } from '../components/teammates/ReliabilityDNFs';
import { RaceByRaceTable } from '../components/teammates/RaceByRaceTable';

export default function TeammatesPage() {
  const { selectedSeason, setSelectedSeason } = useSeason();
  const [teams, setTeams] = useState<TeamOption[]>([]);
  const [selectedTeamId, setSelectedTeamId] = useState<string>('');
  const [mode, setMode] = useState<'current' | 'historical'>('current');

  const [customDriverAId, setCustomDriverAId] = useState<string>('');
  const [customDriverBId, setCustomDriverBId] = useState<string>('');

  const [data, setData] = useState<TeammateComparisonData | null>(null);
  const [loadingTeams, setLoadingTeams] = useState(true);
  const [loadingData, setLoadingData] = useState(false);
  const [error, setError] = useState('');

  // 1. Load Teams for Season
  useEffect(() => {
    async function loadTeams() {
      setLoadingTeams(true);
      setError('');
      setData(null);
      setCustomDriverAId('');
      setCustomDriverBId('');

      try {
        const teamList = await fetchSeasonTeams(selectedSeason);
        setTeams(teamList);

        if (teamList.length > 0) {
          // Default to McLaren or first team
          const mclaren = teamList.find(t => t.constructorId === 'mclaren') || teamList[0];
          setSelectedTeamId(mclaren.constructorId);
        }
      } catch (err: unknown) {
        const errorObj = err as Error;
        setError(errorObj.message || 'Failed to fetch constructor team list.');
      } finally {
        setLoadingTeams(false);
      }
    }

    loadTeams();
  }, [selectedSeason]);

  // 2. Load Teammate Comparison Dataset
  useEffect(() => {
    async function loadData() {
      if (!selectedTeamId) return;

      setLoadingData(true);
      setError('');

      try {
        const compData = await loadTeammateComparison(
          selectedSeason,
          selectedTeamId,
          customDriverAId || undefined,
          customDriverBId || undefined
        );
        setData(compData);
      } catch (err: unknown) {
        const errorObj = err as Error;
        setError(errorObj.message || 'Unable to load teammate comparison data.');
      } finally {
        setLoadingData(false);
      }
    }

    loadData();
  }, [selectedSeason, selectedTeamId, customDriverAId, customDriverBId]);

  // Extract all available drivers in current season for historical selection
  const allSeasonDrivers: DriverInfo[] = teams.flatMap(t => t.drivers);

  return (
    <section className="min-h-screen bg-[#050810] text-slate-100 p-4 md:p-6 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Workstation Header */}
        <TeammateHeader
          season={selectedSeason}
          onSelectSeason={setSelectedSeason}
          teams={teams}
          selectedTeamId={selectedTeamId}
          onSelectTeam={(tId) => {
            setSelectedTeamId(tId);
            setCustomDriverAId('');
            setCustomDriverBId('');
          }}
          mode={mode}
          onToggleMode={setMode}
        />

        {/* Loading Skeleton */}
        {(loadingTeams || loadingData) && (
          <div role="status" aria-label="Loading teammate comparison" className="space-y-4 mb-4">
            <span className="sr-only">Loading teammate comparison data…</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[0, 1].map((i) => (
                <SkeletonCard key={i} className="p-5 flex items-center gap-4">
                  <Skeleton className="w-16 h-16 shrink-0" rounded="lg" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-5 w-40" />
                    <Skeleton className="h-3 w-28" subtle />
                  </div>
                </SkeletonCard>
              ))}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[0, 1, 2, 3].map((i) => <SkeletonStat key={i} />)}
            </div>
            <SkeletonChartPanel height="h-[200px]" variant="line" />
          </div>
        )}

        {/* Error / Empty State */}
        {error && !loadingData && (
          <div className="p-4 bg-red-950/80 border-2 border-red-500 rounded-xl text-red-200 font-mono text-xs mb-4 flex items-center gap-2">
            <span className="text-lg">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* Active Workstation View */}
        {data && !loadingData && (
          <div>
            {/* 1. Driver A vs Driver B Header Card */}
            <DriverVsCard
              driverA={data.driverA}
              driverB={data.driverB}
              allDrivers={allSeasonDrivers}
              selectedDriverAId={customDriverAId || data.driverA.driverId}
              selectedDriverBId={customDriverBId || data.driverB.driverId}
              onSelectDriverA={setCustomDriverAId}
              onSelectDriverB={setCustomDriverBId}
              teamColor={data.teamColor}
              mode={mode}
              season={selectedSeason}
            />

            {data.isPreSeason ? (
              <div className="mt-4 p-6 rounded-xl bg-[#0C1017] border border-[#00F0FF]/40 text-center space-y-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#141923] border border-[#00F0FF]/30 font-mono text-[10px] font-bold uppercase tracking-wider text-[#00F0FF]">
                  Official {selectedSeason} Pre-Season Lineup Confirmed
                </span>
                <h2 className="text-lg font-display font-bold text-white uppercase">
                  {data.teamName} — {data.driverA.name} (#{data.driverA.permanentNumber}) vs {data.driverB.name} (#{data.driverB.permanentNumber})
                </h2>
                <p className="text-xs text-slate-400 max-w-xl mx-auto">
                  Head-to-head qualifying deltas, race finishing records, points progression, and reliability comparisons activate once official {selectedSeason} Round 1 results are published.
                </p>
              </div>
            ) : (
              <>
                {/* 2. Immediate Teammate Battle Overview */}
                <TeammateBattleOverview data={data} />

                {/* 3. Central Head-to-Head Scorecard */}
                <H2HScorecard data={data} />

                {/* 4. Qualifying H2H & Race H2H Side-by-Side */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <QualifyingH2H data={data} />
                  <RaceH2H data={data} />
                </div>

                {/* 5. Championship Points Progression SVG Chart */}
                <PointsProgressionChart data={data} />

                {/* 6. Race-by-Race Qualifying & Finish Position Charts */}
                <PositionHistoryCharts data={data} />

                {/* 7. Recent Form (Last 5 Races) & Teammate Gaps */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <RecentForm data={data} />
                  <TeammateGaps data={data} />
                </div>

                {/* 8. Circuit Performance & Reliability / DNFs */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <CircuitPerformance data={data} />
                  <ReliabilityDNFs data={data} />
                </div>

                {/* 10. Expandable Sortable Race-by-Race Table */}
                <RaceByRaceTable data={data} />
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
