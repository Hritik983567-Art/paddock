// ==============================================================================
// PADDOCK LIVE RACE INTELLIGENCE — MODULE 4.3: TYRE STRATEGY MONITOR
// Visual stint timeline (e.g. VER: S -> M -> H), compound history & tyre age
// ==============================================================================

'use client';

import React from 'react';
import { LiveDriver, StintRecord, getCompoundMeta } from '../../lib/liveTelemetryService';
import { getTeamColor } from '../../utils/api';

interface LiveTyreStrategyMonitorProps {
  drivers: LiveDriver[];
  stints: StintRecord[];
  selectedDriverNumber?: string;
  onSelectDriver: (driverNumber: string) => void;
}

export const LiveTyreStrategyMonitor: React.FC<LiveTyreStrategyMonitorProps> = ({
  drivers,
  stints,
  selectedDriverNumber,
  onSelectDriver
}) => {
  const stintMap = new Map<number, StintRecord>();
  stints.forEach(s => stintMap.set(s.driverNumber, s));

  return (
    <div className="bg-[#070A10] border-2 border-slate-800 rounded-2xl p-4 sm:p-5 mb-5 shadow-2xl relative overflow-hidden font-mono">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="text-lg">🛞</span>
          <div>
            <h2 className="text-sm font-black text-white uppercase tracking-wider font-display">
              TYRE STRATEGY &amp; STINT TIMELINE
            </h2>
            <p className="text-[10px] text-slate-400">
              Official compound sequence and laps per stint. No synthetic wear fabricated.
            </p>
          </div>
        </div>

        {/* Compound Legend */}
        <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] font-bold">
          <span className="px-1.5 py-0.5 rounded bg-red-500 text-white font-black">SOFT</span>
          <span className="px-1.5 py-0.5 rounded bg-yellow-400 text-slate-950 font-black">MEDIUM</span>
          <span className="px-1.5 py-0.5 rounded bg-white text-slate-950 font-black">HARD</span>
          <span className="px-1.5 py-0.5 rounded bg-emerald-500 text-white font-black">INTER</span>
          <span className="px-1.5 py-0.5 rounded bg-blue-600 text-white font-black">WET</span>
        </div>
      </div>

      {/* 20-Driver Tyre Stint Rows */}
      <div className="space-y-2.5">
        {drivers.length === 0 && (
          <div className="p-8 text-center rounded-xl border border-slate-800 bg-[#0D121F] text-xs text-slate-400">
            No live tyre stint data available. Stints appear during active official track sessions.
          </div>
        )}
        {drivers.map(d => {
          const num = parseInt(d.number, 10);
          const driverStints = stintMap.get(num)?.stints || [];
          const currentMeta = getCompoundMeta(d.tyre);
          const teamColor = getTeamColor(d.teamId);
          const isSelected = selectedDriverNumber === d.number;

          return (
            <div
              key={d.number}
              onClick={() => onSelectDriver(d.number)}
              className={`p-3 bg-[#0D121F] rounded-xl border transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-3 ${
                isSelected ? 'border-cyan-400 bg-slate-900/80 shadow-md' : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Driver Identity & Current Tyre Badge */}
              <div className="flex items-center gap-3 shrink-0 min-w-[200px]">
                <span className="text-white font-black text-xs w-6 text-center">P{d.position}</span>
                <span style={{ backgroundColor: teamColor }} className="w-1.5 h-5 rounded-sm shrink-0" />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-white font-black text-xs">{d.code}</span>
                    <span className="text-slate-400 text-[10px]">#{d.number}</span>
                  </div>
                  <span className="text-slate-400 text-[10px] block truncate max-w-[120px]">{d.teamName}</span>
                </div>

                <div className="ml-auto md:ml-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-black border ${currentMeta.bg} ${currentMeta.text} ${currentMeta.border}`}>
                    {d.tyre || '—'} &bull; {d.tyreAge !== null && d.tyreAge !== undefined ? `${d.tyreAge} L` : '—'}
                  </span>
                </div>
              </div>

              {/* Stint History Visual Flow */}
              <div className="flex-1 flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-1 scrollbar-none min-w-0">
                {driverStints.length === 0 ? (
                  <span className="text-[11px] text-slate-500 italic">Single stint on {currentMeta.name}</span>
                ) : (
                  driverStints.map((st, sIdx) => {
                    const smeta = getCompoundMeta(st.compound);
                    const lapCount = st.lapEnd ? st.lapEnd - st.lapStart + 1 : st.tyreAge;
                    const isLast = sIdx === driverStints.length - 1;

                    return (
                      <React.Fragment key={`stint-${d.number}-${sIdx}`}>
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#070A10] border border-slate-700/80 shrink-0">
                          <span className={`w-3.5 h-3.5 rounded-full text-[9px] font-black flex items-center justify-center ${smeta.bg} ${smeta.text}`}>
                            {st.compound}
                          </span>
                          <span className="text-[10px] font-bold text-white">
                            STINT {st.stintNumber}:
                          </span>
                          <span className="text-[10px] text-slate-300">
                            L{st.lapStart}{st.lapEnd ? `–${st.lapEnd}` : `–NOW`} ({lapCount} L)
                          </span>
                        </div>
                        {!isLast && (
                          <span className="text-cyan-400 font-black text-xs shrink-0 select-none">
                            →
                          </span>
                        )}
                      </React.Fragment>
                    );
                  })
                )}
              </div>

              {/* Total Stops Badge */}
              <div className="shrink-0 flex items-center gap-2 justify-end text-[10px] font-bold text-slate-400">
                <span>STOPS: <span className="text-white font-black">{d.pitStops ?? 0}</span></span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
