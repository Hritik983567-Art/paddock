// ==============================================================================
// PADDOCK LIVE RACE INTELLIGENCE — MODULE 4.5: LIVE LAP & SECTOR MONITOR
// S1, S2, S3 micro-sector splits, personal best vs session fastest colors & speed traps
// ==============================================================================

'use client';

import React from 'react';
import { LiveDriver } from '../../lib/liveTelemetryService';
import { getTeamColor } from '../../utils/api';

interface LiveLapSectorMonitorProps {
  drivers: LiveDriver[];
  selectedDriverNumber?: string;
  onSelectDriver: (driverNumber: string) => void;
}

export const LiveLapSectorMonitor: React.FC<LiveLapSectorMonitorProps> = ({
  drivers,
  selectedDriverNumber,
  onSelectDriver
}) => {
  const renderSectorBadge = (sec?: { value: string; isPersonalFastest?: boolean; isOverallFastest?: boolean }) => {
    if (!sec || !sec.value) {
      return <span className="text-slate-600">—</span>;
    }

    if (sec.isOverallFastest) {
      return (
        <span className="px-1.5 py-0.5 rounded bg-purple-900/80 text-purple-200 border border-purple-500 font-mono font-black text-[11px] shadow-[0_0_8px_rgba(168,85,247,0.4)]">
          {sec.value}
        </span>
      );
    }

    if (sec.isPersonalFastest) {
      return (
        <span className="px-1.5 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-600 font-mono font-bold text-[11px]">
          {sec.value}
        </span>
      );
    }

    return (
      <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[11px]">
        {sec.value}
      </span>
    );
  };

  return (
    <div className="bg-[#070A10] border-2 border-slate-800 rounded-2xl p-4 sm:p-5 mb-5 shadow-2xl relative overflow-hidden font-mono">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="text-lg">⚡</span>
          <div>
            <h2 className="text-sm font-black text-white uppercase tracking-wider font-display">
              LIVE LAP &amp; MICRO-SECTOR MONITOR
            </h2>
            <p className="text-[10px] text-slate-400">
              Personal bests (green) vs session records (purple) across Sector 1, 2, 3 and Speed Trap.
            </p>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 text-[10px] font-bold">
          <span className="flex items-center gap-1 text-purple-300">
            <span className="w-2 h-2 rounded-full bg-purple-500" /> S-BEST (OVERALL)
          </span>
          <span className="flex items-center gap-1 text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500" /> P-BEST (DRIVER)
          </span>
          <span className="flex items-center gap-1 text-slate-400">
            <span className="w-2 h-2 rounded-full bg-slate-500" /> CURRENT
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-[10px] text-slate-400 uppercase tracking-wider bg-[#0D121F]/60">
              <th className="py-2.5 px-3 text-center w-12">POS</th>
              <th className="py-2.5 px-3">DRIVER</th>
              <th className="py-2.5 px-3 text-center">SECTOR 1</th>
              <th className="py-2.5 px-3 text-center">SECTOR 2</th>
              <th className="py-2.5 px-3 text-center">SECTOR 3</th>
              <th className="py-2.5 px-3 text-center">LAST LAP</th>
              <th className="py-2.5 px-3 text-center">BEST LAP</th>
              <th className="py-2.5 px-3 text-right">SPEED TRAP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-semibold">
            {drivers.map(d => {
              const isSelected = selectedDriverNumber === d.number;
              const teamColor = getTeamColor(d.teamId);

              return (
                <tr
                  key={d.number}
                  onClick={() => onSelectDriver(d.number)}
                  className={`transition-colors cursor-pointer hover:bg-slate-800/40 ${
                    isSelected ? 'bg-cyan-950/40 border-l-4 border-cyan-400' : ''
                  }`}
                >
                  <td className="py-2.5 px-3 text-center font-black text-white">
                    P{d.position}
                  </td>
                  <td className="py-2.5 px-3">
                    <div className="flex items-center gap-2">
                      <span style={{ backgroundColor: teamColor }} className="w-1.5 h-4 rounded-sm shrink-0" />
                      <span className="text-white font-black">{d.code}</span>
                      <span className="text-slate-400 text-[11px] truncate max-w-[120px] hidden sm:inline">{d.name}</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {renderSectorBadge(d.sector1)}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {renderSectorBadge(d.sector2)}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {renderSectorBadge(d.sector3)}
                  </td>
                  <td className="py-2.5 px-3 text-center font-mono text-slate-200">
                    {d.lastLapTime || '—'}
                  </td>
                  <td className="py-2.5 px-3 text-center font-mono">
                    <span className={d.isFastestLap ? 'text-purple-300 font-black' : 'text-slate-300'}>
                      {d.bestLapTime || '—'}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono">
                    <span className="text-amber-400 font-bold">
                      {d.speedTrap ? `${d.speedTrap.toFixed(1)} km/h` : '—'}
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
