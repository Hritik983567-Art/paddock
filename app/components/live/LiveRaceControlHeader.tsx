// ==============================================================================
// PADDOCK LIVE RACE INTELLIGENCE — MODULE 4.1: RACE CONTROL OVERVIEW & HEADER
// Session status, connection indicator, mode switcher, flag state & weather HUD
// ==============================================================================

'use client';

import React from 'react';
import { LiveSessionState, TelemetryMode, ConnectionStatus } from '../../lib/liveTelemetryService';
import { GlideSegmented, RollingCounter } from '../ui/Motion';

interface LiveRaceControlHeaderProps {
  session: LiveSessionState;
  mode: TelemetryMode;
  onModeChange: (mode: TelemetryMode) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const LiveRaceControlHeader: React.FC<LiveRaceControlHeaderProps> = ({
  session,
  mode,
  onModeChange,
  activeTab,
  onTabChange
}) => {
  const getStatusBadge = (status: ConnectionStatus) => {
    switch (status) {
      case 'LIVE':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-500/40 text-[10px] font-mono font-black shadow-[0_0_12px_rgba(16,185,129,0.3)]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>LIVE</span>
          </span>
        );
      case 'DELAYED':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-950/80 text-amber-400 border border-amber-500/40 text-[10px] font-mono font-black">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>DELAYED STREAM</span>
          </span>
        );
      case 'DISCONNECTED':
      default:
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-950/80 text-red-400 border border-red-500/40 text-[10px] font-mono font-black">
            <span className="w-2 h-2 rounded-full bg-red-400" />
            <span>STANDBY (DISCONNECTED)</span>
          </span>
        );
    }
  };

  const getFlagColor = (flag: string) => {
    const f = flag?.toUpperCase();
    if (f.includes('RED')) return 'bg-red-600 text-white border-red-400 shadow-[0_0_14px_rgba(239,68,68,0.5)]';
    if (f.includes('YELLOW')) return 'bg-amber-400 text-slate-950 border-amber-300 shadow-[0_0_14px_rgba(245,158,11,0.5)]';
    if (f.includes('VSC') || f.includes('SAFETY')) return 'bg-orange-500 text-white border-orange-400 shadow-[0_0_14px_rgba(249,115,22,0.5)]';
    if (f.includes('CHEQUERED')) return 'bg-zinc-100 text-slate-950 border-zinc-300';
    return 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-[0_0_14px_rgba(16,185,129,0.5)]';
  };

  const navTabs = [
    { id: 'multiview', label: 'MULTIVIEW INTELLIGENCE', icon: '🎛️' },
    { id: 'timing', label: 'TIMING TOWER', icon: '⏱️' },
    { id: 'strategy', label: 'TYRE STRATEGY', icon: '🛞' },
    { id: 'telemetry', label: 'CAR TELEMETRY', icon: '📈' },
    { id: 'pitwall', label: 'PIT WALL', icon: '🛑' },
    { id: 'timeline', label: 'RACE CONTROL', icon: '🏁' },
  ];

  return (
    <div className="bg-[#0C1017] border border-[#2E3746] rounded-[6px] p-4 sm:p-5 mb-5 font-body">
      {/* Top Banner Row: Venue, Session, Mode Switcher & Status */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-[#2E3746]">
        <div>
          <span className="block font-telemetry text-[10px] font-bold uppercase tracking-wider text-[#00F0FF] mb-0.5">
            Race Monitoring &amp; Historical Analysis
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold text-white uppercase font-display tracking-tight">
              {session.sessionName}
            </h1>
            <span className="px-2 py-0.5 rounded-[4px] bg-[#141923] text-[#00F0FF] text-[10px] font-telemetry font-bold border border-[#2E3746] uppercase">
              {session.sessionType}
            </span>
          </div>
          <p className="text-xs text-[#94A3B8] mt-0.5">
            {session.circuitName} · {session.country}
          </p>
        </div>

        {/* Mode Switcher & Uplink Status */}
        <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto justify-between lg:justify-end">
          {/* Mode Switcher Tabs (Tap Pill Glide) */}
          <GlideSegmented
            ariaLabel="Telemetry Mode"
            value={mode === 'DEMO' ? 'LIVE' : mode}
            onChange={(next) => onModeChange(next)}
            options={[
              { id: 'LIVE', label: 'LIVE' },
              { id: 'HISTORICAL', label: 'REPLAY' },
            ]}
          />

          {getStatusBadge(session.connectionStatus)}
        </div>
      </div>

      {/* Metric Cards Row: Lap, Flag, Weather, Track Condition */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 pt-4">
        {/* Lap Counter */}
        <div className="p-3 bg-[#141923] rounded-[4px] border border-[#2E3746]">
          <span className="text-[10px] font-label text-[#94A3B8] uppercase font-semibold block mb-1">Race Progress</span>
          <div className="text-lg sm:text-xl font-telemetry font-bold text-white tabular-nums">
            LAP <RollingCounter value={session.currentLap} className="text-[#00F0FF]" durationMs={400} /> / <RollingCounter value={session.totalLaps} durationMs={400} />
          </div>
          <span className="text-[10px] font-telemetry text-[#94A3B8] block mt-0.5 tabular-nums">
            {session.totalLaps ? (
              <RollingCounter value={Math.round((session.currentLap / session.totalLaps) * 100)} suffix="% COMPLETE" />
            ) : (
              'STANDBY'
            )}
          </span>
        </div>

        {/* Current Flag */}
        <div className="p-3 bg-[#141923] rounded-[4px] border border-[#2E3746]">
          <span className="text-[10px] font-label text-[#94A3B8] uppercase font-semibold block mb-1">Track Status</span>
          <span className={`inline-block px-2.5 py-1 rounded-[4px] font-telemetry font-bold text-xs uppercase border ${getFlagColor(session.flagStatus)}`}>
            {session.flagStatus || 'STANDBY'}
          </span>
          <span className="text-[10px] text-slate-400 block mt-1 truncate" title={session.trackCondition}>
            {session.trackCondition || '—'}
          </span>
        </div>

        {/* Track & Air Temperature */}
        <div className="p-3 bg-[#0D121F] rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">TRACK / AIR TEMP</span>
          <div className="text-base sm:text-lg font-black text-white">
            <span className="text-amber-400">{session.weather.trackTemp}°C</span> / <span className="text-cyan-400">{session.weather.airTemp}°C</span>
          </div>
          <span className="text-[10px] text-slate-400 block mt-0.5">
            HUMIDITY: {session.weather.humidity}
          </span>
        </div>

        {/* Wind & Rain */}
        <div className="p-3 bg-[#0D121F] rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">ATMOSPHERE &amp; WIND</span>
          <div className="text-base sm:text-lg font-black text-white truncate">
            {session.weather.windSpeed} km/h
          </div>
          <span className="text-[10px] text-slate-400 block mt-0.5 truncate">
            {session.weather.windDirection} &bull; RAIN: {session.weather.rainfall === '0' ? 'DRY' : session.weather.rainfall === '—' || !session.weather.rainfall ? '—' : 'WET'}
          </span>
        </div>

        {/* Last Timestamp */}
        <div className="col-span-2 sm:col-span-4 lg:col-span-1 p-3 bg-[#0D121F] rounded-xl border border-slate-800 flex flex-col justify-between">
          <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">STREAM SYNCHRONIZED</span>
          <div className="text-sm font-black text-emerald-400 font-mono">
            {session.lastUpdateTimestamp}
          </div>
          <span className="text-[10px] text-slate-500 block truncate">
            {session.connectionStatus === 'LIVE' ? 'Supabase Realtime v2' : 'Awaiting Official Session'}
          </span>
        </div>
      </div>

      {/* Navigation Sub-Tabs (Tap Pill Glide) */}
      <div className="overflow-x-auto pt-4 mt-4 border-t border-slate-800/80 scrollbar-none">
        <GlideSegmented
          ariaLabel="Live Modules"
          value={activeTab}
          onChange={(next) => onTabChange(next)}
          options={navTabs.map((t) => ({ id: t.id, label: t.label }))}
        />
      </div>
    </div>
  );
};
