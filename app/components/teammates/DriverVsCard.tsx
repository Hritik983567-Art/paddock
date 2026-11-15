import React from 'react';
import { DriverInfo } from '../../lib/teammateDataService';
import { DriverFaceCard } from '../ui/DriverFaceCard';

interface DriverVsCardProps {
  driverA: DriverInfo;
  driverB: DriverInfo;
  allDrivers: DriverInfo[];
  selectedDriverAId: string;
  selectedDriverBId: string;
  onSelectDriverA: (id: string) => void;
  onSelectDriverB: (id: string) => void;
  teamColor: string;
  mode: 'current' | 'historical';
  season?: string;
}

export const DriverVsCard: React.FC<DriverVsCardProps> = ({
  driverA,
  driverB,
  allDrivers,
  selectedDriverAId,
  selectedDriverBId,
  onSelectDriverA,
  onSelectDriverB,
  mode,
  season = '2026'
}) => {
  return (
    <div 
      style={{ backgroundColor: '#070A10', background: '#070A10', opacity: 1 }}
      className="p-4 sm:p-6 border-2 border-slate-700/80 rounded-xl mb-4 shadow-2xl relative z-10 font-mono"
    >
      <div className="grid grid-cols-1 xl:grid-cols-7 gap-5 xl:gap-6 items-center">
        {/* DRIVER A CARD */}
        <div className="xl:col-span-3 bg-[#0D121F] p-4 sm:p-5 rounded-xl border-2 border-cyan-500/60 shadow-xl flex flex-col sm:flex-row xl:flex-col 2xl:flex-row items-center gap-4 sm:gap-5">
          <DriverFaceCard
            driverId={driverA.driverId}
            season={season}
            size="sm"
            apiConstructor={{ constructorId: driverA.teamId, name: driverA.teamName }}
          />
          <div className="flex-1 text-center sm:text-left xl:text-center 2xl:text-left w-full sm:w-auto min-w-0">
            <span className="px-2 py-0.5 text-[10px] font-black uppercase rounded bg-cyan-950 text-cyan-400 border border-cyan-800 inline-block">
              DRIVER A (PRIMARY)
            </span>
            <h2 className="text-lg sm:text-xl font-black text-white mt-1 uppercase font-display truncate">
              {driverA.name}
            </h2>
            <div className="text-xs text-slate-300 font-bold space-y-0.5 mt-1">
              <p>PERMANENT NUMBER: <span className="text-cyan-400 font-black">#{driverA.permanentNumber || 'N/A'}</span></p>
              <p>NATIONALITY: <span className="text-white font-extrabold">{driverA.nationality || 'N/A'}</span></p>
              <p>TEAM: <span className="text-amber-400 font-black">{driverA.teamName}</span></p>
            </div>

            {mode === 'historical' && (
              <select
                value={selectedDriverAId}
                onChange={(e) => onSelectDriverA(e.target.value)}
                className="mt-3 w-full bg-[#050810] border border-slate-700 text-white font-bold text-xs p-1.5 rounded"
              >
                {allDrivers.map(d => (
                  <option key={`a-${d.driverId}`} value={d.driverId}>
                    {d.code} — {d.name}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {/* VS CENTRAL BADGE */}
        <div className="xl:col-span-1 flex flex-col items-center justify-center my-2 xl:my-0">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#0D121F] border-2 border-slate-700 flex items-center justify-center shadow-2xl">
            <span className="text-lg sm:text-xl font-black italic bg-gradient-to-r from-cyan-400 to-amber-400 bg-clip-text text-transparent">
              VS
            </span>
          </div>
          <span className="text-[10px] font-black text-slate-400 uppercase mt-1 tracking-wider">
            HEAD-TO-HEAD
          </span>
        </div>

        {/* DRIVER B CARD */}
        <div className="xl:col-span-3 bg-[#0D121F] p-4 sm:p-5 rounded-xl border-2 border-amber-500/60 shadow-xl flex flex-col sm:flex-row xl:flex-col 2xl:flex-row items-center gap-4 sm:gap-5">
          <DriverFaceCard
            driverId={driverB.driverId}
            season={season}
            size="sm"
            apiConstructor={{ constructorId: driverB.teamId, name: driverB.teamName }}
          />
          <div className="flex-1 text-center sm:text-left xl:text-center 2xl:text-left w-full sm:w-auto min-w-0">
            <span className="px-2 py-0.5 text-[10px] font-black uppercase rounded bg-amber-950 text-amber-400 border border-amber-800 inline-block">
              DRIVER B (COMPARISON)
            </span>
            <h2 className="text-lg sm:text-xl font-black text-white mt-1 uppercase font-display truncate">
              {driverB.name}
            </h2>
            <div className="text-xs text-slate-300 font-bold space-y-0.5 mt-1">
              <p>PERMANENT NUMBER: <span className="text-amber-400 font-black">#{driverB.permanentNumber || 'N/A'}</span></p>
              <p>NATIONALITY: <span className="text-white font-extrabold">{driverB.nationality || 'N/A'}</span></p>
              <p>TEAM: <span className="text-cyan-400 font-black">{driverB.teamName}</span></p>
            </div>

            {mode === 'historical' && (
              <select
                value={selectedDriverBId}
                onChange={(e) => onSelectDriverB(e.target.value)}
                className="mt-3 w-full bg-[#050810] border border-slate-700 text-white font-bold text-xs p-1.5 rounded"
              >
                {allDrivers.map(d => (
                  <option key={`b-${d.driverId}`} value={d.driverId}>
                    {d.code} — {d.name}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
