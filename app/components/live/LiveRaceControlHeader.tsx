// ==============================================================================
// PADDOCK LIVE RACE INTELLIGENCE — MODULE 4.1: RACE CONTROL OVERVIEW & HEADER
// Session status, connection indicator, mode switcher, flag state & weather HUD
// ==============================================================================

'use client';

import React from 'react';
import { LiveSessionState, TelemetryMode, ConnectionStatus } from '../../lib/liveTelemetryService';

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
            <span>LIVE (240 FPS)</span>
          </span>
        );
      case 'DELAYED':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-950/80 text-amber-400 border border-amber-500/40 text-[10px] font-mono font-black">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>DELAYED STREAM</span>
          </span>
        );
      case 'DEMO':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-950/80 text-purple-300 border border-purple-500/40 text-[10px] font-mono font-black shadow-[0_0_12px_rgba(168,85,247,0.3)]">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            <span>DEMO MODE</span>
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
    <div className="bg-[#070A10] border-2 border-slate-800 rounded-2xl p-4 sm:p-5 mb-5 shadow-2xl relative overflow-hidden font-mono">
      {/* Top Banner Row: Venue, Session, Mode Switcher & Status */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xl">🏁</span>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-black text-white uppercase font-display tracking-wide">
                  {session.sessionName}
                </h1>
                <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 text-[10px] font-black border border-cyan-800 uppercase">
                  {session.sessionType}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                {session.circuitName} &bull; {session.country}
              </p>
            </div>
          </div>
        </div>

        {/* Mode Switcher & Uplink Status */}
        <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto justify-between lg:justify-end">
          {/* Mode Switcher Tabs */}
          <div className="flex items-center p-1 bg-[#0D121F] rounded-xl border border-slate-800 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => onModeChange('LIVE')}
              className={`px-3 py-1 rounded-lg transition-all ${
                mode === 'LIVE'
                  ? 'bg-emerald-500 text-slate-950 font-black shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              LIVE
            </button>
            <button
              type="button"
              onClick={() => onModeChange('DEMO')}
              className={`px-3 py-1 rounded-lg transition-all ${
                mode === 'DEMO'
                  ? 'bg-purple-600 text-white font-black shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              DEMO PREVIEW
            </button>
            <button
              type="button"
              onClick={() => onModeChange('HISTORICAL')}
              className={`px-3 py-1 rounded-lg transition-all ${
                mode === 'HISTORICAL'
                  ? 'bg-cyan-500 text-slate-950 font-black shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              HISTORICAL
            </button>
          </div>

          {getStatusBadge(session.connectionStatus)}
        </div>
      </div>

      {/* Metric Cards Row: Lap, Flag, Weather, Track Condition */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 pt-4">
        {/* Lap Counter */}
        <div className="p-3 bg-[#0D121F] rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">RACE PROGRESS</span>
          <div className="text-lg sm:text-xl font-black text-white">
            LAP <span className="text-cyan-400">{session.currentLap}</span> / {session.totalLaps}
          </div>
          <span className="text-[10px] text-slate-400 block mt-0.5">
            {session.totalLaps ? `${Math.round((session.currentLap / session.totalLaps) * 100)}% COMPLETE` : 'ACTIVE'}
          </span>
        </div>

        {/* Current Flag */}
        <div className="p-3 bg-[#0D121F] rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">RACE CONTROL FLAG</span>
          <span className={`inline-block px-2.5 py-1 rounded font-black text-xs uppercase border ${getFlagColor(session.flagStatus)}`}>
            {session.flagStatus || 'GREEN'}
          </span>
          <span className="text-[10px] text-slate-400 block mt-1 truncate" title={session.trackCondition}>
            {session.trackCondition || 'Track Clear'}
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
            {session.weather.windDirection} &bull; RAIN: {session.weather.rainfall === '0' ? 'DRY' : 'WET'}
          </span>
        </div>

        {/* Last Timestamp */}
        <div className="col-span-2 sm:col-span-4 lg:col-span-1 p-3 bg-[#0D121F] rounded-xl border border-slate-800 flex flex-col justify-between">
          <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">STREAM SYNCHRONIZED</span>
          <div className="text-sm font-black text-emerald-400 font-mono">
            {session.lastUpdateTimestamp}
          </div>
          <span className="text-[10px] text-slate-500 block truncate">
            {mode === 'DEMO' ? 'Brazilian GP Baseline' : 'Supabase Realtime v2'}
          </span>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto pt-4 mt-4 border-t border-slate-800/80 scrollbar-none">
        {navTabs.map(tab => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === tab.id
                ? 'bg-cyan-500 text-slate-950 shadow-md font-black'
                : 'bg-[#0D121F] text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
