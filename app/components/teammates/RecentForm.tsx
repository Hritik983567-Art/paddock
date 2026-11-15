import React from 'react';
import { TeammateComparisonData } from '../../lib/teammateDataService';

interface RecentFormProps {
  data: TeammateComparisonData;
}

export const RecentForm: React.FC<RecentFormProps> = ({ data }) => {
  const { driverA, driverB, recentFormA, recentFormB } = data;

  return (
    <div 
      style={{ backgroundColor: '#070A10', background: '#070A10', opacity: 1 }}
      className="p-4 sm:p-6 border-2 border-slate-700/80 rounded-xl mb-4 shadow-2xl relative z-10 font-mono"
    >
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="text-lg">🔥</span>
          <h3 className="text-xs font-black text-white uppercase tracking-wider font-display">
            RECENT FORM (LAST 5 RACES)
          </h3>
        </div>
        <span className="text-[10px] font-bold text-cyan-400">
          COMPACT FORM TRAJECTORY
        </span>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* DRIVER A FORM */}
        <div className="p-3.5 sm:p-4 bg-[#0D121F] rounded-xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 overflow-hidden">
          <div className="min-w-0">
            <span className="text-xs font-black text-cyan-400 block truncate max-w-[160px] sm:max-w-[180px]">{driverA.name}</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">LAST 5 FINISHES</span>
          </div>

          <div className="flex items-center gap-1.5 font-black text-xs flex-wrap">
            {recentFormA.map((rf, idx) => (
              <span
                key={`rfa-${idx}`}
                className={`px-2 py-1 rounded border text-[10px] sm:text-[11px] shrink-0 min-w-[32px] text-center ${
                  rf.isDnf
                    ? 'bg-red-950/80 text-red-400 border-red-800 font-bold'
                    : rf.label === 'P1'
                    ? 'bg-amber-400 text-slate-950 border-amber-300 font-black shadow-sm'
                    : 'bg-cyan-950/80 text-cyan-300 border-cyan-800 font-bold'
                }`}
              >
                {rf.label}
              </span>
            ))}
          </div>
        </div>

        {/* DRIVER B FORM */}
        <div className="p-3.5 sm:p-4 bg-[#0D121F] rounded-xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 overflow-hidden">
          <div className="min-w-0">
            <span className="text-xs font-black text-amber-400 block truncate max-w-[160px] sm:max-w-[180px]">{driverB.name}</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">LAST 5 FINISHES</span>
          </div>

          <div className="flex items-center gap-1.5 font-black text-xs flex-wrap">
            {recentFormB.map((rf, idx) => (
              <span
                key={`rfb-${idx}`}
                className={`px-2 py-1 rounded border text-[10px] sm:text-[11px] shrink-0 min-w-[32px] text-center ${
                  rf.isDnf
                    ? 'bg-red-950/80 text-red-400 border-red-800 font-bold'
                    : rf.label === 'P1'
                    ? 'bg-amber-400 text-slate-950 border-amber-300 font-black shadow-sm'
                    : 'bg-amber-950/80 text-amber-300 border-amber-800 font-bold'
                }`}
              >
                {rf.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
