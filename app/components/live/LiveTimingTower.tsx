// ==============================================================================
// PADDOCK LIVE RACE INTELLIGENCE — MODULE 4.2: LIVE TIMING TOWER
// Covers all 20 drivers with live positions, gaps, tyre compound & sector splits
// ==============================================================================

'use client';

import React from 'react';
import { LiveDriver, getCompoundMeta } from '../../lib/liveTelemetryService';
import { getTeamColor } from '../../utils/api';

interface LiveTimingTowerProps {
  drivers: LiveDriver[];
  selectedDriverNumber?: string;
  onSelectDriver: (driverNumber: string) => void;
}

export const LiveTimingTower: React.FC<LiveTimingTowerProps> = ({
  drivers,
  selectedDriverNumber,
  onSelectDriver
}) => {
  return (
    <div className="bg-[#070A10] border-2 border-slate-800 rounded-2xl p-4 sm:p-5 mb-5 shadow-2xl relative overflow-hidden font-mono">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="text-lg">⏱️</span>
          <h2 className="text-sm font-black text-white uppercase tracking-wider font-display">
            LIVE TIMING TOWER (ALL 20 DRIVERS)
          </h2>
        </div>
        <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-purple-500" />
            <span className="text-purple-300">PURPLE: FASTEST LAP</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-emerald-300">GREEN: PERSONAL BEST</span>
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-[10px] text-slate-400 uppercase tracking-wider bg-[#0D121F]/60">
              <th className="py-2.5 px-3 text-center w-12">POS</th>
              <th className="py-2.5 px-3">DRIVER</th>
              <th className="py-2.5 px-3">TEAM</th>
              <th className="py-2.5 px-3 text-right">GAP</th>
              <th className="py-2.5 px-3 text-right">INT</th>
              <th className="py-2.5 px-3 text-center">LAST LAP</th>
              <th className="py-2.5 px-3 text-center">BEST LAP</th>
              <th className="py-2.5 px-3 text-center">TYRE</th>
              <th className="py-2.5 px-3 text-center">AGE</th>
              <th className="py-2.5 px-3 text-center">PIT</th>
              <th className="py-2.5 px-3 text-center">STATUS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-semibold">
            {drivers.length === 0 && (
              <tr>
                <td colSpan={11} className="py-8 text-center text-slate-400 font-normal">
                  No live timing data streaming. Real-time positions activate during official track sessions.
                </td>
              </tr>
            )}
            {drivers.map((d, rowIdx) => {
              const isSelected = selectedDriverNumber === d.number;
              const teamColor = getTeamColor(d.teamId);
              const tyreMeta = getCompoundMeta(d.tyre);

              return (
                <tr
                  key={d.number}
                  onClick={() => onSelectDriver(d.number)}
                  style={{ '--pk-row-idx': Math.min(rowIdx, 14) } as React.CSSProperties}
                  className={`pk-row-enter transition-colors duration-300 cursor-pointer hover:bg-slate-800/40 ${
                    isSelected ? 'bg-cyan-950/40 border-l-4 border-cyan-400' : ''
                  }`}
                >
                  {/* Position + Position Change Badge */}
                  <td className="py-2.5 px-3 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <span className="text-white font-black text-xs">P{d.position}</span>
                      {d.positionChange > 0 && (
                        <span className="text-[9px] text-emerald-400 font-bold" title={`Gained ${d.positionChange} places`}>
                          ▲{d.positionChange}
                        </span>
                      )}
                      {d.positionChange < 0 && (
                        <span className="text-[9px] text-red-400 font-bold" title={`Lost ${Math.abs(d.positionChange)} places`}>
                          ▼{Math.abs(d.positionChange)}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Driver Name & Number */}
                  <td className="py-2.5 px-3">
                    <div className="flex items-center gap-2">
                      <span
                        style={{ backgroundColor: teamColor }}
                        className="w-1.5 h-4 rounded-sm shrink-0"
                      />
                      <span className="text-white font-black">{d.code}</span>
                      <span className="text-slate-400 text-[11px] truncate hidden sm:inline max-w-[120px]">{d.name}</span>
                      <span className="text-slate-500 text-[10px]">#{d.number}</span>
                    </div>
                  </td>

                  {/* Constructor */}
                  <td className="py-2.5 px-3 text-slate-300 text-[11px] truncate max-w-[120px]">
                    {d.teamName}
                  </td>

                  {/* Gap to Leader */}
                  <td className="py-2.5 px-3 text-right font-mono">
                    {d.position === 1 ? (
                      <span className="text-amber-400 font-bold">LEADER</span>
                    ) : typeof d.gapToLeader === 'number' ? (
                      <span className="text-slate-300">+{d.gapToLeader.toFixed(3)}s</span>
                    ) : (
                      <span className="text-slate-400">{d.gapToLeader || 'N/A'}</span>
                    )}
                  </td>

                  {/* Interval to Car Ahead */}
                  <td className="py-2.5 px-3 text-right font-mono">
                    {d.position === 1 ? (
                      <span className="text-slate-500">—</span>
                    ) : typeof d.intervalToAhead === 'number' ? (
                      <span className="text-slate-400">+{d.intervalToAhead.toFixed(3)}s</span>
                    ) : (
                      <span className="text-slate-400">{d.intervalToAhead || 'N/A'}</span>
                    )}
                  </td>

                  {/* Last Lap Time */}
                  <td className="py-2.5 px-3 text-center font-mono">
                    <span className="text-slate-200">{d.lastLapTime || '—'}</span>
                  </td>

                  {/* Best Lap Time (Purple if Fastest Lap) */}
                  <td className="py-2.5 px-3 text-center font-mono">
                    <span
                      className={`px-1.5 py-0.5 rounded ${
                        d.isFastestLap
                          ? 'bg-purple-900/80 text-purple-200 border border-purple-500 font-black'
                          : 'text-slate-300'
                      }`}
                    >
                      {d.bestLapTime || '—'} {d.isFastestLap ? '🟣' : ''}
                    </span>
                  </td>

                  {/* Tyre Compound Badge */}
                  <td className="py-2.5 px-3 text-center">
                    {d.tyre && d.tyre !== 'UNKNOWN' ? (
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-black border ${tyreMeta.bg} ${tyreMeta.text} ${tyreMeta.border}`}>
                        {tyreMeta.name.toUpperCase()}
                      </span>
                    ) : (
                      <span className="text-slate-500">—</span>
                    )}
                  </td>

                  {/* Tyre Age */}
                  <td className="py-2.5 px-3 text-center font-mono text-slate-300">
                    {d.tyreAge !== null && d.tyreAge !== undefined ? `${d.tyreAge} L` : '—'}
                  </td>

                  {/* Pit Stop Count */}
                  <td className="py-2.5 px-3 text-center font-mono font-bold text-white">
                    {d.pitStops !== null && d.pitStops !== undefined ? d.pitStops : '—'}
                  </td>

                  {/* Status Indicator */}
                  <td className="py-2.5 px-3 text-center">
                    <span
                      className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${
                        d.status === 'RACING'
                          ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800'
                          : d.status === 'IN PIT' || d.status === 'PIT STOP'
                          ? 'bg-cyan-950/80 text-cyan-300 border border-cyan-800 animate-pulse'
                          : 'bg-red-950/80 text-red-400 border border-red-800'
                      }`}
                    >
                      {d.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
