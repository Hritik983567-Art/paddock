// ==============================================================================
// PADDOCK LIVE RACE INTELLIGENCE — MODULE 4.4: PIT WALL MONITOR
// Live in-pit detection, stationary duration log & event notifications
// ==============================================================================

'use client';

import React from 'react';
import { LiveDriver, PitStopEvent, getCompoundMeta } from '../../lib/liveTelemetryService';
import { getTeamColor } from '../../utils/api';

interface LivePitWallMonitorProps {
  drivers: LiveDriver[];
  pitStops: PitStopEvent[];
}

export const LivePitWallMonitor: React.FC<LivePitWallMonitorProps> = ({
  drivers,
  pitStops
}) => {
  const inPitDrivers = drivers.filter(d => d.status === 'IN PIT' || d.status === 'PIT STOP');
  const sortedStops = [...pitStops].reverse();

  return (
    <div className="bg-[#070A10] border-2 border-slate-800 rounded-2xl p-4 sm:p-5 mb-5 shadow-2xl relative overflow-hidden font-mono">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="text-lg">🛑</span>
          <div>
            <h2 className="text-sm font-black text-white uppercase tracking-wider font-display">
              PIT WALL &amp; PIT STOP MONITOR
            </h2>
            <p className="text-[10px] text-slate-400">
              Live pit lane entries, stationary stop durations and compound swaps.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800 text-[10px] font-bold">
            TOTAL SESSION STOPS: {pitStops.length}
          </span>
        </div>
      </div>

      {/* Live In-Pit Active Alert Banner */}
      {inPitDrivers.length > 0 && (
        <div className="mb-4 p-3 bg-cyan-950/40 border-2 border-cyan-500 rounded-xl flex items-center justify-between gap-3 animate-pulse">
          <div className="flex items-center gap-2">
            <span className="text-base">🚨</span>
            <span className="text-xs font-black text-cyan-300 uppercase tracking-wide">
              CAR IN PIT LANE:
            </span>
            <div className="flex items-center gap-2">
              {inPitDrivers.map(d => (
                <span key={`inpit-${d.number}`} className="px-2 py-0.5 bg-cyan-900 text-white rounded font-black text-xs">
                  {d.code} (#{d.number})
                </span>
              ))}
            </div>
          </div>
          <span className="text-[10px] text-cyan-400 font-bold uppercase">
            BOX THIS LAP
          </span>
        </div>
      )}

      {/* Historical Pit Stop Event Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-[10px] text-slate-400 uppercase tracking-wider bg-[#0D121F]/60">
              <th className="py-2.5 px-3">STOP #</th>
              <th className="py-2.5 px-3">DRIVER</th>
              <th className="py-2.5 px-3 text-center">LAP</th>
              <th className="py-2.5 px-3 text-center">DURATION</th>
              <th className="py-2.5 px-3 text-center">FITTED TYRE</th>
              <th className="py-2.5 px-3 text-right">TIMESTAMP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-semibold">
            {sortedStops.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-slate-500 italic">
                  No pit stops recorded in current session yet.
                </td>
              </tr>
            ) : (
              sortedStops.map((stop, idx) => {
                const teamColor = getTeamColor(stop.teamId);
                const compoundMeta = getCompoundMeta(stop.compoundFitted || 'M');

                return (
                  <tr key={stop.id || `stop-${idx}`} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-2.5 px-3 font-mono text-slate-400">
                      #{sortedStops.length - idx}
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="flex items-center gap-2">
                        <span style={{ backgroundColor: teamColor }} className="w-1.5 h-4 rounded-sm shrink-0" />
                        <span className="text-white font-black">{stop.driverCode}</span>
                        <span className="text-slate-500 text-[10px]">#{stop.driverNumber}</span>
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-center font-mono text-cyan-400 font-black">
                      L{stop.lap}
                    </td>
                    <td className="py-2.5 px-3 text-center font-mono">
                      <span className={`px-2 py-0.5 rounded font-black ${
                        stop.duration < 2.5
                          ? 'bg-purple-900/60 text-purple-200 border border-purple-500'
                          : stop.duration < 3.0
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                          : 'bg-slate-800 text-slate-200'
                      }`}>
                        {stop.duration.toFixed(2)}s {stop.duration < 2.5 ? '⚡' : ''}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-black border ${compoundMeta.bg} ${compoundMeta.text} ${compoundMeta.border}`}>
                        {compoundMeta.name.toUpperCase()}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono text-slate-400 text-[11px]">
                      {stop.timestamp}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
